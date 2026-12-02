#!/usr/bin/env node
/* ===================================================================
 * 신서고 YBM 영어II L1 — 5개 챕터 분석지 합본 (일회성)
 * ===================================================================
 * dist/{1..5}.html 의 .page 섹션을 순서대로 이어붙여 단일 PDF 로 만든다.
 * 공용 builder/combine.mjs 는 모의고사 표지("18~45번" 등)가 하드코딩돼 있고
 * 페이지 번호를 챕터별 원본(1..7, 1..7, ...)그대로 두므로 이 폴더 전용으로 분리.
 *
 * 핵심: 합본 전체를 통해 **페이지 번호를 1부터 연속 재부여**한다.
 *   각 .page 의 <span class="pageno">N</span> 을 누적 카운터로 교체.
 *   표지는 번호를 매기지 않는다(표지 다음 본문이 1페이지).
 *
 * 사용법:
 *   node _oneoff-신서고-YBM-L1/combine.mjs <L1|L2> [출력파일명.pdf]
 * =================================================================== */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SOURCE as SOURCE_L5 } from './_SOURCE-L5.js';
import { SOURCE as SOURCE_L6 } from './_SOURCE-L6.js';
import { SOURCE as SOURCE_L6X } from './_SOURCE-L6X.js';
import { SOURCE as SOURCE_L8X } from './_SOURCE-L8X.js';
import { SOURCE as SOURCE_L7 } from './_SOURCE-L7.js';
import { SOURCE as SOURCE_L8 } from './_SOURCE-L8.js';
import { SOURCE as SOURCE_L7B } from './_SOURCE-L7B.js';
import { SOURCE as SOURCE_L8B } from './_SOURCE-L8B.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const LESSONS = {
  L5: {
    source: SOURCE_L5,
    lessonNo: 5,
    coverTitle: '목일중 2학년<br>비상 영어 2',
    titleEn: 'The Pea Blossom',
    coverSub: '비상(황종배) 중학교 영어 2<br>Lesson 5 · The Pea Blossom',
    docTitle: '목일중 2학년 · 비상 Lesson 5 본문분석 합본 — Terra Nova',
    out: '목일중2_비상_Lesson5_본문분석_합본.pdf',
  },
  L6: {
    source: SOURCE_L6,
    lessonNo: 6,
    coverTitle: '목일중 2학년<br>비상 영어 2',
    titleEn: 'Science Is the Key',
    coverSub: '비상(황종배) 중학교 영어 2<br>Lesson 6 · Science Is the Key',
    docTitle: '목일중 2학년 · 비상 Lesson 6 본문분석 합본 — Terra Nova',
    out: '목일중2_비상_Lesson6_본문분석_합본.pdf',
    /* 본문 전문을 몇 장에 나눠 실을지(사용자 요청 2026-09-01).
       37문장을 한 장에 몰면 자동 맞춤 배율이 내려가 글씨가 너무 작아진다. */
    fulltextPages: 2,
    /* 교과서 원문에 실린 도해(미드저니 삽화가 아니다).
       예전에는 삽화 이미지 위에 합성돼 사진이 가려졌다 → LOGIC FLOW 아래로 분리. */
    figures: {
      2: { file: 'assets/figure-2.png', caption: 'Q1. 텐트 치기에 더 나은 자리는? — 태양의 이동과 그림자' },
      3: { file: 'assets/figure-3.png', caption: 'Q2. 물수제비 뜨기에 더 나은 각도는? — 20도 vs 50도' },
      4: { file: 'assets/figure-4.png', caption: 'Q3. 장작을 쌓는 가장 좋은 방법은? — 공기가 통하는 엇갈리기' },
    },
  },
  /* 6과 추가 지문(학교 배부 프린트 Lesson 6 Extra Reading, 2026-09-23 추가) */
  L6X: {
    source: SOURCE_L6X,
    lessonNo: 6,
    coverTitle: '목일중 2학년<br>비상 영어 2',
    titleEn: 'Day of Silence',
    coverSub: '비상(황종배) 중학교 영어 2<br>Lesson 6 Extra Reading · Day of Silence',
    docTitle: '목일중 2학년 · 비상 Lesson 6 Extra Reading 본문분석 합본 — Terra Nova',
    out: '목일중2_비상_Lesson6_ExtraReading_본문분석_합본.pdf',
  },
  /* 8과 추가 지문(학교 배부 프린트 Lesson 8 Extra Reading · Honey Bees, 2026-12-02 추가) */
  L8X: {
    source: SOURCE_L8X,
    lessonNo: 8,
    coverTitle: '목일중 2학년<br>비상 영어 2',
    titleEn: 'Honey Bees',
    coverSub: '비상(황종배) 중학교 영어 2<br>Lesson 8 Extra Reading · Honey Bees',
    docTitle: '목일중 2학년 · 비상 Lesson 8 Extra Reading 본문분석 합본 — Terra Nova',
    out: '목일중2_비상_Lesson8_ExtraReading_본문분석_합본.pdf',
  },
  L7: {
    source: SOURCE_L7,
    lessonNo: 7,
    coverTitle: '목일중 2학년<br>비상 영어 2',
    titleEn: 'Food Brings Us Together',
    coverSub: '비상(황종배) 중학교 영어 2<br>Lesson 7 · Food Brings Us Together',
    docTitle: '목일중 2학년 · 비상 Lesson 7 본문분석 합본 — Terra Nova',
    out: '목일중2_비상_Lesson7_본문분석_합본.pdf',
    /* 본문 전문 31문장을 한 장에 몰면 너무 길다(사용자 요청 2026-11-05) → 두 장으로 나눈다. */
    fulltextPages: 2,
  },
  L8: {
    source: SOURCE_L8,
    lessonNo: 8,
    coverTitle: '목일중 2학년<br>비상 영어 2',
    titleEn: 'The Last Wild Race',
    coverSub: '비상(황종배) 중학교 영어 2<br>Lesson 8 · The Last Wild Race',
    docTitle: '목일중 2학년 · 비상 Lesson 8 본문분석 합본 — Terra Nova',
    out: '목일중2_비상_Lesson8_본문분석_합본.pdf',
  },
  /* 봉영여중 2학년용 사본(2026-11-05) — L7 과 내용 동일, 학교명만 다르다. */
  L7B: {
    source: SOURCE_L7B,
    lessonNo: 7,
    fulltextPages: 2,
    coverTitle: '봉영여중 2학년<br>비상 영어 2',
    titleEn: 'Food Brings Us Together',
    coverSub: '비상(황종배) 중학교 영어 2<br>Lesson 7 · Food Brings Us Together',
    docTitle: '봉영여중 2학년 · 비상 Lesson 7 본문분석 합본 — Terra Nova',
    out: '봉영여중2_비상_Lesson7_본문분석_합본.pdf',
  },
  /* 봉영여중 2학년용 사본(2026-11-05) — L8 과 내용 동일, 학교명만 다르다. */
  L8B: {
    source: SOURCE_L8B,
    lessonNo: 8,
    coverTitle: '봉영여중 2학년<br>비상 영어 2',
    titleEn: 'The Last Wild Race',
    coverSub: '비상(황종배) 중학교 영어 2<br>Lesson 8 · The Last Wild Race',
    docTitle: '봉영여중 2학년 · 비상 Lesson 8 본문분석 합본 — Terra Nova',
    out: '봉영여중2_비상_Lesson8_본문분석_합본.pdf',
  },
};

