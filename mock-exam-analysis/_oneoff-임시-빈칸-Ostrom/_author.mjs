/* 임시 분석지 — Elinor Ostrom(공유지 문제) 빈칸 추론 1문항
 * 실행: node _author.mjs → data/1.json   (JSON 을 직접 고치지 말 것)
 * 개인 용도 1회성. 판매·업로드 파이프라인에 연결하지 않는다.
 *
 * 마크업  en: [h:주어] [g:동사] [r:핵심] [k:빈칸 정답]  ' / ' = 끊어읽기
 *         note/points/comment: {english} → Inter, **강조** → <strong>
 * 검사    카드 영문 = 원문, 빈칸 정답 = 보기 ①, 해석 수, 어휘 본문 등장 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ANSWER = 'participate in decisions to change the rules';

/* 원문(사용자 제공). 2번 문장의 빈칸은 분석지 규칙대로 정답으로 채웠다. */
const passage = [
  'Elinor Ostrom found that there are several factors critical to bringing about stable institutional solutions to the problem of the commons.',
  `She pointed out, for instance, that the actors affected by the rules for the use and care of resources must have the right to ${ANSWER}.`,
  'For that reason, the people who monitor and control the behavior of users should also be users and/or have been given a mandate by all users.',
  'This is a significant insight, as it shows that prospects are poor for a centrally directed solution to the problem of the commons coming from a state power in comparison with a local solution for which users assume personal responsibility.',
  'Ostrom also emphasizes the importance of democratic decision processes and that all users must be given access to local forums for solving problems and conflicts among themselves.',
  'Political institutions at central, regional, and local levels must allow users to devise their own regulations and independently ensure observance.',
];
const passage_ko = [
  'Elinor Ostrom은 공유지 문제에 대한 안정적인 제도적 해결책을 이끌어 내는 데 매우 중요한 몇 가지 요인이 있다는 것을 알아냈다.',
  '예를 들어, 그녀는 자원의 이용과 관리에 관한 규칙의 영향을 받는 행위자들이 그 규칙을 변경하는 결정에 참여할 권리를 가져야 한다고 지적했다.',
  '그러한 이유로, 이용자들의 행동을 감시하고 통제하는 사람들 또한 이용자이거나, 모든 이용자로부터 권한을 위임받은 사람이어야 한다(또는 둘 다여야 한다).',
  '이것은 중요한 통찰인데, 이용자들이 개인적 책임을 지는 지역적 해결책에 비해, 국가 권력에서 나오는 중앙 주도의 공유지 문제 해결책은 전망이 좋지 않다는 것을 보여 주기 때문이다.',
  'Ostrom은 또한 민주적 의사 결정 과정의 중요성과, 모든 이용자에게 그들 사이의 문제와 갈등을 해결하기 위한 지역 토론의 장에 참여할 기회가 주어져야 한다는 점을 강조한다.',
  '중앙, 지방 및 지역 수준의 정치 기관들은 이용자들이 자신들의 규정을 만들고 준수를 독립적으로 보장할 수 있게 해야 한다.',
];

const choices = [
  [ANSWER, '규칙을 변경하는 결정에 참여할', '정답. 감시·통제하는 사람도 이용자이거나 이용자의 **위임**을 받아야 하고, **민주적 의사 결정**이 중요하며, 이용자가 **스스로 규정을 만들어야**({devise their own regulations}) 한다는 내용이 모두 “규칙을 정하는 과정에 대한 **참여**”로 모인다.'],
  ['claim individual ownership of the resources', '자원에 대한 개인의 소유권을 주장할', '자원을 개인이 **나눠 갖는** 사유화가 아니라, 공동의 자원을 함께 **관리**하는 규칙에 관한 글이다. {personal responsibility}(개인적 책임)를 개인 소유로 오해하면 안 된다.'],
  ['use those resources to maximize their profits', '자신의 이익을 극대화하기 위해 그 자원을 사용할', '각자의 **이익 극대화**는 해결책이 아니라 오히려 공유지 문제를 일으키는 원인에 가깝다. 본문에 이를 권리로 인정하는 내용은 없다.'],
  ['demand free access to the communal resources', '공동 자원에 대한 자유로운 이용을 요구할', '본문의 {access}는 **자원**이 아니라 문제를 논의하는 **지역 토론의 장**({local forums})에 대한 것이다. 같은 단어를 이용한 함정이다.'],
  ['request proper distribution based on their merits', '자신의 공로에 따른 적절한 분배를 요청할', '공로에 따른 **분배**는 언급되지 않는다. 초점은 자원을 어떻게 나누느냐가 아니라 **누가 규칙을 정하느냐**에 있다.'],
];

