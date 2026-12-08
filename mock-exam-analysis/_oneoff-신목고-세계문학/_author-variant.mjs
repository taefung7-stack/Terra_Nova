#!/usr/bin/env node
/* ===================================================================
 * 신목고 2-2 기말 · 세계문화 — 변형문제 전용 생성기 (WI · TS · PP 공용)
 * ===================================================================
 * _spec-{UNIT}/variant.mjs (VARIANTS = { 챕터번호: 스펙 }) → data/{UNIT}/{N}-variant.json
 * 스펙 표기·안전장치는 _author-WE.mjs 의 변형문제 부분과 동일하다.
 * ★ data/{UNIT}/*-variant.json 을 직접 고치지 말고 스펙을 고친 뒤 다시 돌린다.
 *
 *   node _author-variant.mjs PP        # PP 전 챕터
 *   node _author-variant.mjs TS 3      # TS 3번만
 *
 * 막아 주는 조용한 실패
 *  1) 정답 위치 쏠림 — 보기는 정답을 맨 앞에 적고 POS 표(챕터×유형)가 배치. _rebalance-variant 쓰지 말 것.
 *  2) 요약문 options[].no — 배열 위치로만 부여.
 *  3) 밑줄·빈칸 증발 — underline/blank/implication 대상이 해당 문장에 없으면 오류.
 *  4) 조건 영작 단어 수 불일치 / 요약문 서술형 정답의 본문 미등장.
 *  5) 어법·어휘·무관·삽입 정답 번호가 유닛 안에서 한 번호로 몰리면 경고.
 * =================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const UNIT = (process.argv[2] || '').toUpperCase();
if (!UNIT) { console.error('Usage: node _author-variant.mjs <PP|TS|WI> [N]'); process.exit(2); }
const { SOURCE } = await import(pathToFileURL(path.join(HERE, `_SOURCE-${UNIT}.js`)).href);
const { VARIANTS } = await import(pathToFileURL(path.join(HERE, `_spec-${UNIT}`, 'variant.mjs')).href);
const OUT = path.join(HERE, 'data', UNIT);
const CIRC = ['①', '②', '③', '④', '⑤'];

/* 정답 배치표 — 유닛마다 시작점을 달리해 세 유닛 합쳐도 고르게 돈다 */
const BASE = {
  theme:       [2, 4, 1, 5, 3, 1, 4],
  gist:        [5, 1, 3, 2, 4, 2, 1],
  title:       [3, 5, 4, 1, 2, 5, 2],
  implication: [1, 3, 5, 4, 2, 4, 3],
  blank:       [4, 2, 5, 3, 1, 3, 5],
  order:       [2, 3, 1, 4, 5, 1, 3],
  summary:     [5, 1, 2, 3, 4, 2, 1],
};
const SHIFT = { WI: 1, TS: 2, PP: 3 }[UNIT] ?? 0;
const POS = Object.fromEntries(Object.entries(BASE).map(([k, a]) => [k, a.map(p => ((p - 1 + SHIFT) % 5) + 1)]));
const ORDER_PERMS = ['A-C-B', 'B-A-C', 'B-C-A', 'C-A-B', 'C-B-A', 'A-B-C'];

let errors = 0, warns = 0;
const fail = (ch, m) => { errors++; console.error(`  ❌ [${UNIT} ch${ch}] ${m}`); };
const warn = (m) => { warns++; console.warn(`  ⚠️  [${UNIT}] ${m}`); };

function place(arr, pos) { const [c, ...rest] = arr; const out = rest.slice(); out.splice(pos - 1, 0, c); return out; }
function distractorText(dx, pos) {
  const nums = [1, 2, 3, 4, 5].filter(n => n !== pos);
  return dx.map((t, i) => `${CIRC[nums[i] - 1]} ${t}`).join(' ');
}
/* {A} + 조사 — ①(일)·③(삼)은 받침이 있어 이/을/은/과/으로(①은 ㄹ받침이라 로), ②④⑤는 가/를/는/와/로 */
const JOSA = { 가: ['이', '가'], 이: ['이', '가'], 를: ['을', '를'], 을: ['을', '를'], 는: ['은', '는'], 은: ['은', '는'], 와: ['과', '와'], 과: ['과', '와'] };
const fillA = (s, pos) => String(s).replace(/\{A\}(가|이(?![다며고])|를|을|는|은|와|과|으로|로)?/g, (_, j) => {
  const c = CIRC[pos - 1]; const bat = pos === 1 || pos === 3;
  if (!j) return c;
  if (j === '로' || j === '으로') return c + (pos === 3 ? '으로' : '로');
  return c + JOSA[j][bat ? 0 : 1];
});