const lessonId = (process.argv[2] || 'L5').toUpperCase();
const LESSON = LESSONS[lessonId];
if (!LESSON) {
  console.error(`알 수 없는 과: ${lessonId} (L5 / L6 / L6X / L7 / L8 / L7B / L8B / L8X)`);
  process.exit(2);
}
const SOURCE = LESSON.source;
const DIST = path.join(__dirname, 'dist', lessonId);

/* 표지에 찍을 원문 문장 수 — 정본(_SOURCE*.js)에서 계산한다.
 * ★ 하드코딩 금지: 예전에 "Lesson 1 / 70문장" 이 표지에 박혀 있어 L2 합본에도
 *   L1 제목·문장수가 찍히는 사고가 있었다(2026-08-17 발견). */
const SENTENCE_TOTAL = SOURCE.reduce((a, c) => a + (c.sentences?.length ?? 0), 0);

/* combined.html 에서 styles/analysis.css 까지의 상대경로를 실제 위치로 계산한다.
 * ★ 하드코딩('../styles/...') 금지 — dist/{L1,L2}/ 로 한 단계 깊어지면서 경로가 깨졌고,
 *   CSS 가 없으면 .page 의 A4 고정 높이가 사라져 페이지가 재배치되며 장수가 줄어든다
 *   (34섹션 → 28페이지로 유실된 사고). */
