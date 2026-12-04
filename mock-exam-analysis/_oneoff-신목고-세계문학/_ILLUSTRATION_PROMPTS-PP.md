# 신목고 2-2 기말 · 세계문화 Passports Open Windows to Cultures — 챕터별 삽화 프롬프트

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
> **이 문서는 파생물입니다.** 프롬프트 원본은 `data/PP/{N}.json` 의
> `illustration.prompt` 이며, 수정 후 `node _oneoff-신목고-세계문학/collect-prompts.mjs PP`
> 로 이 문서를 다시 만듭니다.
>
> 생성한 이미지는 `dist/PP/assets/illust-{N}.png` 로 저장한 뒤 PDF 를 다시 렌더하면
> placeholder 자리에 자동으로 들어갑니다(빌드 방법은 README 참조).

---

## Chapter 1 — Passports Open Windows to Cultures (Intro)

- **INTRO** · 교과서 p.140 · 본문 9문장
- 저장 경로: `dist/PP/assets/illust-1.jpg`
- 장면: 비행기 창가 좌석 테이블 위 표지가 빈 남색 여권 수첩과 창밖 구름 — 여권을 들고 떠나는 문화 여행

```
Photorealistic image of a bright airplane window seat: a small closed plain navy blue travel booklet with a blank cover resting on the fold-down tray table, and through the large oval window a sea of soft white clouds over a pale blue sky. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, navy blue, cloud white and pale sky blue --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, emblem, crest, gold lettering, boarding pass, screen
```

---

## Chapter 2 — Belgium — A Journey with Cartoon Characters

- **BELGIUM** · 교과서 p.141 · 본문 9문장
- 저장 경로: `dist/PP/assets/illust-2.jpg`
- 장면: 책상 위 빨강·흰 체크무늬 장난감 로켓과 배낭, 지도, 지구본 — 틴틴의 로켓과 지구본을 보는 스머프 페이지

```
Photorealistic still-life image of a bright wooden study desk: a red and white checkered retro toy rocket model standing upright, beside it a small blue backpack, a folded paper map with no markings and an old desk globe. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, cherry red, cream white and soft sky blue --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, cartoon characters, comic books, stamps, passport pages, toys with faces
```

---

## Chapter 3 — Lebanon — Traveling with the Sun and the Moon

- **LEBANON** · 교과서 p.142 · 본문 8문장
- 저장 경로: `dist/PP/assets/illust-3.jpg`
- 장면: 산비탈의 웅장한 레바논 삼나무 한 그루와 멀리 보이는 남색 지중해 — 여권 표지의 삼나무와 남색

```
Photorealistic image of a single majestic ancient cedar of Lebanon tree with wide flat layered branches standing on a green mountain slope, and far below in the distance the calm deep blue Mediterranean Sea under a pale sky. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, deep cedar green, navy blue sea and pale stone beige --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, buildings, roads, cars, snow, boats
```

---

## Chapter 4 — Indonesia — A Look at Natural Wonders and Traditions

- **INDONESIA** · 교과서 p.143 · 본문 5문장
- 저장 경로: `dist/PP/assets/illust-4.jpg`
- 장면: 화산 정상의 서로 다른 색 분화구 호수들 — 클리무투산의 신비한 색의 호수

```
Photorealistic landscape image of the three crater lakes on the summit of a volcano in Indonesia seen from the rim: one bright turquoise lake, one deep dark green lake and one reddish brown lake, surrounded by rugged grey volcanic slopes and green tropical hills. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, turquoise, deep green and earthy brown --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, lizards, puppets, buildings, fences, smoke plumes
```

---

## Chapter 5 — New Zealand — Kiwis Exploring the World

- **NEW ZEALAND** · 교과서 p.144 · 본문 6문장
- 저장 경로: `dist/PP/assets/illust-5.jpg`
- 장면: 습한 뉴질랜드 원시림 속 은빛 잎 뒷면이 보이는 은고사리 — 여권 표지의 상징

```
Photorealistic image of the underside of large silver fern fronds glowing pale silver-white in a lush damp native New Zealand forest, with soft moss-covered tree trunks and a gentle misty light filtering through the green canopy. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, silver white, lush fern green and soft moss green --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, birds, kiwi fruit, paths, signs, rain drops close-up
```

---

## Chapter 6 — Passports and Cross-Cultural Understanding (Closing)

- **CLOSING** · 교과서 p.144 · 본문 4문장
- 저장 경로: `dist/PP/assets/illust-6.jpg`
- 장면: 활주로의 비행기가 내다보이는 밝고 텅 빈 공항 출국 라운지 — 여권을 들고 세계로 나서는 길

```
Photorealistic image of a bright empty modern airport departure lounge with rows of clean seats and a huge floor-to-ceiling glass wall overlooking parked white airplanes on the runway under a pale sky. natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus, wide horizontal banner crop, clean white, soft sky blue and light silver grey --ar 16:5 --v 8.1 --style raw --no text, letters, words, writing, signage, logo, watermark, caption, flag, people, person, face, portrait, hands, crowd, dramatic lighting, golden hour, sunset, neon, night, heavy shadows, dark moody grading, collage, split screen, multiple panels, departure boards, screens, airline logos, luggage tags
```

