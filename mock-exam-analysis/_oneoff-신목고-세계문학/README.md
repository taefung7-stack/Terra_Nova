# 신목고 2학년 2학기 중간고사 — 세계문학 (본문분석 · 워크북 · 변형문제)

> 유닛: **U1**(완료) · **U2**(완료 — 삽화 4장 반영까지 끝, 아래 「Unit 2」 절 참조)
> · **U3**(완료 — 삽화 미반영, 아래 「Unit 3」 절 참조 — Ch1~6)
> · **U3 Ch7**(본문분석·변형문제만 완료, 워크북 없음 — 아래 「Ch7」 절 참조)
> · **WE — 기말고사 세계문화 World Englishes**(3종 + 삽화 7장 완료, 맨 아래 「기말 WE」 절 참조 — Ch1~7)
> · **WI — 기말 세계문화 Culture in Idioms**(본문분석만, 2026-11-26 — 맨 아래 「기말 WI」 절 참조 — Ch1~6, 완성 PDF 는 `dist/WE/`)

> ⚠️ **개인 용도 1회성 산출물입니다. 테라노바 판매용이 아닙니다.**
> 판매·구독 파이프라인(Supabase Storage 업로드, dispatch-order-pdf, 합본, market)에
> **절대 연결하지 마세요.** `package.json` 에도 스크립트를 등록하지 않았습니다
> (정식 회차 목록 오염 방지 — `_oneoff-신서고-YBM-L1` 과 동일 정책).

## 무엇인가

**세계문학 Unit 1 — Cross-Cultural Encounters**(교과서 pp.34~38)를 테라노바
**모의고사 분석지 v1.0** 디자인 그대로 제작한 3종 세트입니다.

교과서 원문은 "Korean Culture from Different Angles"라는 소셜미디어 게시글 모음으로,
**게시글 1편 + 댓글 2개**가 한 챕터를 이룹니다.
(Ch4 는 댓글 쪽 분량이 더 많다 — 게시글 4문장 + Luvpanda 3 + Samba 3.)

| Ch | 게시글 제목 | 작성자 | 교과서 p | 본문 | 댓글 | 계 |
|----|-------------|--------|----------|------|------|-----|
| 1 | Korean Honorifics: When Being Polite Gets Tricky | Talia | p.34~35 | 15 | 4 | 19 |
| 2 | Subway in Seoul: It Is the Best | Brian | p.36 | 8 | 7 | 15 |
| 3 | The "Ppalli-Ppalli" Culture | Aussie | p.37 | 7 | 5 | 12 |
| 4 | Cultural Taboos to Avoid in Korea | turkish_delight | p.38 | 4 | 6 | 10 |
| | **합계** | | | **34** | **22** | **56** |

> **지문 추가 예정** — 시험 범위가 늘면 `_SOURCE-U1.js` 에 챕터를 추가하고 같은 절차로
> 3종을 만들면 됩니다. `verify-workbook.mjs` 는 챕터 수를 디스크에서 탐지하므로
> 스크립트 수정이 필요 없습니다.

## 폴더 구조

```
_SOURCE-U1.js               ← 원문 정본(ground truth). 임의 수정 금지
_AUTHORING-SPEC.md          ← 저작 스펙(스키마·함정). 새 챕터 추가 시 참조
data/U1/N.json              → dist/U1/N.{html,pdf}          분석지
data/U1/N-workbook.json     → dist/U1/workbook-N.{html,pdf} 워크북
data/U1/N-variant.json      → dist/U1/variant-book.{html,pdf} 변형문제
styles/{analysis,workbook,variant}.css
```

### ⚠️ 이 교과서만의 구조 — 댓글도 본문이다

원문 정본은 게시글(`sentences`)과 댓글(`comments[].sentences`)을 나눠 보관하지만,
**분석지 JSON 의 `passage` 는 둘을 순서대로 이어붙인 하나의 배열**입니다.
`verify.mjs` 의 `flatten()` 이 같은 규칙으로 펼쳐 대조하므로, 댓글을 빠뜨리면 차단됩니다.
(댓글에 시험 포인트가 몰려 있어 — 독일어 opa/oma, 파리 메트로 우선순위, Tagalog dali-dali,
브라질 OK 제스처 — 본문에서 제외하면 안 됩니다.)

## 빌드 방법

```bash
cd mock-exam-analysis
U=U1

# ── 분석지 ─────────────────────────────────────────────
# 0) 무결성 검증 — 반드시 먼저 (실패 시 빌드 금지)
node "_oneoff-신목고-세계문학/verify.mjs"
node "_oneoff-신목고-세계문학/verify-tags.mjs"   # HTML 태그 균형(verify.mjs 사각지대)

# 1) HTML 빌드 (★ data 가 U1/ 로 한 단계 깊어 --styles 필수)
node builder/build.mjs "_oneoff-신목고-세계문학/data/$U" "_oneoff-신목고-세계문학/dist/$U" \
  --styles="_oneoff-신목고-세계문학/styles/analysis.css"

# 2) PDF 렌더
node builder/pdf.mjs "_oneoff-신목고-세계문학/dist/$U"

# 3) 넘침 검사 — overflow 0 이 절대 조건
for n in 1 2 3 4; do
  node builder/check-overflow.mjs "_oneoff-신목고-세계문학/dist/$U/$n.html"
done

# 4) 합본
node "_oneoff-신목고-세계문학/combine.mjs" $U

# ── 워크북 ─────────────────────────────────────────────
node "_oneoff-신목고-세계문학/verify-workbook.mjs"
node builder/build-workbook.mjs "_oneoff-신목고-세계문학/data/$U" "_oneoff-신목고-세계문학/dist/$U" \
  --styles="_oneoff-신목고-세계문학/styles/workbook.css"
for n in 1 2 3 4; do
  node builder/check-overflow.mjs "_oneoff-신목고-세계문학/dist/$U/workbook-$n.html"
done
node builder/pdf-image.mjs "_oneoff-신목고-세계문학/dist/$U" --match='^workbook-\d+\.html$'
node "_oneoff-신목고-세계문학/combine-workbook.mjs" $U

# ── 변형문제 ───────────────────────────────────────────
node "_oneoff-신목고-세계문학/verify-variant.mjs"
node builder/build-variant.mjs "_oneoff-신목고-세계문학/data/$U" "_oneoff-신목고-세계문학/dist/$U" \
  --styles="_oneoff-신목고-세계문학/styles/variant.css" --shared-writing-passage
node "_oneoff-신목고-세계문학/_measure-clip.mjs"  "_oneoff-신목고-세계문학/dist/$U/variant-book.html"
node "_oneoff-신목고-세계문학/_measure-pages.mjs" "_oneoff-신목고-세계문학/dist/$U/variant-book.html"
node "_oneoff-신목고-세계문학/render-variant-pdf.mjs" "_oneoff-신목고-세계문학/dist/$U/variant-book.html"
node "_oneoff-신목고-세계문학/combine-variant.mjs" $U
```

## 검증이 잡는 조용한 실패 (반드시 돌릴 것)

빌더는 **에러 없이 조용히 내용을 지우는** 실패 모드가 셋 있습니다.
`_oneoff-신서고-YBM-L1/README.md` 에 사고 기록이 상세히 있고, 요약하면:

1. **변형문제 — 밑줄·빈칸 증발**
   `underlines[].text` / `blank_target` 이 그 유형의 `passage` 에 문자 그대로 없으면
   밑줄·빈칸이 사라진 채 빌드된다(문제가 성립하지 않음). → `verify-variant.mjs`
2. **워크북 — 고유명사 오탐으로 문항 삭제**
   `buildProperNounSet` 이 문두 대문자 단어(`Although` `Only` `Never` 등)를 고유명사로
   오판해, 그 단어가 정답인 양자택일 문항을 조용히 삭제한다(정답지 문항 수만 줄어듦).
   → **문두 단어를 정답 슬롯으로 쓰지 말 것.** 저작 문항 수 = 렌더 문항 수 대조 필수.
3. **HTML 태그 불균형 — 렌더만 깨짐**
   `verify.mjs` 는 `en_html` 의 태그를 *벗겨서* 원문과 대조하므로
   `<span style="font-family:Inter">…</strong>` 처럼 **여는 태그와 닫는 태그가 다른**
   실수를 통과시킨다. 데이터는 정상인데 렌더만 깨진다.
   → **`verify-tags.mjs`** 로 별도 검사(2026-09-01 검수에서 실제 5건 발견).
4. **PDF 에서만 잘림**
   `check-overflow.mjs` 는 `.page-body` 만 보므로 자식이 `overflow:hidden` 으로 이미
   잘린 경우를 못 잡는다. → `_measure-clip.mjs` / `_measure-pages.mjs` 를 함께 돌릴 것.

## 삽화

프롬프트 원본은 **`data/U1/{N}.json` 의 `illustration.prompt`**(single source of truth)이고,
복붙용 문서 **`_ILLUSTRATION_PROMPTS-U1.md`** 는 아래 스크립트로 생성되는 파생물이다.

```bash
node "_oneoff-신목고-세계문학/collect-prompts.mjs"
```

이 스크립트는 문서를 만들면서 **하우스 룰을 검증**한다(위반 시 exit 1):
`--ar 16:5 --v 8.1` 고정 / 지시부 금지어 0 / 얼굴 차단 문구 / 소재 배제절 존재.