const cssHref = (path.relative(DIST, path.join(__dirname, 'styles', 'analysis.css')) || '')
  .replace(/\\/g, '/');

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const outName = process.argv[3] || LESSON.out;

// ── 1) 챕터별 .page 섹션 수집 ────────────────────────────────────
const files = (await fs.readdir(DIST))
  .filter(f => /^\d+\.html$/.test(f))
  .sort((a, b) => parseInt(a) - parseInt(b));
if (!files.length) {
  console.error(`dist 에 {N}.html 이 없습니다: ${DIST}`);
  process.exit(1);
}

let allPages = '';
let pageNo = 0;                       // 본문 페이지 누적 카운터(표지 제외)
const toc = [];                       // 목차용: 챕터 시작 페이지

for (const f of files) {
  const chNo = parseInt(f);
  const ch = SOURCE.find(c => c.no === chNo);
  const html = await fs.readFile(path.join(DIST, f), 'utf8');
  const body = (html.match(/<body>([\s\S]*?)<\/body>/i) || [, html])[1];
  const sections = body.match(/<section class="page">[\s\S]*?<\/section>/g) || [];
  if (!sections.length) {
    console.warn(`   ⚠️  ${f}: .page 섹션을 찾지 못함 — 건너뜀`);
    continue;
  }

  toc.push({ no: chNo, subtitle: ch?.subtitle ?? `Chapter ${chNo}`, start: pageNo + 1, pages: sections.length });

  const renumbered = sections.map(sec => {
    pageNo += 1;
    // 푸터의 페이지 번호를 합본 기준 연속 번호로 교체.
    // .pageno 는 각 .page 에 정확히 1개 — 첫 번째 것만 안전하게 치환한다.
    let replaced = false;
    return sec.replace(/(<span class="pageno">)(\d+)(<\/span>)/, (m, a, _n, c) => {
      if (replaced) return m;
      replaced = true;
      return `${a}${pageNo}${c}`;
    });
  });

  /* 교과서 도해를 LOGIC FLOW 블록 바로 아래에 붙인다.
     .flow-h 이후 page-body 가 닫히는 지점 앞에 끼워 넣는다.
     미드저니 삽화(.illust)는 INTRO 면, 이 도해는 flow 가 있는 면에 들어간다. */
  /* 2026-09-01: 새 미드저니 사진을 받아 illust-{2,3,4}.png 가 '합성본 → 순수 사진'
     으로 교체됐다. 상단 삽화를 제거하던 임시 블록은 더 이상 필요 없어 삭제.
     (INTRO = 미드저니 사진 / PASSAGE flow 아래 = 교과서 도해 로 슬롯이 분리됨) */

  /* ★ 2026-09-01: 교과서 도해는 이제 build.mjs 가 data/L6/*.json 의
     textbook_figure 필드를 읽어 직접 렌더한다(PASSAGE 면 LOGIC FLOW 아래).
     여기서 또 끼워 넣으면 같은 도해가 두 번 나오므로 주입하지 않는다.
     LESSONS[].figures 는 캡션 참고용으로만 남겨 둔다. */
  const fig = null;
  if (fig) {
    let placed = false;
    for (let i = 0; i < renumbered.length && !placed; i++) {
      const sec = renumbered[i];
      const k = sec.indexOf('<div class="flow-h"');
      if (k < 0) continue;
      /* .flow-h 의 짝이 맞는 닫는 </div> 를 직접 찾는다.
         '그 다음 </div>' 로 잡으면 섹션마다 중첩 깊이가 달라 엉뚱한 위치에 붙는다
         (Ch4 도해가 SENTENCE ANALYSIS 뒤로 밀려난 사고). */
      let depth = 0, p = k, endIdx = -1;
      const RE = /<\/div>|<div/g;
      RE.lastIndex = k;
      let m;
      while ((m = RE.exec(sec))) {
        if (m[0] === '</div>') { depth -= 1; if (depth === 0) { endIdx = m.index + 6; break; } }
        else depth += 1;
      }
      if (endIdx < 0) continue;
      const figHtml = '\n    <figure class="tb-figure">\n'
        + `      <img src="${fig.file}" alt="${esc(fig.caption)}">\n`
        + `      <figcaption>${esc(fig.caption)}</figcaption>\n`
        + '    </figure>';
      renumbered[i] = sec.slice(0, endIdx) + figHtml + sec.slice(endIdx);
      placed = true;
    }
    console.log(placed
      ? `   [도해] Ch${chNo} 교과서 도해 -> LOGIC FLOW 아래`
      : `   [경고] Ch${chNo}: flow 블록을 찾지 못해 도해를 넣지 못했다`);
  }

  allPages += `\n<!-- ===== Chapter ${chNo} · ${ch?.subtitle ?? ''} ===== -->\n` + renumbered.join('\n');
  console.log(`   ✓ Ch${chNo} ${String(sections.length).padStart(2)}p  → 합본 ${toc[toc.length - 1].start}~${pageNo}p`);
}