/* 삽화가 있으면 1쪽에 23개까지만 들어간다. 넘치면 빌더가 아래 단어부터 경고 없이 뺀다. */
const vocab = [
  'critical|형|매우 중요한, 결정적인|crucial, vital|trivial',
  'bring about|숙|~을 이끌어 내다|cause, produce|prevent',
  'stable|형|안정적인|steady, secure|unstable',
  'institutional|형|제도적인, 기관의|organizational|—',
  'commons|명|공유지, 공유 자원|shared resources|private property',
  'point out|숙|~을 지적하다|indicate, note|overlook',
  'affect|동|영향을 미치다|influence|—',
  'care|명|관리, 돌봄|maintenance|neglect',
  'participate in|숙|~에 참여하다|take part in|withdraw from',
  'monitor|동|감시하다, 관찰하다|observe, supervise|ignore',
  'mandate|명|(위임받은) 권한, 위임|authorization|prohibition',
  'significant|형|중요한, 의미 있는|important|insignificant',
  'insight|명|통찰(력)|understanding|—',
  'prospect|명|전망, 가망|outlook, chance|—',
  'centrally|부|중앙에서|—|locally',
  'state power|명|국가 권력|government authority|—',
  'actor|명|행위자, 주체|agent, participant|—',
  'assume|동|(책임을) 지다, 맡다|take on, undertake|avoid',
  'emphasize|동|강조하다|stress, highlight|downplay',
  'forum|명|토론의 장, 공론장|place for discussion|—',
  'devise|동|고안하다, 만들다|design, formulate|—',
  'regulation|명|규정, 규제|rule|deregulation',
  'observance|명|(규칙의) 준수|compliance|violation',
];

const flow = [
  ['🔎', '발견 — 성공의 조건', 'Ostrom은 공유지 문제를 **안정적인 제도**로 해결하는 데 꼭 필요한 요인들이 있음을 알아냈다.'],
  ['🗳️', '조건 1 — 규칙 결정에 참여', '규칙의 영향을 받는 사람들은 **규칙을 바꾸는 결정에 참여**할 수 있어야 한다. 감시자도 이용자이거나 위임받은 사람이어야 한다.'],
  ['⚖️', '통찰 — 중앙보다 지역', '국가가 주도하는 해결책보다 이용자가 **직접 책임지는 지역적 해결책**의 전망이 더 좋다.'],
  ['🤝', '조건 2 — 민주적 자치', '모두가 **토론의 장**에 참여하고, 정치 기관은 이용자가 **스스로 규정을 만들고 지키게** 해야 한다.'],
];