### ⚠️ 2026-09-02 전면 재작성 — 인라인 `NO` 를 버렸다

초판 프롬프트는 문장 속 **인라인 `NO xxx` 를 16개**씩 달고 1000자에 육박했고,
**기괴한 이미지가 반복 생성**됐다. 원인은 둘이다.

1. **미드저니는 문장 속 `NO xxx` 를 부정으로 신뢰성 있게 처리하지 못한다.**
   오히려 그 명사를 *요청*으로 읽어 끌어온다 — `NO chopsticks` 가 젓가락을 부른다.
   배제 대상이 그 장면에 자연스럽게 어울리는 물건일 때(한식 상 + 젓가락) 특히 심하다.
   → 진짜 네거티브 파라미터 **`--no a, b, c`** 로 옮겼다.
2. **지시부가 길수록 주제가 희석된다.** 인물·소품·감정·배경을 욱여넣으면 어느 것도
   선명하지 않다. → **주어 하나, 장면 하나**로 줄였다(지시부 800자 상한, 검증기 강제).

### 규칙

- 규격: `--ar 16:5 --v 8.1 --style raw` 고정, **실사 포토리얼**.
- 밝기는 형용사가 아니라 조명 조건(`bright overcast sky`, `high-key exposure`)으로 지정한다.
  `sunlit` `golden hour` 를 **지시부**에 쓰면 황금빛 저녁+강한 대비로 해석돼
  **오히려 어두워진다** — 단 **`--no` 뒤에는 반드시 넣어** 밀어낸다.
  → 검증기는 `--no` 뒷부분을 **먼저 걷어낸 뒤** 금지어를 본다(단순 grep 은 오탐).
- **사람을 넣지 않는다.** 손·뒷모습도 쓰지 않는다 — 손가락이 뭉개져 기괴해지는 주범이었다.
  `--no face, portrait, distorted hands, extra fingers`. 사물·공간만으로 장면을 세운다.
- **글자를 넣지 않는다.** `--no text, letters, words, signage, logo` — 미드저니가 만드는
  가짜 한글/영문이 교재에 그대로 인쇄되면 치명적이다.
- 삽화 슬롯은 **16:5 레터박스 + `object-fit: cover`(중앙 크롭)** 이다.
  주제를 화면 중앙에 두고 위아래가 잘려도 살아남는 구도로 잡는다.
- 4개 챕터 소재: 노트·연필 / 지하철 배려석 / 한식 한 상 / 현관 신발.
  소재 자체가 겹치지 않으므로 **서로를 배제하는 절은 넣지 않는다**(넣으면 1번 함정 재발).

### 이미지 반영 방법 (2026-09-02 반영 완료)

미드저니 원본(3952×1232 PNG, 장당 6~7MB)은 **인쇄에 필요한 해상도의 약 2배**다
(180mm 폭 기준 558dpi). 그대로 쓰면 합본이 16MB 가 된다. 다음 순서로 줄인다.

```bash
# 1) 원본을 dist/U1/ 에 01~04.png 로 두고 → 300dpi JPEG 로 변환
python -c "
from PIL import Image
for n in [1,2,3,4]:
    im=Image.open(f'dist/U1/0{n}.png').convert('RGB')
    w=2200; h=round(im.height*w/im.width)          # 180mm@300dpi=2126px, 여유 2200
    im.resize((w,h), Image.LANCZOS).save(
        f'dist/U1/assets/illust-{n}.jpg','JPEG',quality=88,optimize=True,progressive=True)
"
# 2) JSON 의 illustration.file 을 .jpg 로 맞춘 뒤 재빌드·합본
```

> 원본 PNG 는 `.gitignore` 로 추적하지 않는다(장당 6~7MB). 빌드가 쓰는 것은
> `assets/illust-*.jpg` 뿐이다.

### 합본 PDF 압축 (필수)

렌더러가 JPEG 를 **재인코딩해 부풀린다** — 1.1MB 원본이 PDF 안에서 11.9MB 가 됐다.
ghostscript 로 다시 줄인다(**본문 텍스트 보존 확인 완료**, 15.9MB → 2.5MB).

```bash
MSYS_NO_PATHCONV=1 gs -q -dNOPAUSE -dBATCH -dSAFER -sDEVICE=pdfwrite   -dColorConversionStrategy=/LeaveColorUnchanged   -dAutoFilterColorImages=false -dEncodeColorImages=true   -dColorImageFilter=/DCTEncode -dColorImageResolution=300   -dDownsampleColorImages=true -dCompatibilityLevel=1.5   -sOutputFile=<출력>.pdf "<합본>.pdf"
```

⚠️ `-dPDFSETTINGS=/ebook` `/printer` 같은 **프리셋은 쓰지 말 것** — 본문 텍스트를 뭉갠다
(`project_terra_nova_elementary_pdf_compress`). 위 옵션 조합만 검증됐다.
⚠️ Git Bash 에서는 `MSYS_NO_PATHCONV=1` 이 없으면 `/LeaveColorUnchanged` 가
경로로 변환돼 실패한다.

### (참고) 최초 반영 절차

생성한 이미지를 `dist/U1/assets/illust-{1..4}.jpg` 로 저장한 뒤 PDF 를 다시 렌더하면
placeholder 자리에 자동으로 들어간다.

```bash
node builder/pdf.mjs "_oneoff-신목고-세계문학/dist/U1"
node "_oneoff-신목고-세계문학/combine.mjs" U1
```

⚠️ 반영 후 **삽화 누락 회귀 검사**를 반드시 할 것 — 빌더가 이미지 디코드 전에 캡처해
placeholder 로 굳는 사고가 있었다(`project_terra_nova_fullbook_illustration_race`).

**⚠️ `gs txtwrite | grep "삽화 영역"` 은 이 교재에서 쓸 수 없다** — placeholder 한글이
자간 분해되어 추출돼 항상 0건으로 나온다(= 거짓 안심). 대신 **임베드된 이미지 개수**를 센다.

```bash
# 합본 PDF 안의 이미지 XObject 개수 — 삽화 반영 후 4개여야 한다(반영 전 0개)
python -c "import re,sys; d=open(sys.argv[1],'rb').read();   print(len(re.findall(rb'/Subtype\s*/Image', d)))"   "dist/U1/신목고2-2중간_세계문학_Unit1_본문분석_합본.pdf"

# HTML 쪽에서도 placeholder 문구가 사라졌는지 확인 (4개 챕터 전부 0이어야 한다)
grep -c "삽화 영역" dist/U1/[1-4].html
```

## 2026-09-01 원본 대조 전수 검수

원본 캡처와 3종을 전면 대조해 다음을 바로잡았다. **본문 56문장 자체는 오탈자 0** 이었고,
결함은 전부 귀속·해설·정답배치 쪽이었다.

| # | 등급 | 내용 |
|---|------|------|
| 1 | 치명 | 변형 서술형 조건 "총 14단어"인데 정답이 16단어 — 채점 불가 문항이었다(Ch4) |
| 2 | 치명 | **정답 ① 쏠림** — 44문항 중 24개(55%)가 ①, ⑤는 0개. 주제·요지·제목을 전부 ①로 찍으면 만점이었다 → `_rebalance-variant.mjs` 로 재배치(① 6 / ② 6 / ③ 11 / ④ 15 / ⑤ 6) |
| 3 | 중요 | HTML 태그 불균형 5건(`<span …>` 를 `</strong>` 로 닫음) — 렌더 깨짐 |
| 4 | 중요 | Ch4 본문/댓글 귀속 2단 오류: 엘리베이터 3문장은 Luvpanda, 브라질 3문장은 Samba 몫인데 각각 한 칸씩 밀려 있었다(4+3+3 으로 정정) |
| 5 | 중요 | 어법 해설 오류 — "형용사 병렬"(lightning speed 는 명사구), "명사 없이 홀로 쓰였으므로 anything"(any 도 단독 대명사 가능) |
| 6 | 경미 | 없는 양보("~는데도") 번역 1건, 정답 재배치 후 원 번호 조사 13건(②이→②가), 빈칸 밑줄 길이 불일치, `dining` 품사 표기 |

> **정답 재배치는 보기 "내용"을 바꾸지 않는다** — 순서만 바꾸고 `explanation_ko` /
> `distractor_ko` 안의 ①~⑤ 표기를 함께 remap 한다. `grammar`·`vocab`·`irrelevant`·
> `insert` 4개 유형은 정답이 밑줄·문장 위치에 묶여 있어 **재배치 대상에서 제외**한다
> (순서를 바꾸면 정답과 위치가 어긋난다).

### 원본에 있으나 그대로 둔 것 (오류 아님)

- `order a food`, `이해가 안 되요` — 교과서 원문의 비원어민 영어·의도된 학습자 오류.
  본문 인용이므로 **고치지 않는다**(Ch1 은 이 오류를 지적하는 것이 지문의 요지다).
- `A as well as B` → "B뿐만 아니라 A도" 어순 뒤집기 — 카드가 이 뒤집힘 자체를
  시험 포인트로 가르치므로 매끄러운 어순으로 바꾸지 않는다.

---

# Unit 2 — A French Student in Dublin (교과서 pp.24~29)

**상태: 전체 완료 (2026-09-08).** 정본 전사 → 분석지 → 워크북 → 변형문제 →
**삽화 4장 반영**까지 끝났고 검증기 5종이 전부 오류 0 · 경고 0 이다.

