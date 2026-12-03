# 신서중 1학년 — 2022 개정 미래엔(문영인) 중1 본문암기 (Lesson 6·7)

> ⚠️ **개인 용도 1회성 산출물입니다. 테라노바 판매용이 아닙니다.**
> 판매·구독 파이프라인(Supabase Storage 업로드, dispatch-order-pdf, market)에 **절대 연결하지 마세요.**

요청(2026-11-17): 교과서 본문 PDF(`신서중1 6과.pdf` / `신서중1 7과.pdf`)로 **본문암기 PDF만** 제작.
본문분석·워크북·변형문제는 요청 범위가 아니다. 빌더는 `_oneoff-신서중2-미래엔/build-memorize.mjs` 복제(학년 표기만 1학년).

| 과 | 제목 | 문장 | 산출물 |
|----|------|------|--------|
| L6 | Who Do I Want to Be? | 50 (3챕터 14·25·11) | `dist/L6/신서중1_미래엔_Lesson6_본문암기.pdf` — 표지1 + 문제4(13·13·13·11) + 정답1 = **6p** |
| L7 | Amazing Facts About the World | 53 (4챕터 11·15·13·14) | `dist/L7/신서중1_미래엔_Lesson7_본문암기.pdf` — 표지1 + 문제4(14·14·14·11) + 정답1 = **6p** |

> **2026-11-17 L6 재제작** — 처음 받은 PDF 에는 3번째 구획(다음 날의 발표, 11문장)이 빠져 있었다. 다시 받은 PDF 로 Ch3 을 보충해 39 → **50문장**.
> 발표 인용은 문단 셋에 걸쳐 이어지므로 여는 따옴표는 41번, 닫는 따옴표는 50번에만 있다.

- **문장 나누기** — L6 은 대화가 많은 이야기라 따옴표 안도 문장 끝마다 나누고 화자 표시(`I cried.` 등)는 따옴표 끝 문장에 붙였다.
  L7 은 퀴즈 쇼 대본이라 화자 표시(`Host:` `Namjun:` …)를 말차례 **첫 문장 앞에만** 붙였다(신서중2 L8 과 같음).
- **인쇄본 표기 정리** — 닫는 따옴표가 여는 모양(“)으로 찍힌 곳은 ”로, 느낌표 뒤 조판 공백은 붙여, 말줄임표(…)는 `...` 로 썼다. 철자·단어는 그대로.
- **해석** — 교과서 PDF 에 우리말이 없어 새로 썼다(`_make-data.mjs`). Namjun 만 '남준', 나머지 인명은 영문, Host = 진행자. **data/ 를 직접 고치지 말 것.**
- **글리프** — L7 `Namjun & Sara` 의 `&` 가 빈칸으로 렌더돼 `styles/workbook.css` PretendardTN 범위에 `U+0026` 을 추가했다.
- 검수: `_memaudit.mjs`(교과서 원문 문단 → 문장 기준) L6 50/50 · L7 53/53, 문제면 한글 전부, 번호 연속·순서·잘림 0 · PNG 렌더 육안 확인.
  분리 규칙 함정: `“…?” I said to myself, …` 는 새 문장이고 `…!” I cried.` 는 앞 문장의 화자 표시다 — 화자 동사 뒤가 마침표일 때만 붙인다.

```bash
cd mock-exam-analysis/_oneoff-신서중1-미래엔
node _make-data.mjs                 # 정본 + 해석 → data/{L}/{N}.json
node build-memorize.mjs             # L6·L7 (한 과만: node build-memorize.mjs L7)
python _memaudit-extract.py && node _memaudit.mjs
```

## 추가지문 PR6·PR7 — 본문분석 + 본문암기 (2026-12-03)

학교 워크시트 사진 2장으로 제작. 도구는 `_oneoff-신서중2-미래엔` More Reading(MR7·MR8) 방식 복제:
`_author.mjs`(헬퍼) + `_author-PR6.mjs`·`_author-PR7.mjs` → `data/PR{6,7}/N.json`(분석지·암기장 공용), `verify.mjs`, `combine-more.mjs`, `styles/analysis.css`(PretendardTN 에 `&` 포함).
**data/PR6·PR7 을 직접 고치지 말 것.**

| 지문 | 제목 | 문장 | 본문분석 | 본문암기 |
|------|------|------|----------|----------|
| PR6 | Unit 6 Dear Future Me &lt;Plus Reading&gt; · What Do You Want to Be? | 28 — **2챕터**(1~12 도입+Jenny / 13~28 Mia+Leo+맺음말) | 표지1 + 본문전문2 + 본문14 = **17p** | 표지1 + 문제2(14·14) + 정답1 = **4p** |
| PR7 | (Lesson 7 연계 추가지문) Which Language Has the Most Words? | 14 — 1챕터 | 표지1 + 본문전문1 + 본문6 = **8p** | 표지1 + 문제1 + 정답1 = **3p** |

- 문장마다 분석 카드 1개(신서중2 MR8 교훈). 해석은 워크시트에 없어 새로 썼다. 학생 필기·이름·학번은 옮기지 않았다.
- PR6 화자 표시(Jenny:/Mia:/Leo:)는 답변 첫 문장 앞에만. PR7 각주 별표(*Germanic)는 빼고 어휘표에 뜻을 넣었다.
- 문제: PR6 Ch1 = 워크시트 1번(언급 안 된 직업, ③ firefighter). PR6 Ch2·PR7 은 새로 구성(PR7 은 워크시트 발문만 보이고 보기가 사진에서 잘림). hide_answer 라 보기는 인쇄 안 됨. 정답 3/4/2.
- PR7 이 Lesson 7 연계라는 건 사진에 단원 표기가 없어 추정 — 표지 "Lesson 7 추가지문".
- 검수: verify 오류 0·경고 0 · overflow 0 · PNG 렌더 육안 확인(글리프 깨짐 없음). 삽화 3장 반영(2026-12-03) — 원본 `dist/PR{6,7}/N.png`(3952px, gitignore)를 2000px 로 줄여 `assets/illust-N.png`. 합본 이미지 PR6 p.4·10 / PR7 p.3.

```bash
cd mock-exam-analysis
D=_oneoff-신서중1-미래엔; L=PR6   # 또는 PR7
(cd $D && node _author-$L.mjs && node verify.mjs $L)
node builder/build.mjs "$D/data/$L" "$D/dist/$L" --styles="$D/styles/analysis.css"
for f in $D/dist/$L/[0-9].html; do node builder/check-overflow.mjs $f; done
node builder/pdf.mjs "$D/dist/$L" && node $D/combine-more.mjs $L && node $D/build-memorize.mjs $L
```