// ── 2) 표지 + 목차 (번호 없음) ──────────────────────────────────
/* 목차 대신 '본문 전문' 한 장 — 원문 전 문장을 번호·해석과 함께 한 페이지에 싣는다.
   정본(_SOURCE-*.js)의 영어 문장과 챕터 JSON 의 passage_ko 를 짝지어 만든다.
   (사용자 요청 2026-08-29: 목차 페이지를 본문 문장 나열 페이지로 교체) */
const fullLines = [];
let gIdx = 0;
for (const ch of SOURCE) {
  let ko = [];
  try {
    ko = JSON.parse(await fs.readFile(path.join(__dirname, 'data', lessonId, `${ch.no}.json`), 'utf8')).passage_ko || [];
  } catch { /* 해석이 없으면 영어만 싣는다 */ }
  ch.sentences.forEach((en, i) => {
    gIdx += 1;
    fullLines.push(`      <div class="line">
        <span class="num">${gIdx}</span>
        <div class="ft-en">${esc(en)}</div>
        <div class="ft-ko">${esc(ko[i] ?? '')}</div>
      </div>`);
  });
}
/* 본문 전문을 fulltextPages 장으로 나눈다(기본 1장).
   한 장에 몰아 넣으면 문장이 많은 과는 자동 맞춤 배율이 내려가 글씨가 작아진다.
   장수를 늘리면 각 장이 독립적으로 배율을 다시 잡아 글씨가 커진다. */
const FT_PAGES = Math.max(1, LESSON.fulltextPages ?? 1);
const ftChunks = [];
{
  const per = Math.ceil(fullLines.length / FT_PAGES);
  for (let i = 0; i < fullLines.length; i += per) ftChunks.push(fullLines.slice(i, i + per));
}

const cover = `<section class="page cover-page">
  <div class="cover-wrap">
    <div class="cover-brand">Terra Nova</div>
    <div class="cover-title">${LESSON.coverTitle ?? '신서고 2학년 2학기<br>중간고사 대비'}</div>
    <div class="cover-sub">${LESSON.coverSub ?? `YBM(박준언) 영어II · Lesson ${LESSON.lessonNo}<br>${esc(LESSON.titleEn)}`}</div>
    <div class="cover-meta">본문 분석 합본 · 전 ${pageNo}페이지 · 원문 ${SENTENCE_TOTAL}문장 전수 분석</div>
  </div>
</section>

${ftChunks.map((rows, i) => `<section class="page toc-page-sec">
  <div class="page-body">
    <div class="section-bar alt">FULL TEXT · 본문 전문<span class="bar-sub">원문 ${SENTENCE_TOTAL}문장${ftChunks.length > 1 ? ` · ${i + 1}/${ftChunks.length}` : ''}</span></div>
    <div class="fulltext fulltext-all">
