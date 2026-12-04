#!/usr/bin/env node
/* ===================================================================
 * 신목고 세계문학 U1 — 5개 챕터 분석지 합본 (일회성)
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
 *   node _oneoff-신목고-세계문학/combine.mjs <U1> [출력파일명.pdf]
 * =================================================================== */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SOURCE as SOURCE_RAW } from './_SOURCE-U1.js';
import { SOURCE as SOURCE_U2_RAW } from './_SOURCE-U2.js';
import { SOURCE as SOURCE_U3_RAW } from './_SOURCE-U3.js';
import { SOURCE as SOURCE_WE_RAW } from './_SOURCE-WE.js';
import { SOURCE as SOURCE_WI_RAW } from './_SOURCE-WI.js';
import { SOURCE as SOURCE_TS_RAW } from './_SOURCE-TS.js';
import { SOURCE as SOURCE_PP_RAW } from './_SOURCE-PP.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** 정본 → 합본용 평탄화 (verify.mjs 와 동일 규칙).
 *  게시글 문장 + 댓글 문장을 이어붙인 것이 그 챕터의 본문이다. */
const SOURCE_U1 = SOURCE_RAW.map(ch => ({
  ...ch,
  sentences: [...ch.sentences, ...ch.comments.flatMap(c => c.sentences)],
}));

/** U2 평탄화 — 구조가 다르다(게시글+댓글이 아니라 PART 본문 + 블로그 1개).
 *  verify.mjs 의 flattenBlog() 와 같은 규칙이어야 표지 문장 수가 어긋나지 않는다. */
const SOURCE_U2 = SOURCE_U2_RAW.map(ch => ({
  ...ch,
  sentences: [...ch.sentences, ...(ch.blog?.sentences ?? [])],
}));

/** U3 평탄화 — 댓글도 블로그도 없는 단순 산문이라 본문 문장이 곧 passage 다.
 *  verify.mjs 의 flattenPlain() 과 같은 규칙. */
const SOURCE_U3 = SOURCE_U3_RAW.map(ch => ({ ...ch, sentences: [...ch.sentences] }));
/** WE(기말 World Englishes) — U3 와 같은 단순 산문 */
const SOURCE_WE = SOURCE_WE_RAW.map(ch => ({ ...ch, sentences: [...ch.sentences] }));
const SOURCE_WI = SOURCE_WI_RAW.map(ch => ({ ...ch, sentences: [...ch.sentences] }));
const SOURCE_TS = SOURCE_TS_RAW.map(ch => ({ ...ch, sentences: [...ch.sentences] }));
const SOURCE_PP = SOURCE_PP_RAW.map(ch => ({ ...ch, sentences: [...ch.sentences] }));

const LESSONS = {
  U1: {
    source: SOURCE_U1,
    lessonNo: null,
    titleEn: 'Cross-Cultural Encounters',
    coverSub: '신목고 2-2 중간 · 세계문학<br>Unit 1 Cross-Cultural Encounters',
    docTitle: '신목고 2-2 중간 · 세계문학 Unit 1 본문분석 합본 — Terra Nova',
    out: '신목고2-2중간_세계문학_Unit1_본문분석_합본.pdf',
  },
  U2: {
    source: SOURCE_U2,
    lessonNo: null,
    titleEn: 'A French Student in Dublin',
    coverSub: '신목고 2-2 중간 · 세계문학<br>Unit 2 A French Student in Dublin',
    docTitle: '신목고 2-2 중간 · 세계문학 Unit 2 본문분석 합본 — Terra Nova',
    out: '신목고2-2중간_세계문학_Unit2_본문분석_합본.pdf',
  },
  U3: {
    source: SOURCE_U3,
    lessonNo: null,
    titleEn: 'Noodle Dishes from Around the World',
    coverSub: '신목고 2-2 중간 · 세계문학<br>Unit 3 Noodle Dishes from Around the World',
    docTitle: '신목고 2-2 중간 · 세계문학 Unit 3 본문분석 합본 — Terra Nova',
    out: '신목고2-2중간_세계문학_Unit3_본문분석_합본.pdf',
  },
  WE: {
    source: SOURCE_WE,
    lessonNo: null,
    titleEn: 'World Englishes',
    coverTitle: '기말고사 대비',
    coverSub: '신목고 2-2 기말 · 세계문화<br>World Englishes (Language: Insights into Diversity)',
    docTitle: '신목고 2-2 기말 · 세계문화 World Englishes 본문분석 합본 — Terra Nova',
    out: '신목고2-2기말_세계문화_WorldEnglishes_본문분석_합본.pdf',
  },
  /* WI — 같은 단원 다음 지문 "Culture in Idioms"(pp.104~108). 빌드는 dist/WI 에서 하고
     (dist/WE 에서 하면 1~7.html 과 번호가 섞여 WE 합본이 오염된다) 완성 PDF 만 dist/WE 로 낸다. */
  WI: {
    source: SOURCE_WI,
    lessonNo: null,
    titleEn: 'Culture in Idioms',
    coverTitle: '기말고사 대비',
    coverSub: '신목고 2-2 기말 · 세계문화<br>Culture in Idioms (Language: Insights into Diversity)',
    docTitle: '신목고 2-2 기말 · 세계문화 Culture in Idioms 본문분석 합본 — Terra Nova',
    out: '../WE/신목고2-2기말_세계문화_CultureInIdioms_본문분석_합본.pdf',
  },
  /* TS — Unit 4 Travel: In Search of the Unseen 「Beautiful Train Stations」(pp.128~135). 빌드·완성 PDF 모두 dist/TS */
  TS: {
    source: SOURCE_TS,
    lessonNo: null,
    titleEn: 'Beautiful Train Stations',
    coverTitle: '기말고사 대비',
    coverSub: '신목고 2-2 기말 · 세계문화<br>Beautiful Train Stations (Travel: In Search of the Unseen)',
    docTitle: '신목고 2-2 기말 · 세계문화 Beautiful Train Stations 본문분석 합본 — Terra Nova',
    out: '신목고2-2기말_세계문화_BeautifulTrainStations_본문분석_합본.pdf',
  },
  /* PP — Unit 4 Travel: In Search of the Unseen 「Passports Open Windows to Cultures」(pp.140~144). 빌드·완성 PDF 모두 dist/PP */
  PP: {
    source: SOURCE_PP,
    lessonNo: null,
    titleEn: 'Passports Open Windows to Cultures',
    coverTitle: '기말고사 대비',
    coverSub: '신목고 2-2 기말 · 세계문화<br>Passports Open Windows to Cultures (Travel: In Search of the Unseen)',
    docTitle: '신목고 2-2 기말 · 세계문화 Passports Open Windows to Cultures 본문분석 합본 — Terra Nova',
    out: '신목고2-2기말_세계문화_Passports_본문분석_합본.pdf',
  },
};