삽화는 `dist/U2/assets/illust-{1..4}.jpg`(2200×686, 300dpi)로 반영돼 있고
본문분석 합본 p.3 / p.11 / p.18 / p.24 에 들어간다. 원본 PNG(3952×1232)는
`dist/U2/.gitignore` 의 `0*.png` 규칙으로 추적하지 않는다(장당 5~7MB).

> ### ⚠️ 분석지를 다시 렌더할 때 — 워크북이 깨진다
>
> `builder/pdf.mjs` 는 **`--match` 인자를 무시하고** dist 안의 모든 HTML 을
> 다시 렌더한다. 이때 워크북까지 **벡터 PDF 로 덮여** 글리프 안전성이 사라진다
> (2026-09-08 검수·삽화 반영에서 두 번 발생).
>
> → 분석지 재렌더 후에는 **반드시** 아래를 실행해 워크북을 되돌린다.
>
> ```bash
> node builder/pdf-image.mjs "_oneoff-신목고-세계문학/dist/U2" --match='^workbook-\d+\.html$'
> node "_oneoff-신목고-세계문학/combine-workbook.mjs" U2
> ```
>
> 확인법: 워크북 합본이 **46페이지 전부 이미지**여야 한다(`pypdf` 로 page.images 계수).
> 이미지 0 이면 벡터로 덮인 것이다.

| 산출물 | 페이지 | 파일 |
|--------|--------|------|
| 본문분석 합본 | 28p | `신목고2-2중간_세계문학_Unit2_본문분석_합본.pdf` |
| 워크북 합본 | 46p | `신목고2-2중간_세계문학_Unit2_워크북_합본.pdf` |
| 변형문제 합본 | 38p | `신목고2-2중간_세계문학_Unit2_변형문제_합본.pdf` |