const cards = [
  {
    en: `[h:Elinor Ostrom] [g:found] / [r:that] there are several factors / [r:critical to bringing about] stable institutional solutions / to the problem of the commons.`,
    chunks: 'Elinor Ostrom은 알아냈다 / 몇 가지 요인이 있다는 것을 / 안정적인 제도적 해결책을 이끌어 내는 데 매우 중요한 / 공유지 문제에 대한.',
    note: '**해석 도움** — {critical to ~}는 앞의 {several factors}를 뒤에서 꾸미는 형용사구이다. {the problem of the commons}는 여럿이 함께 쓰는 자원이 지나치게 이용되어 고갈되기 쉬운 문제를 말한다.',
    points: [
      ['grammar', '**형용사구의 후치 수식** — {factors (which are) critical to ~} “~에 매우 중요한 요인들”. {critical}은 여기서 “비판적인”이 아니라 “**매우 중요한**”.'],
      ['grammar', '**전치사 to + 동명사** — {critical to bringing about ~}의 {to}는 **전치사**이므로 뒤에 동명사가 온다({critical to bring about} ×).'],
    ],
  },
  {
    tags: ['title', 'write'],
    en: `[h:She] [g:pointed out], for instance, / [r:that] [h:the actors] [r:affected by the rules] / for the use and care of resources / [g:must have] the right / [k:to ${ANSWER}].`,
    chunks: '예를 들어 그녀는 지적했다 / 규칙의 영향을 받는 행위자들이 / 자원의 이용과 관리에 관한 / 권리를 가져야 한다고 / 그 규칙을 변경하는 결정에 참여할.',
    note: '**해석 도움** — that절의 주어는 {the actors}, 동사는 {must have}이다. 그 사이의 {affected by ~ resources}는 주어를 꾸미는 과거분사구이다. 밑줄 친 부분이 **빈칸 정답**이며, {for instance}가 있으므로 1번 문장의 “중요한 요인” 가운데 하나이다.',
    points: [
      ['grammar', '**과거분사구의 후치 수식** — {the actors (who are) affected by the rules} “규칙의 **영향을 받는** 행위자들”. 영향을 받는 쪽이므로 과거분사이다.'],
      ['grammar', '**형용사적 to부정사** — {the right to participate} “참여할 권리”, {decisions to change the rules} “규칙을 바꾸는 결정”. 둘 다 앞의 명사를 꾸민다.'],
      ['reading', '**빈칸 논리** — 바로 뒤 {For that reason}에 이어 감시자도 이용자이거나 위임받은 사람이어야 한다고 한다. 마지막의 {devise their own regulations}까지, 근거는 모두 **규칙을 만들고 바꾸는 과정에 대한 참여**를 가리킨다.'],
    ],
    para: [
      ['According to Ostrom, those subject to the rules governing shared resources should have a say in how those rules are revised.', 'Ostrom에 따르면, 공유 자원을 관리하는 규칙을 적용받는 사람들은 그 규칙을 어떻게 고칠지에 대해 의견을 낼 수 있어야 한다.'],
      ['Ostrom said that people affected by the rules on using resources should be able to help change those rules.', 'Ostrom은 자원 이용 규칙의 영향을 받는 사람들이 그 규칙을 바꾸는 데 참여할 수 있어야 한다고 말했다.'],
      ['People who follow the rules should help change them.', '규칙을 따르는 사람들이 그 규칙을 바꾸는 데 참여해야 한다.'],
    ],
  },
  {
    en: `[r:For that reason], / [h:the people] [r:who monitor and control the behavior of users] / [g:should also be] users / and/or [g:have been given] a mandate by all users.`,
    chunks: '그러한 이유로, / 이용자들의 행동을 감시하고 통제하는 사람들은 / 그들 또한 이용자여야 한다 / 그리고/또는 모든 이용자에게서 권한을 위임받은 상태여야 한다.',
    note: '**해석 도움** — 주어는 {the people}이고 {who ~ users}가 이를 꾸민다. {should}에 {be}와 {have been given}이 함께 이어진다. {and/or}는 “둘 다이거나 둘 중 하나”라는 뜻이다.',
    points: [
      ['grammar', '**should에 이어지는 병렬 구조** — {should also be ~ and/or (should) have been given ~}. 조동사 뒤이므로 {have}는 원형이다.'],
      ['grammar', '**should have p.p.의 의미 주의** — 여기서는 “~했어야 했는데 (하지 않았다)”라는 후회가 아니라, 권한을 **이미 받은 상태여야 한다**는 조건을 나타낸다. “주어진” 것이므로 완료 수동형 {have been given}을 쓴다.'],
      ['vocab', '**mandate** — “위임받은 권한”. 외부의 힘이 아니라 **이용자 전체**가 감시자에게 맡긴 권한이다.'],
    ],
  },
  {
    tags: ['write'],
    en: `[h:This] [g:is] a significant insight, / [r:as] it shows / that [h:prospects] [g:are] poor / for a centrally directed solution to the problem of the commons / [r:coming from a state power] / [r:in comparison with] a local solution / [r:for which] users assume personal responsibility.`,
    chunks: '이것은 중요한 통찰이다 / 보여 주기 때문에 / 전망이 좋지 않다는 것을 / 중앙에서 주도하는 공유지 문제 해결책에 대한 / 국가 권력에서 나오는 / 지역적 해결책에 비해 / 이용자들이 개인적 책임을 지는.',
    note: '**해석 도움** — that절의 뼈대는 {prospects are poor for A in comparison with B}로, “B에 비해 A는 전망이 좋지 않다”는 뜻이다. A는 **국가가 주도하는 중앙의 해결책**, B는 **이용자가 책임지는 지역적 해결책**이다.',
    points: [
      ['grammar', '**떨어져 있는 수식어** — {coming from a state power}는 바로 앞의 {the commons}가 아니라 {a centrally directed solution}을 꾸민다. 해결책이 국가 권력에서 “나오는” 것이므로 현재분사이다.'],
      ['grammar', '**전치사 + 관계대명사** — {a local solution for which users assume responsibility} ← {users assume responsibility for a local solution}. {for which} 뒤에는 완전한 절이 온다.'],
      ['reading', '**글의 대립 구도** — 중앙·국가 권력(전망이 나쁨) ↔ 지역·이용자의 책임(전망이 더 좋음). {as}는 “~ 때문에”라는 이유의 접속사이다.'],
    ],
    para: [
      ['This finding matters because it suggests that top-down measures imposed by the state are less promising than local arrangements for which users themselves are responsible.', '이 발견이 중요한 이유는, 국가가 시행하는 하향식 조치가 이용자 스스로 책임지는 지역적 방식보다 전망이 좋지 않음을 시사하기 때문이다.'],
      ['This is important because it shows that local solutions run by responsible users are more likely to work than solutions directed by the state.', '이것이 중요한 이유는, 책임 있는 이용자들이 운영하는 지역적 해결책이 국가가 주도하는 해결책보다 효과를 낼 가능성이 더 크다는 것을 보여 주기 때문이다.'],
      ['Local solutions have a better chance than state solutions.', '지역적 해결책은 국가의 해결책보다 성공할 가능성이 더 크다.'],
    ],
  },
  {
    en: `[h:Ostrom] also [g:emphasizes] / [r:the importance of democratic decision processes] / and [r:that] [h:all users] [g:must be given] access to local forums / for solving problems and conflicts among themselves.`,
    chunks: 'Ostrom은 또한 강조한다 / 민주적 의사 결정 과정의 중요성을 / 그리고 모든 이용자에게 지역 토론의 장에 참여할 기회가 주어져야 한다는 것을 / 그들 사이의 문제와 갈등을 해결하기 위한.',
    note: '**해석 도움** — {emphasizes}의 목적어는 두 개로, 명사구 {the importance of ~}와 명사절 {that all users ~}이다. {among themselves}는 “이용자들 사이의”라는 뜻이다.',
    points: [
      ['grammar', '**명사구와 명사절의 병렬** — {emphasizes [the importance of ~] and [that ~]}. {that}은 관계대명사가 아니라 목적어절을 이끄는 **접속사**이다.'],
      ['grammar', '**4형식의 수동태** — {give all users access} → {all users must be given access}. 간접목적어가 주어가 되고, 직접목적어 {access}는 동사 뒤에 남는다.'],
      ['reading', '**④번 보기의 함정** — 본문의 {access}는 **토론의 장**({local forums})에 참여할 기회이며, 자원을 자유롭게 이용한다는 뜻이 아니다.'],
    ],
  },
  {
    en: `[h:Political institutions] at central, regional, and local levels / [g:must allow] users / [r:to devise] their own regulations / and independently [r:ensure] observance.`,
    chunks: '중앙, 지방 및 지역 수준의 정치 기관들은 / 이용자들이 ~할 수 있게 해야 한다 / 자신들의 규정을 만들고 / 준수를 독립적으로 보장할 수 있게.',
    note: '**해석 도움** — {allow + 목적어 + to부정사}는 “~가 …할 수 있게 하다”라는 뜻이다. 정치 기관의 역할은 규칙을 대신 정하는 것이 아니라 **이용자의 자치를 허용하는 것**이다.',
    points: [
      ['grammar', '**to부정사의 병렬** — {allow users to devise ~ and (to) ensure ~}. {ensure}는 {must}가 아니라 {to}에 이어진다. 준수를 보장하는 주체는 정치 기관이 아니라 **이용자**이다.'],
      ['vocab', '**observance와 observation** — {observance}는 “(규칙의) **준수**”, {observation}은 “관찰”이다. 둘 다 동사 {observe}(준수하다, 관찰하다)에서 나왔다.'],
      ['reading', '**빈칸과의 연결** — {devise their own regulations}(스스로 규정을 만들다)는 빈칸의 **규칙 변경 결정에 참여하기**와 이어지는 근거이다.'],
    ],
  },
];