${rows.join('\n')}
    </div>
  </div>
</section>`).join('\n\n')}`;

const extraCss = `
  /* 교과서 도해 — LOGIC FLOW 아래.
     본문 폭 전면(100%)은 너무 커서 페이지를 잡아먹는다 → 68% 로 줄이고 가운데 정렬.
     (사용자 요청 2026-09-01) */
  .tb-figure { margin: 9px 0 0; text-align: center; }
  .tb-figure img {
    width: 68%; max-width: 68%; height: auto; display: block; margin: 0 auto;
    border: 1px solid var(--c-line); border-radius: 6px;
  }
  .tb-figure figcaption {
    margin-top: 5px; font-size: 8.4pt; color: var(--c-muted); letter-spacing: .01em;
  }

  /* 합본 N페이지 누적 시 Chromium PDF 페이지 경계 드리프트 방지 — A4 박스 고정.
     .page 의 화면용 margin(12px)·그림자는 PDF 에서 누적 오차를 만들므로 제거한다. */
  @page { size: A4; margin: 0; }
  html, body { margin: 0; padding: 0; }
  .page { box-sizing: border-box; margin: 0 auto; box-shadow: none; }

  /* .page 는 이미 display:flex; flex-direction:column 이므로 세로축이 main axis.
     표지는 위/아래 패딩이 비대칭(12mm/16mm)이라 justify-content:center 만으로는
     살짝 아래로 내려가 보인다 → 패딩을 대칭으로 잡고 wrap 을 margin:auto 로 띄운다. */
  .cover-page { align-items:center; justify-content:center; text-align:center; padding:14mm; }
  .cover-wrap { max-width: 82%; margin: auto; }
  .cover-brand { font-family:'Inter'; font-size:17pt; font-weight:800; letter-spacing:.08em; color:var(--c-mint-deep); margin-bottom:22px; }
  .cover-title { font-size:29pt; font-weight:800; color:var(--c-text); line-height:1.3; margin-bottom:18px; }
  .cover-sub   { font-size:14pt; font-weight:700; color:var(--c-text-soft); line-height:1.6; margin-bottom:26px; }
  .cover-meta  { font-size:10.5pt; color:var(--c-muted); letter-spacing:.02em; }

  /* 본문 전문 한 장 — 원문 전 문장이 A4 한 장에 들어가야 한다.
     크기를 고정하면 문장 수가 적은 과(L5 24문장)는 아래에 큰 여백이 남고,
     많은 과(L6 31문장)는 잘린다. 그래서 --ft 배율 하나로 폰트·행간·여백을
     함께 묶고, 아래 '자동 맞춤' 루프가 페이지에 꽉 차는 최대 배율을 실측으로 찾는다.
     ★ .page-body 는 overflow:hidden 이라 넘쳐도 에러 없이 '잘린 채' 인쇄된다 —
       크기를 손으로 바꾸지 말고 반드시 이 루프를 통과시킬 것. */
  .toc-page-sec .page-body { overflow: hidden; }
  .fulltext-all {
    --ft: 1;
    margin-top: calc(9px * var(--ft));
    gap: 0;
    padding: calc(8px * var(--ft)) calc(13px * var(--ft));
  }
  .fulltext-all .line {
    padding: calc(2.6px * var(--ft)) 0 calc(2.6px * var(--ft)) calc(23px * var(--ft));
  }
  .fulltext-all .num {
    width: calc(17px * var(--ft));
    height: calc(15px * var(--ft));
    line-height: calc(15px * var(--ft));
    font-size: calc(7.4pt * var(--ft));
    top: calc(2px * var(--ft));
  }
  .fulltext-all .ft-en { font-size: calc(9.1pt * var(--ft)); line-height: 1.4; }
  .fulltext-all .ft-ko { font-size: calc(8.2pt * var(--ft)); line-height: 1.38; margin-top: calc(1px * var(--ft)); }
`;