원문 정본은 **83문장**(PART 본문 59 + Delphine's Blog 24).

| Ch | PART 본문 | Blog | 계 | 분석카드 | 대표문제 |
|----|-----------|------|----|----------|----------|
| 1 | 16 | 9 | 25 | 12 | 심경 |
| 2 | 16 | 7 | 23 | 9 | 심경 변화 |
| 3 | 21 | 3 | 24 | 9 | 내용 일치 |
| 4 | 6 | 5 | 11 | 6 | 요지 |

### 저작 중 실제로 터진 함정 (다음 유닛에서도 그대로 재현된다)

1. **블로그 누락** — Ch3 에서 `Delphine's Blog 3`(3문장)을 통째로 빠뜨렸다.
   `verify.mjs` 가 "원문 24 vs passage 21" 로 차단해서 잡혔다. README 가 경고한
   그대로이니 **블로그도 passage 에 이어붙일 것.**
2. **태그 경계로 쪼갠 축약형** — `<span>I</span> <span>'m glad</span>` 처럼 나누면
   공백이 삽입돼 본문 대조가 깨진다. 축약형은 한 태그 안에 둘 것.
3. **워크북 고유명사 오탐** — `is`(아일랜드어 "Is mise Delphine" 때문에 대문자로만
   등장), `Cathedral`, `Literature` 가 정답 슬롯에 들어가 **문항이 조용히 삭제**될
   뻔했다. 저작 전에 `buildProperNounSet` 을 그대로 돌려 금지 토큰을 뽑아 둘 것.
4. **곡선따옴표 누락** — 대화문이 많은 Ch3 에서 워크북 `en_template` 이 닫는 `”` 를
   빠뜨려 복원문이 본문과 불일치했다.
5. **verify-source.mjs 오탐 2종** — 문장 끝 검사가 곡선따옴표(`”`)·이모티콘(`:)`)을
   문장부호로 인정하지 않고, 문장 맨 끝의 `p.m.` 까지 오분할로 의심했다.
   진짜 잘림은 계속 잡히는지 케이스로 확인한 뒤 검사식을 고쳤다(U1 회귀 없음).

## U1 과 구조가 다르다 — 반드시 읽을 것

U1 은 **게시글 + 댓글 2개**가 한 챕터였지만, U2 는 **PART 본문 + Delphine's Blog 1개**가
한 챕터다. Delphine 한 사람의 시점으로 이어지는 **서사문**이라는 점도 다르다.

| Ch | PART | 소제목 | 교과서 p |
|----|------|--------|----------|
| 1 | PART 1 | Delphine arrives at the O'Briens | p.24~25 |
| 2 | PART 2 | Delphine's first day at school | p.26 |
| 3 | PART 3 | After school | p.27 |
| 4 | PART 4 | St. Patrick's Day | p.28~29 |

- 정본 필드가 `comments[]` 가 아니라 **`blog.sentences`** 다.
- `verify.mjs` 는 U2 에 **`flattenBlog()`** 를 쓴다(U1 은 `flatten()`).
- `passage` 는 U1 과 마찬가지로 **본문 + 블로그를 이어붙인 하나의 배열**이다.
  블로그를 빠뜨리면 검증이 차단한다.
- p.24 상단 도입 문단은 **Ch1 맨 앞**에 넣는다.
  ※ 이 문서 초안은 4문장이라고 적었으나 **실제 원문은 5문장**이다
  (Meeting people… / We can discover… / We can also build… /
  In March, Delphine Froissart… / She wanted to practise…).

저작 규칙·함정은 **`_AUTHORING-SPEC-U2.md`** 에 있다(서사문이라 대표 문제 유형이
U1 과 다르고, 인물명 때문에 워크북 고유명사 오탐이 U1 보다 잘 터진다).

## 원문 전사 — 완료 (2026-09-08)

`_SOURCE-U2.js` 의 각 챕터 `sentences` / `blog.sentences` 는 **전사 완료**다
(83문장, 챕터별 수치는 파일 하단 체크리스트 참조).
**정본을 고칠 일이 생기면** 반드시 교과서 실물로 재확인한 뒤 아래 검증기를 돌린다.

```bash
node "_oneoff-신목고-세계문학/verify-source.mjs" U2
```

이 검증기(`verify-source.mjs`, U2 와 함께 신설)는 **정본 자체가 비어 있는 상태를
잡는다.** `verify.mjs` 는 정본과 JSON 을 대조하므로 **둘 다 비어 있으면 통과하는
착시**가 생기는데, 그 구멍을 막는 검사다. 검사 항목:

- 챕터별 본문/블로그 빈 슬롯 (→ 오류, 차단)
- 문장 끝 구두점 누락 (전사 중 잘림 의심)
- 약어(`p.m.` `St.` `Ms.`) 뒤에서 끊긴 문장 오분할
- 중복 문장(복붙 사고) · 이중 공백

> ⚠️ 스캔본은 **지도서**라 영어 본문 위에 한글 주석이 겹쳐 인쇄돼 있다.
> 아일랜드어 인사말, PART 2 대화문 구두점, PART 3 프랑스어 음식명 표기가 특히
> 오독하기 쉬우니 **교과서 실물로 확인**할 것
> (`feedback_textbook_transcription_traps` — 문장 조용한 누락은 정본만 보면 못 잡는다).

전사가 끝나면 `verify-source.mjs` 가 출력하는 문장 수 표를 `_SOURCE-U2.js` 하단
체크리스트에 옮겨 적어 둔다(다음 사람이 대조할 기준).

## 빌드

U1 절차와 동일하며 `$U` 만 바꾼다. **`U=U2`** 로 두고 위 「빌드 방법」의 명령을
그대로 실행하면 된다. 순서만 요약하면:

```bash
cd mock-exam-analysis
U=U2

node "_oneoff-신목고-세계문학/verify-source.mjs" U2   # ★ 정본 채움 (0순위)
node "_oneoff-신목고-세계문학/verify.mjs" U2          # 정본 ↔ JSON 대조
node "_oneoff-신목고-세계문학/verify-tags.mjs"        # 태그 균형(유닛 자동 탐지, 인자 없음)
# 이후 분석지 → 워크북 → 변형문제 순서는 U1 과 동일
```

`check-overflow.mjs` · `_measure-clip.mjs` · `_measure-pages.mjs` · 합본 압축 ·
삽화 반영 후 이미지 XObject 개수 확인까지 **U1 의 주의사항이 전부 그대로 적용된다.**

## 삽화 소재 (4장, 서로 겹치지 않게)

| Ch | 소재 |
|----|------|
| 1 | 비 내린 더블린 주택가의 젖은 벽돌 계단과 현관 |
| 2 | 교복 넥타이와 학교 책상 위 필기구 |
| 3 | 감자 그라탱이 담긴 오븐 접시와 식탁 |
| 4 | 초록 클로버 장식과 거리의 초록 깃발 |

규격·금지어는 U1 「삽화」 절과 동일(`--ar 16:5 --v 8.1 --style raw`, 실사 포토리얼,
사람·글자 배제, 밝기는 조명 조건으로, **인라인 `NO` 금지 → `--no` 파라미터**).
소재가 서로 겹치지 않으므로 **서로를 배제하는 절은 넣지 않는다**(U1 1번 함정 재발 방지).

---

# Unit 3 — Noodle Dishes from Around the World (교과서 pp.58~63)

**상태: 3종 완료 (2026-09-13).** 정본 전사 → 분석지 → 워크북 → 변형문제까지
끝났고 검증기 5종이 전부 오류 0 · 경고 0 이다. **삽화는 아직 반영 전**이라
`illustration.file` 자리가 placeholder 로 남아 있다(프롬프트는 생성 완료).

| 산출물 | 페이지 | 파일 |
|--------|--------|------|
| 본문분석 합본 | 37p | `신목고2-2중간_세계문학_Unit3_본문분석_합본.pdf` |
| 워크북 합본 | 62p | `신목고2-2중간_세계문학_Unit3_워크북_합본.pdf` |
| 변형문제 합본 | 58p | `신목고2-2중간_세계문학_Unit3_변형문제_합본.pdf` |

원문 정본은 **36문장**이고 단원은 Flavors of the World 다.

| Ch | 소재 | 나라 | 교과서 p | 문장 | 분석카드 | 대표문제 |
|----|------|------|----------|------|----------|----------|
| 1 | INTRO | — | p.58 | 5 | 5 | 주제 |
| 2 | Pasta | Italy | p.59 | 7 | 7 | 내용 일치 |
| 3 | Pho | Vietnam | p.60 | 7 | 6 | 빈칸 추론 |
| 4 | Rechta | Algeria | p.61 | 7 | 7 | 내용 일치 |
| 5 | Sopa Criolla | Peru | p.62 | 7 | 7 | 내용 일치 |
| 6 | CLOSING | — | p.63 | 3 | 3 | 요지 |

## U1·U2 와 구조가 다르다 — 반드시 읽을 것

U1 은 게시글+댓글, U2 는 PART 본문+블로그였지만 **U3 는 댓글도 블로그도 없는
단순 산문**이다. 그래서 `passage` = 그 챕터의 `sentences` 그대로다.

- `verify-source.mjs` 의 shape: **`plain`**
- `verify.mjs` / `combine.mjs` 의 평탄화: **`flattenPlain()`**
- **챕터가 4개가 아니라 6개다.** 빌더·검증기는 디스크에서 챕터를 탐지하므로
  스크립트 수정이 필요 없지만, README 의 `for n in 1 2 3 4` 루프는
  **`1 2 3 4 5 6`** 으로 바꿔야 한다.

## 저작 중 실제로 터진 함정

1. **`_rebalance-variant.mjs` 가 U1 4지문 전용으로 하드코딩돼 있었다.**
   `for (let i=1; i<=4; i++) files.push({ set: 'U1', i })` — 인자 없이 U3 에
   돌리면 **U1 변형문제를 덮어쓴다.** 대상 유닛·챕터 수를 인자로 받게 고쳤다.
   ```bash
   node _oneoff-신목고-세계문학/_rebalance-variant.mjs U3 6
   ```
   TARGET 표도 4열 → 6열로 늘렸다(앞 4열 값 보존 — U1 회귀 없음).

2. **분석지 대표문제 정답이 ② 로 쏠렸다** — {②:4, ③:2} 라 ②만 찍어도 6문제 중
   4개를 맞았다. 변형문제 ① 쏠림과 같은 결함이 ②에서 재발한 것이다.
   보기 순서만 순열 재배치해 {①:2, ②:1, ③:1, ④:1, ⑤:1} 로 폈다.
   분석지 JSON 은 변형문제와 달리 comment 에 ①~⑤ 표기가 없어 번호 재매핑이
   필요 없는 **순수 순열**이다(0건 확인).

3. **중단된 세션이 JSON 을 반쯤 쓰고 끊겼다.** `1-workbook.json` 이 문자열
   리터럴 한복판에서 잘려 **문법상 깨진 JSON**(raw newline)이 됐고, 이 파일
   하나가 `verify-tags.mjs` 와 **워크북 빌드 전체를 죽였다.** 부분 수정이
   불가능해 통째로 재작성했다. 저작 에이전트에게 **파일은 한 번에 원자적으로
   쓰라**고 지시할 것.

4. **워크북 고유명사 오탐 — 금지어는 챕터마다 다르다.**
   `buildProperNounSet` 은 *그 지문 안에서* 소문자로 한 번도 안 나오는 대문자
   토큰을 전부 고유명사로 본다. 그래서 Ch2 는 이탈리아 속담 "*A tavola*" 때문에
   **관사 `A` 까지 금지어**가 되고, Ch5 는 문두 `As` 뿐이라 **전치사 `as` 를
   정답 슬롯으로 못 쓴다.** 또 `isEasyWord` 가 **4글자 이하 fill 정답을 조용히
   삭제**한다(`thin` `look` `try` `yet` 사용 불가).
   → 저작 문항수 = 렌더 문항수 대조 필수(전 챕터 9/9/9/9/9/9/8 확인).

5. **`builder/pdf.mjs` 는 `--match` 를 무시하고 dist 안 모든 HTML 을 렌더한다.**
   분석지 PDF 를 만들면 **워크북까지 벡터로 덮여** 글리프 안전성이 사라진다.
   U2 에서 두 번 터진 그대로 U3 에서도 재현됐다.
   → 분석지 렌더 뒤에는 **반드시** 아래로 워크북을 되돌린다.
   ```bash
   node builder/pdf-image.mjs "_oneoff-신목고-세계문학/dist/U3" --match='^workbook-\d+\.html$'
   node "_oneoff-신목고-세계문학/combine-workbook.mjs" U3
   ```
   확인법: 워크북 합본 62p 가 **전부 이미지**여야 한다(`pypdf` 로 page.images 계수).

## 빌드

U1·U2 절차와 동일하되 `$U=U3`, 챕터 루프는 **1..6**.

```bash
cd mock-exam-analysis
U=U3

node "_oneoff-신목고-세계문학/verify-source.mjs" U3
node "_oneoff-신목고-세계문학/verify.mjs" U3
node "_oneoff-신목고-세계문학/verify-tags.mjs"

# 분석지
node builder/build.mjs "_oneoff-신목고-세계문학/data/$U" "_oneoff-신목고-세계문학/dist/$U"   --styles="_oneoff-신목고-세계문학/styles/analysis.css"
node builder/pdf.mjs "_oneoff-신목고-세계문학/dist/$U"
for n in 1 2 3 4 5 6; do
  node builder/check-overflow.mjs "_oneoff-신목고-세계문학/dist/$U/$n.html"
done
node "_oneoff-신목고-세계문학/combine.mjs" $U

# 워크북 (★ pdf.mjs 뒤에는 반드시 이미지로 되돌린다)
node "_oneoff-신목고-세계문학/verify-workbook.mjs" U3
node builder/build-workbook.mjs "_oneoff-신목고-세계문학/data/$U" "_oneoff-신목고-세계문학/dist/$U"   --styles="_oneoff-신목고-세계문학/styles/workbook.css"
node builder/pdf-image.mjs "_oneoff-신목고-세계문학/dist/$U" --match='^workbook-\d+\.html$'
node "_oneoff-신목고-세계문학/combine-workbook.mjs" $U

# 변형문제
node "_oneoff-신목고-세계문학/verify-variant.mjs" U3
node builder/build-variant.mjs "_oneoff-신목고-세계문학/data/$U" "_oneoff-신목고-세계문학/dist/$U"   --styles="_oneoff-신목고-세계문학/styles/variant.css" --shared-writing-passage
node "_oneoff-신목고-세계문학/_measure-clip.mjs"  "_oneoff-신목고-세계문학/dist/$U/variant-book.html"
node "_oneoff-신목고-세계문학/_measure-pages.mjs" "_oneoff-신목고-세계문학/dist/$U/variant-book.html"
node "_oneoff-신목고-세계문학/render-variant-pdf.mjs" "_oneoff-신목고-세계문학/dist/$U/variant-book.html"
node "_oneoff-신목고-세계문학/combine-variant.mjs" $U
```

검수 결과: overflow 0 · 잘림 0건 · 변형문제 57p 중 푸터 넘침 0개.

## Ch7 — The Hundred-Foot Journey (추가 지문, 교과서 pp.68~72)

**상태: 본문분석 + 변형문제만 완료(2026-09-21). 워크북 없음(사용자 요청).**

Unit 3 안의 "Flavors of the World" 소재지만, 기존 Ch1~6(면 요리 소개, pp.58~63)과는
**별개의 소설 발췌문**이다(리처드 C. 모라이스, *The Hundred-Foot Journey*). Mallory 부인이
사고로 입원한 Hassan을 찾아가 페이스트리로 화해하고, 그 사고가 결국 우정과 문화적 융합으로
이어진다는 내용.

| 산출물 | 페이지 | 파일 |
|--------|--------|------|
| 본문분석 (개별) | 24p | `dist/U3/7.pdf` |
| 변형문제 (개별) | 통합 variant-book 안에 포함 | `dist/U3/variant-book.pdf` (72p 중) |

### ⚠️ `_SOURCE-U3.js` 에 등록하지 않았다 — 의도적

- Ch1~6 은 "면 요리" 정본(`_SOURCE-U3.js`)에서 파생되지만, Ch7 은 완전히 다른 지문이라
  **정본 파일에 추가하지 않았다.** `verify.mjs`/`verify-source.mjs` 는 Ch7 을 검사하지 않는다.
  대신 `data/U3/7.json` 자체 내부 정합성(카드 en_html 이어붙이면 passage 전체와 일치)을
  수동 스크립트로 확인했다 — `verify-tags.mjs` 는 전 데이터 폴더를 스캔하므로 Ch7 도 포함된다.
- `combine.mjs` 는 `dist/{N}.html` 을 **파일명으로 스캔**해서 합본에 넣으므로 Ch7 도
  **자동으로 본문분석 합본(61p)에 포함된다.** 다만 목차(ToC) 제목은 `_SOURCE-U3.js`
  조회 실패로 **"Chapter 7"** 일반명으로 나온다(사용자 확인, 그대로 두기로 함 — 본문
  페이지 자체 제목은 정상).
- `combine-variant.mjs` 는 `variant-book.html` 전체를 그대로 쓰므로 **변형문제 합본에도
  Ch7 이 자동 포함**된다(72p, 6챕터 대비 +15p).
- 워크북은 만들지 않았으므로 `workbook-combined.pdf` 는 여전히 6챕터 60p 그대로다.

### 지문이 5~8배 길다 — 서술형 공유 지문 잘림 주의

Ch7 원문은 37개 배열 원소(약 4,025자)로 다른 챕터(최대 816자)보다 훨씬 길다.
`build-variant.mjs --shared-writing-passage` 는 `data.passage`(원문 전체)를
`_orig_passage` 로 주입해 서술형(본문 제시) 공유 페이지 상단에 한 번에 보여주는데,
이 지문 길이로는 **A4 한 장 예산을 넘어 182px 잘림**이 발생했다.
→ `7-variant.json` 최상위에 **`writing_passage`**(축약 발췌, 8문장)를 지정해 해결.
`origPassage = v.writing_passage || v._orig_passage || …` 우선순위를 이용한 것으로,
공유 빌더(`build-variant.mjs`)는 전혀 수정하지 않았다. 새 지문이 유난히 길 때 재사용할 패턴.

### 카드 병합 — 49문장을 30카드로

원문은 대화·서술이 섞인 49개 문법 문장이지만, `passage` 배열 자체를 37개로 자연스럽게
묶었다(짧은 대사 "No." 등은 앞뒤와 합침). 분석 카드는 30개로, 문장 다수를 한 카드에
묶은 경우 `covers` 에 하위 번호를 순서대로 나열했다. **`covers` 숫자는 passage 배열
인덱스가 아니라 저작 당시 49문장 초안 기준 번호**이므로 배열 인덱스와 1:1로 대응하지
않는다(참고용, verify 대상 아님). 검증은 그 대신 **카드 en_html 을 전부 이어붙인
문자열이 passage 배열을 이어붙인 문자열과 일치**하는지로 확인한다
(verify.mjs 4번 항목과 동일 원리, Ch7 은 수동 스크립트로 확인).

### 2026-09-21 재검수에서 발견·수정한 결함 — 따옴표 경계 오류

원본과 재대조하다가 p.71 "Well, there's also a thin layer …" 문장이 실제로는
**따옴표 하나로 이어지는 한 발화**(Hassan이 재료를 쭉 나열)인데, `passage` 배열에서
`…honey."` 로 닫고 `"And you've…` 로 다시 여는 **존재하지 않는 인용부호 경계**를
만들어 두 문장으로 조용히 쪼갰던 것을 발견했다. `passage`/`passage_ko` 를 다시 병합하고
해당 분석 카드 2장(구 no.20·21)도 하나로 합쳐 30카드로 줄였다. em dash 앞뒤 공백 하나
차이로도 불일치가 난 적이 있다 — 새 카드 작성 시 대시·공백·따옴표 경계까지 원문과
정확히 맞출 것. 재검수 방법: `passage` 배열을 이어붙인 문자열을 이미지에서 독립적으로
재전사한 텍스트와 문자 단위로 diff — 카드↔passage 자체 정합만으로는 이 결함을 못 잡는다
(둘 다 똑같이 틀렸기 때문).

## 삽화 소재 (6장, 서로 겹치지 않게)

프롬프트는 `_ILLUSTRATION_PROMPTS-U3.md`(파생물, `collect-prompts.mjs U3` 로 재생성).

| Ch | 소재 | 겹침 방지 |
|----|------|-----------|
| 1 | 삼베천 위 마른 국수 다발 정물 | 국물 없음 |
| 2 | 스파게티·바질·토마토의 이탈리아 식탁 | 아시아 소품 없음 |
| 3 | 쌀국수 그릇과 고수·라임·숙주 | 파스타 소품 없음 |
| 4 | 납작한 밀가루 면과 병아리콩·향신료의 북아프리카 놋그릇 | 젓가락 없음 |
| 5 | 달걀프라이를 얹은 페루식 수프 그릇 | 바질 없음 |
| 6 | 여러 나라 면 요리 그릇이 나란히 놓인 나무 식탁 | 국기 없음 |

⚠️ 요리 사진은 젓가락·포크가 자연스럽게 어울리는 장면이라 인라인 `NO` 배제가
오히려 그 물건을 부른다. 배제는 `--no` 파라미터에만 최소로 적는다.


---

# 기말 WE — World Englishes (세계문화 "Language: Insights into Diversity" pp.92~99)

**상태: 3종 완료 (2026-11-18).** 2학기 **기말고사** 범위. 지도서 스캔 사진 8장에서 전사했다.
검증기 5종 오류 0 · 경고 0, overflow 0, 변형문제 잘림 0 · 푸터 넘침 0.
**삽화 7장 반영 완료(2026-11-18)** — `dist/WE/assets/illust-{1..7}.jpg`(2200px). 원본 PNG(3952×1232)는 `dist/WE/{N}.png` 로 로컬 보관, gitignore. 프롬프트는 `_ILLUSTRATION_PROMPTS-WE.md`.

| 산출물 | 페이지 | 파일 (`dist/WE/`) |
|--------|--------|------|
| 본문분석 합본 | 53p | `신목고2-2기말_세계문화_WorldEnglishes_본문분석_합본.pdf` (GoodNotes 평탄화 완료) |
| 워크북 합본 | 72p | `신목고2-2기말_세계문화_WorldEnglishes_워크북_합본.pdf` (전 페이지 이미지) |
| 변형문제 합본 | 72p | `신목고2-2기말_세계문화_WorldEnglishes_변형문제_합본.pdf` |

원문 정본 `_SOURCE-WE.js` **59문장**, 단순 산문(shape `plain`).

| Ch | 소재 | 문장 | 대표문제 |
|----|------|------|----------|
| 1 | INTRO — 영어의 확산과 World Englishes, Kachru의 Expanding Circle | 11 | 주제 |
| 2 | British English (RP, Scots, 바이킹 어휘) | 8 | 내용 일치 |
| 3 | American English (melting pot, 어휘·발음·철자 차이) | 8 | 내용 불일치 |
| 4 | Australian English (koala, hoo-roo, "Yeah, nah") | 9 | 내용 일치 |
| 5 | South Asian English (Hinglish, would-be, airdash) | 8 | 내용 일치 |
| 6 | African English (Howzit!, robots, lekker, "just now") | 11 | 내용 불일치 |
| 7 | CLOSING — A Language for Everyone | 4 | 요지 |

> 유닛 ID 를 `U4` 가 아니라 **`WE`** 로 둔 이유: 중간고사 U1~U3 와 다른 교재·다른 시험이고,
> 사진 하단의 단원 번호가 잘려 확정할 수 없었다. 합본 표지는 `coverTitle: '기말고사 대비'`
> (combine 3종에 유닛별 표지 제목 필드를 추가 — 기존 유닛은 기본값 "중간고사 대비" 그대로).

## U1~U3 와 저작 방식이 다르다 — 생성기 `_author-WE.mjs`

`data/WE/*.json` 21개는 **손으로 쓰지 않고** `_spec-WE/ch{N}.mjs`(압축 표기)에서 생성한다.
**JSON 을 직접 고치지 말 것** — 스펙을 고치고 `node _author-WE.mjs [N]` 을 다시 돌린다.

생성기가 저작 시점에 막는 조용한 실패:
1. **정답 위치 쏠림** — 보기는 항상 정답을 맨 앞에 적고, 배치는 `POS` 표(챕터×유형 라틴 방진)가 정한다.
   오답 해설은 보기 순서대로 적으면 ①~⑤ 번호를 생성기가 붙인다 → `_rebalance-variant.mjs` 불필요(쓰지 말 것).
2. **요약문 `options[].no`** — 배열 위치로만 부여(재배치 번호 어긋남 버그 원천 차단).
3. **워크북 고유명사 오탐·4글자 이하 빈칸** — 빌더의 `buildProperNounSet`/`isEasyWord` 를 재현해 오류로 차단.
   챕터별 금지 토큰은 각 `N-workbook.json` 의 `_note` 에 기록된다.
4. **배열 단어 순서 유출** — 빌더의 결정적 섞기를 역산해 원문 이웃쌍이 남지 않게 입력 순서를 정한다.
5. **조건 영작 단어 수** — "총 n단어" 조건과 정답 단어 수가 다르면 오류.
6. **분석 카드 ↔ 원문** — 카드 영문(태그 제거)이 정본 문장과 다르면 오류(verify.mjs 와 이중 확인).

## 빌드 (U3 와 다른 점 2가지)

```bash
cd mock-exam-analysis
D=_oneoff-신목고-세계문학
node $D/_author-WE.mjs                     # ★ 스펙 → JSON
node $D/verify-source.mjs WE && node $D/verify.mjs WE && node $D/verify-tags.mjs
node $D/verify-workbook.mjs WE && node $D/verify-variant.mjs WE
node $D/collect-prompts.mjs WE

node builder/build.mjs "$D/data/WE" "$D/dist/WE" --styles="$D/styles/analysis.css"
node builder/pdf.mjs "$D/dist/WE"
for n in 1 2 3 4 5 6 7; do node builder/check-overflow.mjs "$D/dist/WE/$n.html"; done
node $D/combine.mjs WE
node builder/goodnotes-safe.mjs "$D/dist/WE/신목고2-2기말_세계문화_WorldEnglishes_본문분석_합본.pdf"   # ★ 1

node builder/build-workbook.mjs "$D/data/WE" "$D/dist/WE" --styles="$D/styles/workbook.css"
node $D/_flip-wb-choices.mjs "$D/dist/WE"                                  # ★ 2 (pdf-image 전에)
for n in 1 2 3 4 5 6 7; do node builder/check-overflow.mjs "$D/dist/WE/workbook-$n.html"; done
node builder/pdf-image.mjs "$D/dist/WE" --match='^workbook-\d+\.html$'
node $D/combine-workbook.mjs WE

node builder/build-variant.mjs "$D/data/WE" "$D/dist/WE" --styles="$D/styles/variant.css" --shared-writing-passage
node $D/_measure-clip.mjs "$D/dist/WE/variant-book.html"
node $D/_measure-pages.mjs "$D/dist/WE/variant-book.html"
node $D/render-variant-pdf.mjs "$D/dist/WE/variant-book.html"
node $D/combine-variant.mjs WE
```

- ★1 **GoodNotes 백지 방지** — 본문분석 합본은 형광펜(.hl) 투명 마스크가 많아 `--check` 에서 위험으로 잡힌다. 평탄화 필수.
- ★2 **워크북 양자택일 정답 순서 유출** — 빌더가 `{{n:A/B}}` 를 A(정답)부터 찍으므로, 빌드 직후
  `_flip-wb-choices.mjs` 가 HTML 에서 절반을 B/A 로 뒤집는다(실측 앞 124 · 뒤 133).
  JSON 은 verify 규약(A=정답) 그대로라 검증기와 충돌하지 않는다. 같은 HTML 에 두 번 돌려도 안전(표식으로 건너뜀).

## 저작 중 발견·수정한 것

1. **`=` 기호 빈칸 렌더** — 한글 해설의 "영어 = 세계 언어" 가 PDF 에서 빈칸으로 찍혔다(텍스트 추출은 정상이라 육안으로만 발견).
   세 CSS 의 PretendardTN `unicode-range` 에 `U+003D(=) U+0025(%) U+007C(|) U+00D7(×)`, 화살표 `U+2190-2195(← → ↔)` 를 추가했다(↔ 는 삽화 반영 때 Ch3 요약에서 빈칸으로 발견).
   (U1~U3 산출물은 재빌드하지 않았으므로 영향 없음 — 재빌드하면 같이 고쳐진다.)
2. **변형 요약문 13px 넘침** — Ch1 변형 지문이 9문장으로 가장 길어 요약문 카드가 넘쳤다. 지문 두 문장을 줄여 해결.
3. **`[r:(that)]` 같은 지도서식 생략어 표기** — 카드 영문에 넣으면 원문 대조가 깨진다(생성기가 차단). 생략어는 note 로만.

## 삽화 (7장, 실사·사람/글자 배제·--ar 16:5 --v 8.1 --style raw)

| Ch | 소재 |
|----|------|
| 1 | 라벨 없는 앤티크 지구본 |
| 2 | 돌담이 가로지르는 북잉글랜드의 초록 언덕(fell) |
| 3 | 흰 선이 그어진 거의 빈 주차장 항공 사진(parking lot) |
| 4 | 유칼립투스 초원의 캥거루 한 마리 (`--no human face` — 동물 얼굴은 살림) |
| 5 | 놋쇠 쟁반의 짜이·향신료·금잔화 |
| 6 | 자카란다 꽃나무 아래 신호등(robot) |
| 7 | 코르크 보드의 빈 색종이 말풍선 |

반영 시 `dist/WE/assets/illust-{1..7}.jpg`(2200px 폭 JPEG)로 두고 분석지 재렌더 → 합본 → 평탄화.
**분석지 재렌더(`pdf.mjs`)는 워크북까지 벡터로 덮으므로** 반드시 워크북 `pdf-image` + 합본을 다시 돌릴 것(U2·U3 절 참조).

---

# 기말 WI — Culture in Idioms (세계문화 "Language: Insights into Diversity" pp.104~108)

**상태: 본문분석 완료 (2026-11-26).** WE(pp.92~99) 다음 지문. 지도서 스캔 사진 5장에서 전사했다. 워크북·변형문제는 요청이 없어 만들지 않았다.

| 산출물 | 페이지 | 파일 |
|--------|--------|------|
| 본문분석 합본 | 32p | `dist/WE/신목고2-2기말_세계문화_CultureInIdioms_본문분석_합본.pdf` (GoodNotes 평탄화 완료) |

> **유닛 ID 를 WI 로 분리한 이유** — 같은 단원이라 WE 에 Ch8~ 로 붙일 수도 있었지만, 그러면 `dist/WE` 의 `1~7.html` 과 번호가 섞이고
> `combine.mjs WE` 를 다시 돌릴 때 WE 합본(53p)이 바뀐다. 그래서 빌드는 `dist/WI` 에서 하고, 사용자 요청대로
> **완성 PDF 만 `dist/WE/` 에 둔다**(`combine.mjs` 의 WI `out: '../WE/…'`). 기존 WE 3종은 손대지 않았다.

원문 정본 `_SOURCE-WI.js` **41문장**, 단순 산문(shape `plain`). 교과서 문단 = 챕터.

| Ch | 소재 | 문장 | 대표문제(인쇄 안 됨) |
|----|------|------|----------|
| 1 | INTRO — 쥐(피해야 할 대상 ↔ 인도에서 신성)·원숭이(스페인 숭배 ↔ 독일·미국 추함) | 7 | 주제 ③ |
| 2 | 쉽게 짐작되는 관용구 — 지갑 공장의 악어, 물속·물 밖의 물고기 | 10 | 내용 일치 ⑤ |
| 3 | 짐작하기 어려운 관용구 — to be a rat(respectively), 닭(chicken out ↔ 이집트 안정된 수입) | 8 | 내용 불일치 ② |
| 4 | 같은 생각·다른 동물 — 고집(당나귀·노새·소), 건망증(물고기·새), 위장(고양이·양의 탈을 쓴 늑대) | 6 | 내용 일치 ④ |
| 5 | 두 동물 관용구 — 고양이와 쥐, 개와 원숭이의 관계 | 6 | 요지 ① |
| 6 | CLOSING — 관용구의 기원, 스웨덴 "얼음 위에 소가 없다" | 4 | 제목 ③ |

- 형식은 WE 분석지와 같다(카드별 패러프레이징 상·중·하, 보기 한국어). 지도서 주석(현재 완료·형용사적 용법 수동·관계 부사·부분 부정·
  가정법 과거·계속적 용법·소유격 관계대명사·respectively·with+목적어+p.p. 등)은 카드에 "(지도서)"로 반영했고,
  교과서 질문 1~6 의 정답 근거도 카드에 넣었다.
- 저작은 WE 와 같은 방식으로 **스펙 → 생성기**: `_spec-WI/part{1,2}.mjs` → `node _author-WI.mjs` → `data/WI/*.json`.
  **JSON 직접 수정 금지.** 생성기가 카드 영문 ≠ 정본, covers 누락, 해석 수, 품사 표기를 오류로 막는다.

## 전사·검수 (2026-11-26)

- **전사 경로 2개**: `_PDF-RAW-WI.txt`(인쇄 줄 그대로, 줄 끝 하이픈 복합어 `animal-`/`dog-and-` 처리) 기계 분할 ↔ 정본 손 분할 —
  `node _xcheck-WI.mjs` 41문장 4,325자 **문자 단위 오류 0**. 사진은 띠 단위로 확대해 재판독(em dash `easily—to`,
  작은따옴표 `'…for personal gain'.`(마침표 밖), `…to worry"?`(물음표 밖), 인용부호 안 콤마 확인).
- `verify-source WI` · `verify WI` · `verify-tags` 오류 0 · 경고 0 / overflow 6챕터 0 / 소프트마스크 117 → 0.
- `_xcheck-WI --pdf`: 합본 PDF 에 41문장 전부 2회(PASSAGE + 분석 카드) — 카드의 끊어읽기 `/` 를 걷어내고 센다
  (이 합본은 본문 전문 페이지가 없어 그대로 세면 1회만 잡혀 37건 가짜 오류가 뜬다).
- 육안: 따옴표·em dash·`× → =` 글리프 정상.
- 내용 검토로 고친 것: Ch2 카드 `A as well as B` 설명이 규칙("B뿐만 아니라 A도")과 예시 방향이 엇갈려 정정.

## 빌드
```bash
cd mock-exam-analysis
D=_oneoff-신목고-세계문학
(cd $D && node _author-WI.mjs && node verify-source.mjs WI && node verify.mjs WI && node verify-tags.mjs && node _xcheck-WI.mjs)
node builder/build.mjs "$D/data/WI" "$D/dist/WI" --styles="$D/styles/analysis.css"
for n in 1 2 3 4 5 6; do node builder/check-overflow.mjs "$D/dist/WI/$n.html"; done
node builder/pdf.mjs "$D/dist/WI"
node $D/combine.mjs WI                       # → dist/WE/신목고2-2기말_세계문화_CultureInIdioms_본문분석_합본.pdf
node builder/goodnotes-safe.mjs "$D/dist/WE/신목고2-2기말_세계문화_CultureInIdioms_본문분석_합본.pdf"
(cd $D && node collect-prompts.mjs WI)
```

## 삽화 — 2026-11-26 반영 완료
원본 6장(3952×1232, `dist/WI/{N}.png`, 로컬 보관·gitignore)을 2200px 폭 JPEG `dist/WI/assets/illust-{N}.jpg` 로 줄여 넣고 pdf → combine → 평탄화.
합본 INTRO 면 3·8·15·20·25·30쪽에 이미지, placeholder 0, overflow 0, `_xcheck-WI --pdf` 오류 0. 콘택트시트로 지문 대응 확인, 깨진 글자 없음.
평탄화가 150dpi 로 재압축해 합본은 약 2.2MB(평탄화 전 21MB).

`_ILLUSTRATION_PROMPTS-WI.md` 6장(실사·사람/글자 배제, `--ar 16:5 --v 8.1 --style raw`): 1 사암 사원 계단의 원숭이 ·
2 가죽 공방의 지갑과 악어 무늬 가죽 · 3 흙벽돌 농가의 암탉과 달걀 · 4 목초지의 당나귀 · 5 헛간 벽 틈의 쥐를 노려보는 고양이 ·
6 스웨덴 얼어붙은 호수와 호숫가 목초지의 소. 생성 후 `dist/WI/assets/illust-{N}.jpg`(2200px 폭 JPEG, WE 와 같은 규격)로 넣고 pdf → combine → 평탄화.


---

# 기말 TS — Beautiful Train Stations (세계문화 Unit 4 "Travel: In Search of the Unseen" pp.128~135)

**상태: 본문분석 완료 (2026-12-02).** 지도서 스캔 사진 6장에서 전사. 워크북·변형문제는 요청이 없어 만들지 않았다. 삽화는 프롬프트만(placeholder).

| 산출물 | 페이지 | 파일 |
|--------|--------|------|
| 본문분석 합본 | 39p | `dist/TS/신목고2-2기말_세계문화_BeautifulTrainStations_본문분석_합본.pdf` (GoodNotes 평탄화 완료) |

원문 정본 `_SOURCE-TS.js` **42문장**, 단순 산문(shape `plain`). 소제목(역) = 챕터, 맺음 문단은 Ch7.

| Ch | 소재 | 문장 | 대표문제(인쇄 안 됨) |
|----|------|------|----------|
| 1 | INTRO — 기차 여행의 경이로움, 역 그 자체 | 5 | 주제 ② |
| 2 | Helsinki Central (1919, 핀란드 동화·문학, 대통령 전용 대기실) | 5 | 내용 일치 ④ |
| 3 | São Bento (옛 수도원 자리, 2만 장 아줄레주, Colaço 11년) | 6 | 내용 불일치 ⑤ |
| 4 | Maputo Central (식민지 시대, 빅토리아 양식, Snake Lady = 1차 대전 기념비) | 9 | 내용 불일치 ③ |
| 5 | Chhatrapati Shivaji Maharaj Terminus (1887 Victoria → 1996 → 2017 Maharaj, 사자·호랑이) | 7 | 내용 일치 ① |
| 6 | Grand Central (40+ 플랫폼·지하 2층, 별자리 벽화, 연 2,600만) | 7 | 내용 일치 ② |
| 7 | CLOSING — 기차 여행을 고려하라 | 3 | 요지 ④ |

- 저작은 WI 와 같은 **스펙 → 생성기**: `_spec-TS/part{1,2}.mjs` → `node _author-TS.mjs` → `data/TS/*.json`. **JSON 직접 수정 금지.**
- 지도서 주석(not only A but also B·재귀대명사 강조·분사구문·접속사 that 생략·worth -ing·with+명사·It is ~ that 강조·
  A as well as B·It takes+사람+시간+to V·장소 부사구 도치·those who·관계부사 where 계속적 용법·as much A as B 등)은 카드에 "(지도서)"로,
  교과서 질문 1~6 정답 근거와 Culture note(Colaço·Snake Lady·Shivaji)도 카드에 넣었다.
- 전사 검수: `_PDF-RAW-TS.txt`(인쇄 줄 그대로) ↔ 정본 `node _xcheck-TS.mjs` 42문장 4,580자 오류 0, `--pdf` 합본 42문장 전부 ≥2회.
  `verify-source TS` · `verify TS` · `verify-tags` 오류 0·경고 0 / overflow 7챕터 0 / 소프트마스크 150 → 0. 육안: São·Colaço·em dash·따옴표 정상.

```bash
cd mock-exam-analysis
D=_oneoff-신목고-세계문학
(cd $D && node _author-TS.mjs && node verify-source.mjs TS && node verify.mjs TS && node verify-tags.mjs && node _xcheck-TS.mjs)
node builder/build.mjs "$D/data/TS" "$D/dist/TS" --styles="$D/styles/analysis.css"
for n in 1 2 3 4 5 6 7; do node builder/check-overflow.mjs "$D/dist/TS/$n.html"; done
node builder/pdf.mjs "$D/dist/TS"
node $D/combine.mjs TS
node builder/goodnotes-safe.mjs "$D/dist/TS/신목고2-2기말_세계문화_BeautifulTrainStations_본문분석_합본.pdf"
(cd $D && node collect-prompts.mjs TS)      # → _ILLUSTRATION_PROMPTS-TS.md (7장)
```

삽화 소재(실사·사람/글자 배제·`--ar 16:5 --v 8.1 --style raw`): 1 빈 철골·유리 아치 승강장 · 2 화강암 역사와 시계탑 ·
3 범선·풍경 아줄레주 타일 벽 · 4 흰·녹색 돔 역사와 옛 증기 기관차 · 5 사암 고딕 역사와 사자·호랑이 석조 · 6 청록 별자리 천장 ·
7 기차 창가 좌석 너머 언덕과 강. 생성 후 `dist/TS/assets/illust-{N}.jpg`(2200px 폭 JPEG)로 넣고 pdf → combine → 평탄화.

## TS 삽화 — 2026-12-02 반영 완료
원본 7장(3952×1232, `dist/TS/{N}.png`, 로컬 보관·gitignore)을 2200px 폭 JPEG `dist/TS/assets/illust-{N}.jpg` 로 줄여 넣고 pdf → combine → 평탄화.
합본 INTRO 면 3·8·13·18·24·29·34쪽에 이미지, placeholder 0, overflow 0, `_xcheck-TS --pdf` 오류 0. 콘택트시트로 지문 대응·깨진 글자 없음 확인.
합본 약 2.7MB(평탄화 전 25MB).

---

# 기말 PP — Passports Open Windows to Cultures (세계문화 Unit 4 "Travel: In Search of the Unseen" pp.140~144)

**상태: 본문분석 완료 (2026-12-04).** 지도서 사진 5장에서 전사. 워크북·변형문제는 요청이 없어 만들지 않았다. 삽화는 프롬프트만(placeholder).

| 산출물 | 페이지 | 파일 |
|--------|--------|------|
| 본문분석 합본 | 38p | `dist/PP/신목고2-2기말_세계문화_Passports_본문분석_합본.pdf` (GoodNotes 평탄화) |

원문 정본 `_SOURCE-PP.js` **41문장**, 단순 산문(shape `plain`). 소제목(나라) = 챕터, 맺음 문단은 Ch6.

| Ch | 소재 | 문장 | 대표문제(인쇄 안 됨) |
|----|------|------|----------|
| 1 | INTRO — 여권 = 신분 확인 문서 + 문화를 보여 주는 예술품, 디자인 변화(보안·문화) | 9 | 주제 ③ |
| 2 | Belgium — 스머프·틴틴, 로켓(1954, 암스트롱 15년 전), 실루엣·자외선 | 9 | 내용 불일치 ④ |
| 3 | Lebanon — 삼나무(영원·행복·번영), 지중해 남색, 48쪽 해 → 자외선에 달, 페니키아인 | 8 | 내용 일치 ① |
| 4 | Indonesia — 클리무투산 분화구 호수, 와양 그림자 인형극, 코모도왕도마뱀, 17,000개 섬 | 5 | 내용 불일치 ⑤ |
| 5 | New Zealand — Kiwis, 영어·마오리어, 은고사리, 아스트롤라베, 정착민·마오리족 공존 | 6 | 내용 일치 ② |
| 6 | CLOSING — 여권 = 문화적 정체성, 문화 간 교류·이해·화합 | 4 | 요지 ③ |

- 저작은 TS 와 같은 **스펙 → 생성기**: `_spec-PP/part{1,2}.mjs` → `node _author-PP.mjs` → `data/PP/*.json`. **JSON 직접 수정 금지.** 문장마다 카드 1개(41카드).
- 지도서 주석(목적격 관계대명사 생략·not only A but (also) B·as 세 용법(~로서/~하면서/~처럼)·분사구문·현재 완료·부사적 용법(목적)·
  과거/현재 분사구 후치 수식·장소 부사구 도치·remind A of B·계속적 용법·used to·간접의문문·가주어/진주어·동격·목적격 보어(수동)·
  형용사 후치 수식(something unique / elements present in)·관계 부사 where 등)은 카드에 "(지도서)"로, 교과서 질문 1~5 정답 근거와
  Culture note(Hergé·Phoenicia)도 카드에 넣었다. 해석은 교과서 우리말을 문장 단위로 옮겼다(사진에서 잘린 부분은 보충).
- 전사 검수: `_PDF-RAW-PP.txt`(인쇄 줄 그대로, 사진에서 따로 전사) ↔ 정본 `node _xcheck-PP.mjs` 41문장 4,591자 오류 0.
  `_xcheck-PP` 분할 정규식은 **`Mt.` 뒤에서 끊지 않는다**(Indonesia "Mt. Kelimutu" — 약어 오분할 함정).
  `verify-source PP` · `verify PP` · `verify-tags` 오류 0·경고 0 / overflow 6챕터 0.
- `_xcheck-PP --pdf` 합본 41문장 전부 ≥2회, 오류 0. 평탄화 소프트마스크 170 → 0, 4.9MB → 2.4MB.
  **함정**: Māori 의 `ā` 가 PDF 텍스트 레이어에서 `U+0000` 으로 추출된다(Chrome 글꼴 서브셋의 ToUnicode 누락 — 챕터 PDF 도 같음).
  인쇄·화면은 정상 ā(육안 확인)라 그대로 두고, 대조 스크립트만 `U+0000 → ā` 로 되돌려 센다. PDF 에서 "Māori" 검색은 안 걸린다.
- 표기: Hergé·Māori 발음 구별 부호 유지, `"wayang,"` 콤마는 따옴표 안. 흐름 아이콘에 국기 이모지 금지(글자로 렌더) — 벨기에는 🧇.

```bash
cd mock-exam-analysis
D=_oneoff-신목고-세계문학
(cd $D && node _author-PP.mjs && node verify-source.mjs PP && node verify.mjs PP && node verify-tags.mjs && node _xcheck-PP.mjs)
node builder/build.mjs "$D/data/PP" "$D/dist/PP" --styles="$D/styles/analysis.css"
for n in 1 2 3 4 5 6; do node builder/check-overflow.mjs "$D/dist/PP/$n.html"; done
node builder/pdf.mjs "$D/dist/PP"
node $D/combine.mjs PP
node builder/goodnotes-safe.mjs "$D/dist/PP/신목고2-2기말_세계문화_Passports_본문분석_합본.pdf"
(cd $D && node collect-prompts.mjs PP)      # → _ILLUSTRATION_PROMPTS-PP.md (6장)
```

삽화 소재(실사·사람/글자 배제·`--ar 16:5 --v 8.1 --style raw`): 1 비행기 창가 테이블 위 빈 표지 남색 수첩과 구름 · 2 체크무늬 장난감 로켓·배낭·지구본 ·
3 산비탈의 레바논 삼나무와 지중해 · 4 클리무투산의 서로 다른 색 분화구 호수 · 5 습한 숲의 은고사리 · 6 비행기가 보이는 빈 공항 라운지.
생성 후 `dist/PP/{N}.png` 로 주면 2200px 폭 JPEG `dist/PP/assets/illust-{N}.jpg` 로 줄여 넣고 pdf → combine → 평탄화.

## PP 삽화 — 2026-12-04 반영 완료
원본 6장(3952×1232, `dist/PP/{N}.png`, 로컬 보관·gitignore)을 2200px 폭 JPEG `dist/PP/assets/illust-{N}.jpg` 로 줄여 넣고 pdf → combine → 평탄화.
합본 INTRO 면 3·10·17·24·29·35쪽에 이미지, placeholder 0, overflow 0, `_xcheck-PP --pdf` 오류 0. 콘택트시트로 지문 대응 확인.
합본 약 2.6MB(평탄화 전 8.8MB). 1번(비행기 창가) 오른쪽 끝에 손 일부가 살짝 보인다 — 인쇄상 경미해 그대로 둠.

---

# 기말 WI · TS · PP — 변형문제 (2026-12-08)

세 지문(WI 6 · TS 7 · PP 6 = 19챕터)의 변형문제를 WE 와 같은 형식으로 만들었다. 챕터마다 객관식 11유형
(주제·요지·제목·함의·어법·어휘·빈칸·무관·순서·삽입·요약) + 서술형 6(배열·조건 영작·빈칸 완성·해석·요약문 단어·주제문 영작).

| 산출물 | 페이지 | 파일 |
|--------|--------|------|
| WI 변형 합본 | 57p | `dist/WE/신목고2-2기말_세계문화_CultureInIdioms_변형문제_합본.pdf` (WI 정책대로 완성 PDF 는 dist/WE) |
| TS 변형 합본 | 71p | `dist/TS/신목고2-2기말_세계문화_BeautifulTrainStations_변형문제_합본.pdf` |
| PP 변형 합본 | 56p | `dist/PP/신목고2-2기말_세계문화_Passports_변형문제_합본.pdf` |

- 저작은 **스펙 → 공용 생성기**: `_spec-{WI,TS,PP}/variant.mjs` → `node _author-variant.mjs <UNIT>` → `data/<UNIT>/N-variant.json`.
  **JSON 직접 수정 금지.** 생성기(`_author-variant.mjs`)는 WE 생성기의 변형 부분을 유닛 공용으로 떼어 낸 것이고,
  정답 배치(POS 표, 유닛별로 시작점 이동)·요약문 `options[].no` 위치 부여·밑줄/빈칸/함의 대상의 문장 내 존재·조건 영작 단어 수·
  빈칸 완성 빈칸 수 = 정답 수·요약문 서술형 정답의 본문 등장·해석 문항 영문 = 원문을 오류로 막는다.
- 정답 분포(19챕터 × 11유형 = 209문항): ① 37 · ② 44 · ③ 46 · ④ 42 · ⑤ 40.
- 검증: `verify-variant` 3유닛 오류 0 / `_measure-clip` 잘림 0 / `_measure-pages` 넘침 0 / `goodnotes-safe --check` 3개 OK.
  육안: Māori·Hergé·São·Colaço 글리프 정상(PP 의 ā 는 본문분석과 같이 텍스트 레이어에서만 U+0000).

```bash
cd mock-exam-analysis
D=_oneoff-신목고-세계문학
for U in WI TS PP; do (cd $D && node _author-variant.mjs $U && node verify-variant.mjs $U)
  node builder/build-variant.mjs "$D/data/$U" "$D/dist/$U" --styles="$D/styles/variant.css" --shared-writing-passage
  node $D/_measure-clip.mjs "$D/dist/$U/variant-book.html"; node $D/_measure-pages.mjs "$D/dist/$U/variant-book.html"
  node $D/render-variant-pdf.mjs "$D/dist/$U/variant-book.html"; node $D/combine-variant.mjs $U; done
```

## 변형문제 검수 (2026-12-08) — 유닛별 독립 검수 3개 + 원문 대조 판정

지적 32건 중 31건 실결함으로 판정해 수정(1건 = WI Ch5 지문의 적용 예시 문장은 사실 주장이 아니라 유지).

| 유닛 | 차단 | 권고 | 경미 | 주요 내용 |
|------|------|------|------|-----------|
| WI | 2 | 6 | 4 | 순서 Ch4·Ch5 복수 정답 → 블록 재분할 / 빈칸 완성 복수 정답(reflected·find out) / 지문만으로 못 푸는 어휘(Ch4·Ch6) → 오답 위치 이동 / `where exactly` 어순 |
| TS | 2 | 8 | 2 | 삽입 Ch2·Ch4 복수 정답 → 구획 병합·문장 교체 / 순서 Ch1 / `one of` 수일치 / "개인적인"→"전용" 오역 / 빈칸 Ch4 정답 길이 / "원문도 ~" 순환 해설 / Ch7 교과서 밖 결론 문장 제거 |
| PP | 2 | 3 | 2 | 삽입 Ch4·Ch6 복수 정답·사실 아닌 덧문장 → 교체 / 외부 지식(1969) 필요한 어휘 Ch2 → silhouette 로 이동 / 삽입 지문 도입부 누락(Ch2·Ch3) |

**다음 저작 때 그대로 재발하는 함정**
1. **①·③ 뒤 조사** — ①(일)·③(삼)은 받침이 있어 "①이/③을"이다. 해설을 `{A}가` 로 쓰면 생성기 `fillA` 가 위치에 맞춰 이/가·을/를·은/는·과/와·(으)로를 자동으로 고른다(2026-12-08 추가).
2. **삽입·순서 문항은 대명사·연결어 고정점이 없으면 두 자리 이상이 성립**한다. 고정점이 약한 인접 구획은 하나로 합치거나, this/her/also 처럼 앞 문장을 강제하는 문장을 주어진 문장으로 쓸 것.
3. **어휘 오답은 지문 안의 단서로만 판정 가능해야** 한다(연도·관용구 뜻 같은 외부 지식 금지).
4. **채움 문장(filler)에 교과서에 없는 사실 주장 금지** — 쓰더라도 may·some people 로 완화.
5. **해설에서 문장을 ①~⑤로 부르지 말 것** — 학생에게 ①~⑤는 자리 번호다. 문장은 내용·인용으로 가리킨다.
