# 금옥중 2학년 — Lesson 8 추가지문 (Reading No6 · Autonomous Driving) 본문분석 + 본문암기

> ⚠️ **개인 용도 1회성 산출물입니다. 테라노바 판매용이 아닙니다.**
> 판매·구독 파이프라인(Supabase Storage 업로드, dispatch-order-pdf, market)에 **절대 연결하지 마세요.**

학교 워크시트 사진(2학년 Lesson 8 · Reading · No6, 2026-12-04)으로 만들었다.
구성·스크립트는 `_oneoff-신서중2-미래엔` 의 More Reading(MR7·MR8) 방식을 복제했다.

| 지문 | 제목 | 문장 | 본문분석 | 본문암기 |
|------|------|------|----------|----------|
| L8 | Autonomous Driving | 19 (카드 19 — 문장마다 1개) | 표지1 + 본문전문1(배율 1.18) + 본문8 = **10p** | 표지1 + 문제2(10+9) + 정답1 = **4p** |

- `_SOURCE-L8.js` — 워크시트에서 verbatim 전사한 원문 정본(임의 수정 금지).
  13번 `choose between protecting ... or saving ...` 은 원문 그대로 두고 카드에서 between A and B 를 설명.
- `_author-L8.mjs` → `data/L8/1.json` (헬퍼 `_author.mjs`). **data 를 직접 고치지 말 것.**
- 선생님 필기(관계부사 where, This is called = We call this ~, become + 형용사, 현재완료,
  가주어·진주어, 지각동사 see + O + 동사원형 병렬, because of)를 카드 포인트에 반영.
- 해석은 워크시트에 없어 새로 썼다. 제목 문제 정답 ④(hide_answer 라 인쇄되지 않음).
- 검수: verify 오류 0·경고 0 · overflow 0 · PASSAGE 1장(중복 제거 후 "이어서" 장 없음) · PNG 렌더 육안 확인.
- **삽화 반영(2026-12-04)** — 원본 `dist/L8/1.png`(3952×1232, 저장소 미포함)를 2000px 로 줄여 `assets/illust-1.png`. 합본 INTRO 3쪽, 자리표시 0, overflow 0.

삽화 프롬프트(16:5, v8.1):

`Photorealistic urban photograph, wide banner composition. A clean modern city street crossing: a sleek white self-driving car with a small sensor dome on its roof waiting at a zebra crosswalk in front of a traffic light glowing green, empty driver seat visible through the side window, a few other cars driving in the distance, tidy sidewalks with young street trees, glass office buildings in the background. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, soft white, steel gray and fresh green. --no people, person, face, hands, driver, text, letters, words, numbers, license plate, signage, logo, watermark, golden hour, sunset, dramatic lighting, neon, night, heavy shadows, dark moody grading, crash, accident, police, rain, snow --ar 16:5 --v 8.1 --style raw`

```bash
cd mock-exam-analysis
D=_oneoff-금옥중2-추가지문; L=L8
(cd $D && node _author-$L.mjs && node verify.mjs $L)
node builder/build.mjs "$D/data/$L" "$D/dist/$L" --styles="$D/styles/analysis.css"
node builder/check-overflow.mjs "$D/dist/$L/1.html"
node builder/pdf.mjs "$D/dist/$L" && node $D/combine-more.mjs $L && node $D/build-memorize.mjs $L
```

> ⚠️ `builder/pdf.mjs` 는 dist 안의 모든 html 을 렌더하므로 반드시 그 **다음에** combine-more → build-memorize 순으로 실행.
