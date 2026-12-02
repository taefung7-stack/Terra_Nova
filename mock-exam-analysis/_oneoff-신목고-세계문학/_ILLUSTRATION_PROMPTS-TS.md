# 신목고 2-2 기말 · 세계문화 Beautiful Train Stations — 챕터별 삽화 프롬프트

> 규격: **`--ar 16:5 --v 8.1`** (와이드 배너, 본문 180mm 폭 전면)
> 톤: **실사 사진(포토리얼)** — 현대 한국의 일상, 흐린 날 확산광.
>
> ### 2026-09-02 전면 재작성 — 왜 바꿨나
> 이전 프롬프트는 **인라인 `NO xxx` 를 16개**씩 달고 1000자에 육박했다. 결과가 이상했다.
> 원인 두 가지:
> 1. **미드저니는 문장 속 `NO xxx` 를 부정으로 신뢰성 있게 처리하지 못한다.**
>    오히려 그 명사를 *요청*으로 읽어 끌어온다 — "NO chopsticks" 가 젓가락을 부른다.
>    특히 배제 대상이 그 장면에 **자연스럽게 어울리는 물건**일 때(한식 상 + 젓가락)
>    모순이 생겨 기괴한 결과가 나온다.
>    → 진짜 네거티브 파라미터 **`--no a, b, c`** 로 옮겼다.
> 2. **지시부가 길수록 주제가 희석된다.** 인물·소품·감정·배경을 한 문장에 욱여넣으면
>    어느 것도 선명하지 않다. → **주어 하나, 장면 하나**로 줄였다(지시부 800자 상한, 검증기 강제).
>
> ### 규칙
> - 밝기는 형용사가 아니라 **조명 조건**으로: `natural soft diffused daylight`
>   `bright overcast sky` `high-key exposure` `low contrast`.
>   `golden hour` `sunlit` 등은 지시부 금지(황금빛 저녁 + 고대비로 해석돼 되레 어두워진다).
>   단 **`--no` 뒤에는 반드시 넣어** 밀어낸다.
> - **사람을 등장시키지 않는다.** 손·뒷모습도 쓰지 않는다 — 미드저니가 손가락을 뭉개
>   기괴한 결과를 만드는 주범이었다. `--no face, portrait, distorted hands, extra fingers`.
>   사물·공간만으로 장면을 세운다.
> - **글자를 넣지 않는다.** `--no text, letters, words, signage, logo` — 미드저니가 만드는
>   가짜 한글/영문은 교재에 그대로 인쇄되면 치명적이다.
> - `--style raw` 로 과장된 연출을 억제한다.
> - 삽화 슬롯은 **16:5 레터박스 + `object-fit: cover`(중앙 크롭)** 이다.
>   주제를 **화면 중앙**에 두고, 위아래가 잘려도 살아남는 구도로 잡는다.
>
> **이 문서는 파생물입니다.** 프롬프트 원본은 `data/TS/{N}.json` 의
> `illustration.prompt` 이며, 수정 후 `node _oneoff-신목고-세계문학/collect-prompts.mjs TS`
> 로 이 문서를 다시 만듭니다.
>
> 생성한 이미지는 `dist/TS/assets/illust-{N}.png` 로 저장한 뒤 PDF 를 다시 렌더하면
> placeholder 자리에 자동으로 들어갑니다(빌드 방법은 README 참조).

---

## Chapter 1 — Beautiful Train Stations (Intro)

- **INTRO** · 교과서 p.128 · 본문 5문장
- 저장 경로: `dist/TS/assets/illust-1.jpg`
- 장면: 철과 유리로 된 아치형 지붕 아래 조용한 승강장과 기차 한 대 — 역 그 자체가 경이로운 장소

```
Photorealistic image of a grand empty Victorian railway train shed: a long curved iron and glass arched roof over quiet platforms, with one modern passenger train waiting beside the platform edge. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, soft steel grey, pale cream and muted green --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, departure boards, clocks, motion blur
```

---