/* 삽화 — 이용자들이 공유 목초지에 모여 스스로 규칙을 정하는 장면(빈칸 정답 = 규칙 변경 결정에 참여).
 * 부정은 --no 파라미터로만, 지시부 800자 이하, 사람은 원경·뒷모습만. */
const PROMPT = 'A small circle of village herders seated on simple wooden benches in the middle of a lush shared green pasture, holding an open-air meeting together, seen from a distance and mostly from behind, sheep grazing peacefully around them, a clear stream and a few cottages beyond the meadow, calm mood of neighbors caring for common land together, fresh green, sky blue and warm cream palette, cinematic editorial illustration blended with painterly 3D rendering, bright vivid high-key daylight, cheerful airy mood, crisp clean composition, wide banner composition with the circle centered --ar 16:5 --v 8.1 --no text, letters, words, numbers, logos, labels, signs, flags, watermark, signature, close-up faces, distorted faces, deformed hands, extra fingers, fences, dark mood, gloom, fog, night, muted colors';

/* ── 생성 ── */
const fmt = (s) => s.replace(/\{([^{}]+)\}/g, '<span style="font-family:Inter">$1</span>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const SLASH = ' <span class="slash">/</span> ';
const CLS = { h: 'hl', g: 'hl-g', r: 'hl-r', k: 'key' };
const enHtml = (s) => s.replace(/\[(h|g|r|k):([^\[\]]+)\]/g, (_, k, t) => `<span class="${CLS[k]}">${t}</span>`).split(' / ').join(SLASH);
const plain = (h) => h.replace(/<span class="slash">\/<\/span>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const errs = [];
if (passage_ko.length !== passage.length || cards.length !== passage.length) errs.push('문장·해석·카드 수 불일치');
if (!passage[1].endsWith(`${choices[0][0]}.`)) errs.push('빈칸 정답 ≠ 보기 ①');
cards.forEach((c, i) => {
  if (plain(enHtml(c.en)) !== passage[i]) errs.push(`카드 ${i + 1} ≠ 원문\n  ${plain(enHtml(c.en))}\n  ${passage[i]}`);
});
const body = passage.join(' ').toLowerCase();
vocab.forEach(v => {
  const w = v.split('|')[0].toLowerCase().split(' ')[0];
  if (!body.includes(w.replace(/e$/, ''))) errs.push(`어휘 본문 미등장: ${v}`);
});
if (vocab.length > 23) errs.push(`어휘 ${vocab.length}개 — 1쪽에 23개까지만 들어간다`);
if (errs.length) { console.error('❌ ' + errs.join('\n❌ ')); process.exit(1); }

const data = {
  $schema_version: '1.0',
  exam: '영어 독해 · 빈칸 추론',
  question_no: 1,
  hide_brand: true,
  hide_head_no: true,
  type: '빈칸 추론',
  score: 3,
  question_text: '다음 빈칸에 들어갈 가장 적합한 것을 고르시오.',
  summary_ko: 'Elinor Ostrom은 공유지 문제를 안정적인 제도로 해결하는 데 꼭 필요한 조건들을 알아냈어요. 자원 이용 규칙의 영향을 받는 사람들은 그 규칙을 바꾸는 결정에 참여할 수 있어야 하고, 감시하는 사람도 이용자이거나 이용자들에게 권한을 위임받아야 해요. 이는 국가가 주도하는 방식보다 이용자가 직접 책임지는 지역적 해결책의 전망이 더 좋다는 것을 보여 줘요. 또한 민주적인 의사 결정이 중요하며, 정치 기관은 이용자가 스스로 규정을 만들고 지키게 해야 해요.',
  main_idea_en: 'The problem of the commons is better solved when users take part in making and enforcing their own rules than when solutions are directed by the state.',
  title_en: 'Let Users Make the Rules: Ostrom on Managing the Commons',
  illustration: { file: 'assets/illust-1.png', prompt: PROMPT },
  passage, passage_ko,
  choices: choices.map(([en, ko, comment], i) => ({ no: i + 1, en, ko, comment: fmt(comment), correct: i === 0 })),
  vocab: vocab.map(v => { const [word, pos, meaning, syn, ant] = v.split('|'); return { word, pos, meaning, syn, ant, deriv: '—' }; }),
  flow: flow.map(([emoji, title, b]) => ({ emoji, title, body: fmt(b) })),
  sentences: cards.map((c, i) => ({
    no: i + 1,
    tags: c.tags ?? [],
    en_html: enHtml(c.en),
    ko_chunks: c.chunks.split(' / ').join(SLASH),
    ko_full: passage_ko[i],
    note: fmt(c.note),
    points: c.points.map(([kind, text]) => ({ kind, text: fmt(text) })),
    paraphrasing: (c.para ?? []).map(([en, ko], k) => ({ level: ['high', 'mid', 'low'][k], en, ko })),
  })),
};
fs.writeFileSync(path.join(HERE, 'data', '1.json'), JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log(`✅ data/1.json — 문장 ${passage.length} · 카드 ${cards.length} · 어휘 ${vocab.length} · 정답 ①`);