const combinedHtml = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>${LESSON.docTitle ?? `신서고 2-2 중간 · YBM 영어II Lesson ${LESSON.lessonNo} 본문분석 합본 — Terra Nova`}</title>
<link rel="stylesheet" href="${cssHref}">
<style>${extraCss}</style>
</head>
<body>
${cover}
${allPages}
</body>
</html>`;

const combinedHtmlPath = path.join(DIST, 'combined.html');
await fs.writeFile(combinedHtmlPath, combinedHtml, 'utf8');
console.log(`\n📄 combined.html — 표지1 + 본문전문${ftChunks.length} + 본문 ${pageNo}p (총 ${pageNo + 1 + ftChunks.length}p)`);

// ── 3) PDF 렌더 ────────────────────────────────────────────────
const puppeteer = (await import('puppeteer')).default;
const browser = await puppeteer.launch({ headless: 'new' });
const page = await browser.newPage();
await page.goto(pathToFileURL(combinedHtmlPath).href, { waitUntil: 'networkidle0' });

/* ── 본문 전문 페이지 자동 맞춤 ─────────────────────────────────
   --ft 배율을 이분 탐색해 '넘치지 않는 최대값'을 찾는다.
   .page-body 가 overflow:hidden 이라 넘침은 눈에 안 보이므로 실측이 유일한 안전장치다.
   찾은 배율을 combined.html 에 다시 써 넣어 HTML 과 PDF 가 같은 모습이 되게 한다. */
/* 본문 전문이 여러 장이면 **각 장을 따로** 맞춘다.
   한 배율을 공유하면 가장 빡빡한 장에 맞춰져 나머지 장 글씨까지 작아진다. */
const fitScales = await page.evaluate(() => {
  return [...document.querySelectorAll('.fulltext-all')].map((list) => {
    const body = list.closest('.page-body');
    const fits = (v) => {
      list.style.setProperty('--ft', String(v));
      void body.offsetHeight;                     // 강제 리플로우
      return body.scrollHeight <= body.clientHeight;
    };
    let lo = 0.6, hi = 2.0;
    if (!fits(lo)) { list.style.setProperty('--ft', String(lo)); return lo; }
    for (let i = 0; i < 22; i++) {
      const mid = (lo + hi) / 2;
      if (fits(mid)) lo = mid; else hi = mid;
    }
    const v = Math.floor(lo * 1000) / 1000;       // 안전하게 내림
    list.style.setProperty('--ft', String(v));
    return v;
  });
});

if (fitScales && fitScales.length) {
  const used = await page.evaluate(() =>
    [...document.querySelectorAll('.fulltext-all')].map((l) => {
      const b = l.closest('.page-body');
      return { used: b.scrollHeight, avail: b.clientHeight };
    }));
  fitScales.forEach((v, i) => {
    const m = used[i];
    console.log(`   본문 전문 ${i + 1}/${fitScales.length} 자동 맞춤: 배율 ${v}  (${m.used}/${m.avail}px, ${(m.used / m.avail * 100).toFixed(1)}% 사용)`);
  });
  /* HTML 산출물에도 장별 배율을 박아 둔다(브라우저로 열어도 PDF 와 같게). */
  let k = 0;
  const fixed = combinedHtml.replace(/<div class="fulltext fulltext-all">/g,
    () => `<div class="fulltext fulltext-all" style="--ft:${fitScales[k++] ?? 1}">`);
  await fs.writeFile(combinedHtmlPath, fixed, 'utf8');
  await page.goto(pathToFileURL(combinedHtmlPath).href, { waitUntil: 'networkidle0' });
}

const outPath = path.join(DIST, outName);
await page.pdf({
  path: outPath, format: 'A4', printBackground: true,
  margin: { top: '0', bottom: '0', left: '0', right: '0' },
  preferCSSPageSize: true,
});
await browser.close();
console.log(`✅ 합본 PDF → ${path.relative(process.cwd(), outPath)}`);