## Chapter 2 — Helsinki Central Railway Station, Finland

- **HELSINKI** · 교과서 p.129 · 본문 5문장
- 저장 경로: `dist/TS/assets/illust-2.jpg`
- 장면: 시계탑과 거대한 아치 창이 있는 화강암 역사(驛舍) 정면 — 헬싱키 중앙역

```
Photorealistic image of a monumental pale granite railway station facade in northern Europe with a tall square clock tower and a huge arched main entrance window, clean stone square in front. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, pale granite grey, soft copper green and light sky blue --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, statues, sculptures, trams, cars
```

---

## Chapter 3 — São Bento Station, Portugal

- **SÃO BENTO** · 교과서 p.130 · 본문 6문장
- 저장 경로: `dist/TS/assets/illust-3.jpg`
- 장면: 범선·파도·풍경을 그린 파란색·흰색 아줄레주 타일 벽 — 상벤투 역 내부

```
Photorealistic close view of a grand station hall wall entirely covered with traditional Portuguese blue and white tin-glazed azulejo tiles showing sailing ships, waves and rolling countryside, framed by ornate tile borders under a high ceiling. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, cobalt blue, porcelain white and warm stone beige --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, human figures, soldiers, horses
```

---

## Chapter 4 — Maputo Central Railway Station, Mozambique

- **MAPUTO** · 교과서 pp.131~132 · 본문 9문장
- 저장 경로: `dist/TS/assets/illust-4.jpg`
- 장면: 돔과 아치·기둥이 있는 흰색·녹색 역사 정면과 그 앞의 옛 증기 기관차 — 마푸토 중앙역

```
Photorealistic image of an elegant white and pale green colonial-era railway station facade with a large central dome, grand arches and slender pillars, and an old black steam locomotive displayed on a short track in front. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, pale green, chalk white and soft terracotta --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, statues, snakes, cars, palm trees blocking the facade
```

---

## Chapter 5 — Chhatrapati Shivaji Maharaj Terminus, India

- **MUMBAI** · 교과서 pp.133~134 · 본문 7문장
- 저장 경로: `dist/TS/assets/illust-5.jpg`
- 장면: 돔과 뾰족 아치, 사자·호랑이 석조 장식이 있는 빅토리아 고딕 양식 역사 — 뭄바이 CSMT

```
Photorealistic image of an ornate Victorian Gothic railway terminus in India built of warm sandstone and grey stone, with a large central dome, pointed arches and decorative stone pillars topped by a carved lion and a carved tiger, clear plaza in front. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, warm sandstone ochre, stone grey and soft sky blue --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, traffic, cars, buses, rickshaws, real animals
```

---

## Chapter 6 — Grand Central Terminal, USA

- **NEW YORK** · 교과서 p.135 · 본문 7문장
- 저장 경로: `dist/TS/assets/illust-6.jpg`
- 장면: 청록색 바탕에 금빛 별자리가 그려진 거대한 아치형 천장 — 그랜드 센트럴 메인 홀

```
Photorealistic interior view looking up at the vast vaulted ceiling of a grand Beaux-Arts station main hall, painted pale turquoise with gold constellation figures and tiny golden stars, tall arched windows letting in soft light, polished marble walls below. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, pale turquoise, soft gold and warm marble cream --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, clocks, flags, ticket booths, motion blur
```

---

## Chapter 7 — Beautiful Train Stations (Closing)

- **CLOSING** · 교과서 p.135 · 본문 3문장
- 저장 경로: `dist/TS/assets/illust-7.jpg`
- 장면: 기차 창가 좌석 너머로 펼쳐지는 초록 언덕과 강, 오래된 마을 — 변화무쌍한 창밖 풍경

```
Photorealistic view from inside a comfortable empty train compartment: a soft upholstered window seat and a small table in the foreground, and through the wide clean window a broad landscape of green rolling hills, a winding river and a distant old stone village. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, soft moss green, pale sky blue and warm upholstery beige --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, reflections of people, cups with logos, motion blur, tunnels
```

