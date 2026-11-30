# 임시 분석지 — Elinor Ostrom(공유지 문제) 빈칸 추론 (2026-11-30)

> ⚠️ **개인 용도 임시 산출물입니다.** 판매·업로드 파이프라인(Storage, dispatch, market)에 연결하지 마세요.

사용자가 붙여 넣은 3점 빈칸 문제 1문항(6문장, 정답 ①)의 본문분석지. 출처는 받은 자료에 없어 적지 않았다.
`dist/임시_빈칸추론_Ostrom_본문분석.pdf` — 5p (요약·삽화·어휘 23 / 본문·정답 오답·논리 흐름 / 문장 분석 3)

- 빈칸은 정답으로 채웠고, 2번 문장 카드에서 밑줄로 표시한다. 정답이 보이므로 풀이용이 아니라 해설용이다.
- 내용은 `_author.mjs` 에서 고친다(`data/1.json` 직접 수정 금지). 카드 = 원문, 빈칸 = 보기 ①, 어휘 본문 등장을 검사한다.
- **삽화 반영 완료(2026-11-30)** — 1쪽, 16:5. 원본 3952×1232 → `dist/assets/illust-1.png` 2000×623. 원본 `dist/1.png` 는 로컬 보관(gitignore). 프롬프트는 `_ILLUSTRATION_PROMPT.md`. 원본을 `dist/1.png` 로 받아 가로 2000px 로 줄인 뒤
  `dist/assets/illust-1.png` 에 넣고 다시 빌드한다. 이미지가 없으면 안내 문구가 있는 빈 상자가 나온다.
- 삽화가 있으면 1쪽 단어표는 **23개까지**만 들어간다(넘치면 빌더가 아래쪽 단어를 경고 없이 뺀다 — `_author.mjs` 가 막는다).
- 푸터 왼쪽 하단 **TED** 는 `_brand.mjs` 가 빌드 직후 넣는다. build 를 다시 하면 지워지므로 **build → _brand → pdf** 순서를 지킬 것.

```bash
cd mock-exam-analysis
D=_oneoff-임시-빈칸-Ostrom
node $D/_author.mjs
node builder/build.mjs "$D/data" "$D/dist" --styles="$D/styles/analysis.css"
node $D/_brand.mjs                                    # 푸터 TED
node builder/check-overflow.mjs "$D/dist/1.html"      # overflow 0
node builder/pdf.mjs "$D/dist"
cp "$D/dist/1.pdf" "$D/dist/임시_빈칸추론_Ostrom_본문분석.pdf"
node builder/goodnotes-safe.mjs "$D/dist/임시_빈칸추론_Ostrom_본문분석.pdf"
```