function seededRng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function strSeed(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function orderScore(words, order) {
  const k = (w) => w.toLowerCase();
  const adj = new Set(words.slice(1).map((w, i) => `${k(words[i])} ${k(w)}`));
  const kept = order.slice(1).filter((p, i) => adj.has(`${k(words[order[i]])} ${k(words[p])}`)).length;
  return kept * 2 + (k(words[order[0]]) === k(words[0]) ? 1 : 0);
}
/* 서술형 배열은 빌더가 섞지 않으므로 원문 이웃쌍이 최소인 순서로 */
function plainShuffle(words, key) {
  const n = words.length; let best = null, bs = Infinity;
  for (let at = 0; at < 3000 && bs > 0; at++) {
    const rng = seededRng(strSeed(`${key}|w#${at}`)); const o = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    const sc = orderScore(words, o); if (sc < bs) { best = o; bs = sc; }
  }
  return best.map(i => words[i]);
}
const tokens = (s) => String(s).split(/\s+/).filter(Boolean);
const answerTally = { grammar: [], vocab: [], irrelevant: [], insert: [] };

function buildChapter(n) {
  const V = VARIANTS[n];
  const src = SOURCE.find(c => c.no === n);
  const passage = src.sentences;
  const P = V.P;
  const idx = SOURCE.findIndex(c => c.no === n);
  const pos = (key) => POS[key][idx];

  const mc = (key, it, extra = {}) => {
    const p = pos(key);
    if (it.c.length !== 5) fail(n, `${key} 보기 ${it.c.length}개`);
    if (it.dx.length !== 4) fail(n, `${key} 오답 해설 ${it.dx.length}개`);
    if (new Set(it.c).size !== 5) fail(n, `${key} 보기 중복`);
    return { ...extra, choices: place(it.c, p), answer: p, explanation_ko: fillA(it.ex, p), distractor_ko: distractorText(it.dx, p) };
  };
  const withEdits = (edits = []) => {
    const p = P.slice();
    for (const [si, from, to] of edits) {
      if (!p[si]?.includes(from)) fail(n, `edit "${from}" 가 P[${si}] 에 없음`);
      else p[si] = p[si].replace(from, to);
    }
    return p;
  };
  const ul = (key, it) => {
    const p = withEdits(it.edits);
    const underlines = it.ul.map(([si, text, correct, fix], i) => {
      if (!p[si]?.includes(text)) fail(n, `${key} 밑줄 "${text}" 가 문장 ${si} 에 없음`);
      return { no: i + 1, sent_index: si, text, correct, ...(correct ? {} : { fix }) };
    });
    const wrong = underlines.filter(u => !u.correct);
    if (underlines.length !== 5 || wrong.length !== 1) fail(n, `${key} 밑줄 5개·오답 1개여야 함`);
    answerTally[key].push(wrong[0]?.no);
    return { passage: p, underlines, choices: CIRC.slice(), answer: wrong[0]?.no, explanation_ko: it.ex, distractor_ko: it.dx };
  };

  const by = {};
  by.theme = { passage: P, ...mc('theme', V.theme) };
  by.gist = { passage: P, ...mc('gist', V.gist) };
  by.title = { passage: P, ...mc('title', V.title) };
  if (!P.some(s => s.includes(V.implication.u))) fail(n, `함의 밑줄 "${V.implication.u}" 가 P 에 없음`);
  by.implication = { passage: P, underlined: V.implication.u, ...mc('implication', V.implication) };
  by.grammar = ul('grammar', V.grammar);
  by.vocab = ul('vocab', V.vocab);
  if (!P[V.blank.si]?.includes(V.blank.t)) fail(n, `빈칸 대상 "${V.blank.t}" 가 P[${V.blank.si}] 에 없음`);
  if (V.blank.c[0] !== V.blank.t) fail(n, '빈칸 정답(c[0]) ≠ blank_target');
  by.blank = { passage: P, blank_sentence_index: V.blank.si, blank_target: V.blank.t, ...mc('blank', V.blank) };
  if (V.irrelevant.s.length !== 5) fail(n, `무관 문장 ${V.irrelevant.s.length}개`);
  answerTally.irrelevant.push(V.irrelevant.a);
  by.irrelevant = { intro: V.irrelevant.intro, sentences: V.irrelevant.s, choices: CIRC.slice(), answer: V.irrelevant.a,
    explanation_ko: V.irrelevant.ex, distractor_ko: V.irrelevant.dx };
  {
    const o = V.order; const p = pos('order');
    const others = ORDER_PERMS.filter(x => x !== o.ans).slice(0, 4);
    others.splice(p - 1, 0, o.ans);
    by.order = { given: o.given, blocks: o.blocks, choices: others.map(x => x.split('-').map(k => `(${k})`).join(' - ')),
      answer: p, explanation_ko: fillA(o.ex, p), distractor_ko: o.dx };
  }
  if (V.insert.seg.length !== 5) fail(n, `삽입 구획 ${V.insert.seg.length}개`);
  answerTally.insert.push(V.insert.a);
  by.insert = { insert_sentence: V.insert.s, passage_marked: V.insert.seg.map((text, i) => ({ text, slot_after: i + 1 })),
    choices: CIRC.slice(), answer: V.insert.a, explanation_ko: V.insert.ex, distractor_ko: V.insert.dx };
  {
    const s = V.summary; const p = pos('summary');
    if (s.opts.length !== 5) fail(n, '요약 보기 5개여야 함');
    const opts = place(s.opts, p).map(([a, b], i) => ({ no: i + 1, A: a, B: b }));
    by.summary = { passage: P, summary_template: s.tpl, options: opts, answer: p, explanation_ko: fillA(s.ex, p), distractor_ko: s.dx };
  }
  by.writing = V.writing.map((w, i) => {
    const base = { subtype: w.t };
    if (w.t === 'word_order') return { ...base, subtype_label: '배열 영작', question: '다음 우리말과 같은 뜻이 되도록 <보기>의 단어를 모두 배열하여 영작하시오.',
      ko_prompt: w.ko, words: plainShuffle(tokens(w.ans.replace(/[.?!]$/, '')), `${UNIT}${n}|w${i}`), answer: w.ans, explanation_ko: w.ex };
    if (w.t === 'conditioned_write') {
      const cnt = tokens(w.ans).length;
      if (cnt !== w.words) fail(n, `조건 영작 "${w.ans}" 실제 ${cnt}단어 ≠ 조건 ${w.words}단어`);
      return { ...base, subtype_label: '조건 영작', question: `다음 조건에 맞게 우리말을 영작하시오. (총 ${w.words}단어)`,
        ko_prompt: w.ko, conditions: [...w.cond, `총 ${w.words}단어`], answer: w.ans, explanation_ko: w.ex };
    }
    if (w.t === 'fill_blank') {
      const blanks = (w.ctx.match(/_{3,}/g) || []).length; const parts = w.ans.split(/,\s*|\s+/).filter(Boolean).length;
      if (blanks !== parts) fail(n, `빈칸 완성 빈칸 ${blanks}개 ≠ 정답 ${parts}개 ("${w.ans}")`);
      return { ...base, subtype_label: '빈칸 완성', question: '빈칸에 알맞은 말을 넣어 문장을 완성하시오.',
        ko_prompt: w.ko, context: w.ctx, template: w.ctx, answer: w.ans, explanation_ko: w.ex };
    }
    if (w.t === 'translate_ko') return { ...base, subtype_label: '우리말 해석', question: '다음 문장을 우리말로 해석하시오.',
      en_prompt: w.en, answer: w.ans, explanation_ko: w.ex };
    if (w.t === 'summary_word') return { ...base, subtype_label: '요약문 완성', show_passage: true,
      question: '본문을 한 문장으로 요약할 때 빈칸 (A), (B)에 들어갈 단어를 본문에서 찾아 쓰시오.',
      summary: w.sum, answer_a: w.a, answer_b: w.b, explanation_ko: w.ex };
    if (w.t === 'topic_write') return { ...base, subtype_label: '주제문 영작', question: '글의 주제를 한 문장으로 영작하시오.',
      ko_prompt: w.ko, ...(w.cond ? { conditions: w.cond } : {}), answer: w.ans, explanation_ko: w.ex };
    fail(n, `writing subtype ${w.t}?`); return base;
  });
  const full = passage.join(' ').toLowerCase();
  for (const w of by.writing) if (w.subtype === 'summary_word')
    for (const x of [w.answer_a, w.answer_b]) if (!full.includes(x.toLowerCase())) fail(n, `요약문 서술형 "${x}" 본문 미등장`);
  for (const w of by.writing) if (w.subtype === 'translate_ko' && !passage.includes(w.en_prompt)) fail(n, `해석 문항 영문이 원문 문장과 다름: ${w.en_prompt.slice(0, 40)}…`);

  const variant = { $schema_version: 'variant-v0.3-type-grouped', $ref_source: `${n}.json`, passage_id: n, topic_ko: V.topic_ko,
    ...(V.writing_passage ? { writing_passage: V.writing_passage } : {}), by_type: by };
  fs.writeFileSync(path.join(OUT, `${n}-variant.json`), JSON.stringify(variant, null, 1) + '\n');
  console.log(`✓ ${UNIT} ch${n}  P ${P.length}문장 · 서술형 ${by.writing.length}`);
}

const only = process.argv[3] ? [+process.argv[3]] : SOURCE.map(c => c.no);
for (const n of only) {
  if (!VARIANTS[n]) { console.log(`· ch${n} 스펙 없음 — 건너뜀`); continue; }
  buildChapter(n);
}
if (!process.argv[3]) for (const [k, arr] of Object.entries(answerTally)) {
  const cnt = {}; arr.forEach(a => { cnt[a] = (cnt[a] || 0) + 1; });
  const max = Math.max(...Object.values(cnt));
  if (arr.length >= 4 && max > Math.ceil(arr.length / 2)) warn(`${k} 정답 번호 쏠림 ${JSON.stringify(cnt)}`);
}
if (errors) { console.error(`\n❌ 오류 ${errors}건`); process.exit(1); }
console.log(`\n✅ ${UNIT} 변형 생성 완료 — 오류 0${warns ? ` · 경고 ${warns}` : ''}`);