const lessonId = (process.argv[2] || 'U1').toUpperCase();
const LESSON = LESSONS[lessonId];
if (!LESSON) {
  console.error(`알 수 없는 유닛: ${lessonId} (${Object.keys(LESSONS).join(', ')})`);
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

  allPages += `\n<!-- ===== Chapter ${chNo} · ${ch?.subtitle ?? ''} ===== -->\n` + renumbered.join('\n');
  console.log(`   ✓ Ch${chNo} ${String(sections.length).padStart(2)}p  → 합본 ${toc[toc.length - 1].start}~${pageNo}p`);
}

// ── 2) 표지 + 목차 (번호 없음) ──────────────────────────────────
const tocRows = toc.map(t => `      <div class="toc-row">
        <span class="toc-no">${t.no}</span>
        <span class="toc-title">${esc(t.subtitle)}</span>
        <span class="toc-dots"></span>
        <span class="toc-page">${t.start}</span>
      </div>`).join('\n');

const cover = `<section class="page cover-page">
  <div class="cover-wrap">
    <div class="cover-brand">Terra Nova</div>
    <div class="cover-title">신목고 2학년 2학기<br>${LESSON.coverTitle ?? '중간고사 대비'}</div>
    <div class="cover-sub">${LESSON.coverSub ?? `YBM(박준언) 영어II · Lesson ${LESSON.lessonNo}<br>${esc(LESSON.titleEn)}`}</div>
    <div class="cover-meta">본문 분석 합본 · 전 ${pageNo}페이지 · 원문 ${SENTENCE_TOTAL}문장 전수 분석</div>
  </div>
</section>

<section class="page toc-page-sec">
  <div class="page-body">
    <div class="section-bar">CONTENTS · 목차<span class="bar-sub">${toc.length}개 챕터</span></div>
    <div class="toc-list">
${tocRows}
    </div>
  </div>
</section>`;

const extraCss = `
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

  .toc-page-sec .toc-list { margin-top: 14px; display: flex; flex-direction: column; gap: 10px; }
  .toc-row { display:flex; align-items:baseline; gap:10px; padding:10px 12px; border:1px solid var(--c-line); border-radius:6px; background:#fff; }
  .toc-no { font-family:'Inter'; font-size:13pt; font-weight:800; color:var(--c-mint-deep); min-width:24px; }
  .toc-title { font-family:'Inter'; font-size:11pt; font-weight:600; color:var(--c-text); }
  .toc-dots { flex:1; border-bottom:1px dotted var(--c-line); transform:translateY(-3px); }
  .toc-page { font-family:'Inter'; font-size:11pt; font-weight:700; color:var(--c-text-soft); }
`;

const combinedHtml = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>${LESSON.docTitle ?? `신목고 2-2 중간 · 세계문학 본문분석 합본 — Terra Nova`}</title>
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
console.log(`\n📄 combined.html — 표지1 + 목차1 + 본문 ${pageNo}p (총 ${pageNo + 2}p)`);

// ── 3) PDF 렌더 ────────────────────────────────────────────────
const puppeteer = (await import('puppeteer')).default;
const browser = await puppeteer.launch({ headless: 'new' });
const page = await browser.newPage();
await page.goto(pathToFileURL(combinedHtmlPath).href, { waitUntil: 'networkidle0' });
const outPath = path.join(DIST, outName);
await page.pdf({
  path: outPath, format: 'A4', printBackground: true,
  margin: { top: '0', bottom: '0', left: '0', right: '0' },
  preferCSSPageSize: true,
});
await browser.close();
console.log(`✅ 합본 PDF → ${path.relative(process.cwd(), outPath)}`);
