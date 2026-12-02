/* ===================================================================
 * 신목고 2학년 2학기 기말고사 — 세계문화 "Beautiful Train Stations" 원문 정본 (ground truth)
 * ===================================================================
 * 교과서 Unit 4 "Travel: In Search of the Unseen" pp.128~135 전사 (지도서 스캔 사진 6장, 2026-12-02).
 * 유닛 ID 는 TS(Train Stations) — 기존 WE·WI 합본을 건드리지 않도록 분리.
 *
 * ★ 이 파일은 원문이므로 임의 수정 금지.
 *
 * 구조: 단순 산문(shape: 'plain'). 교과서 소제목(역) = 챕터, 마지막 맺음 문단은 Ch7 로 분리.
 *   Ch1 p.128  INTRO — 기차 여행과 기차역의 의미                 5문장
 *   Ch2 p.129  Helsinki Central Railway Station, Finland          5문장
 *   Ch3 p.130  São Bento Station, Portugal                        6문장
 *   Ch4        Maputo Central Railway Station, Mozambique         9문장
 *   Ch5        Chhatrapati Shivaji Maharaj Terminus, India        7문장
 *   Ch6 p.135  Grand Central Terminal, USA                        7문장
 *   Ch7 p.135  CLOSING — 기차 여행의 매력                         3문장
 *
 * ┌─ 전사 시 확인한 것 ───────────────────────────────────────────┐
 * │ · Ch1 "It is no surprise some of …" — that 생략(지도서 주석).   │
 * │ · Ch1 "globe—worth", Ch5 "pillars—the" — em dash, 공백 없음.     │
 * │ · Ch3 "20th" 는 교과서에서 위첨자 th — 평문 20th 로 둔다.        │
 * │ · Ch3 "must-see" 는 줄 끝 하이픈 복합어(must- / see).            │
 * │ · Ch4 "Snake Lady." / Ch5 "Great King." — 마침표가 따옴표 안.    │
 * │ · Ch5 "…Maharaj Terminus," where — 콤마가 따옴표 안.            │
 * │ · Ch6 "its own art: A vast" — 콜론 뒤 대문자 A.                 │
 * │ · São / Colaço — 발음 구별 부호 유지.                           │
 * └────────────────────────────────────────────────────────────────┘
 * 전사 규칙(WE·WI 와 동일): 곡선 따옴표 → 곧은 따옴표(" ')로 정규화. 문장 단위.
 *
 *      node _oneoff-신목고-세계문학/verify-source.mjs TS
 * =================================================================== */

export const SOURCE = [
  {
    no: 1,
    subtitle: 'Beautiful Train Stations (Intro)',
    part: 'INTRO',
    page: 'p.128',
    sentences: [
      "Train travel is not only convenient and comfortable, but also provides opportunities to experience some of the world's greatest wonders.",
      "Some of these wonders that one may see are the actual train stations themselves.",
      "Located in the center of city life, train stations usually have great cultural, historical, and social significance.",
      "It is no surprise some of the world's stunning monuments of history and architecture are these transport hubs.",
      "Here are five of the most incredibly iconic train stations from around the globe—worth visiting even when you are not catching a train.",
    ],
  },
  {
    no: 2,
    subtitle: 'Helsinki Central Railway Station, Finland',
    part: 'HELSINKI',
    page: 'p.129',
    sentences: [
      "Helsinki Central Railway Station has served train passengers since 1919.",
      "With its granite walls, clock tower, and magnificent statues holding lanterns on both sides of the main entrance, the building is regarded as one of the most beautiful railway stations in the world.",
      "Its design was based on Finnish fairy tales and literature.",
      "This widely recognized Finnish landmark is also the busiest building in the entire country and an iconic meeting place.",
      "Interestingly, the station has a completely private waiting lounge reserved exclusively for the President of Finland and his or her official guests.",
    ],
  },
  {
    no: 3,
    subtitle: 'São Bento Station, Portugal',
    part: 'SÃO BENTO',
    page: 'p.130',
    sentences: [
      "São Bento Station in central Porto, Portugal, was built in the early 20th century on the site of a former monastery.",
      "It certainly has a fine exterior, but it is the interior walls and ceilings that take your breath away.",
      "They are covered with splendid tiles that depict Portugal's rich history of transportation as well as its historic battles, voyages, and landscapes.",
      "Over 20,000 tin-glazed blue and white tiles were used to create these beautiful scenes.",
      "It took the artist (Jorge Colaço) eleven years to complete the masterpiece.",
      "It is a must-see attraction in Porto.",
    ],
  },
  {
    no: 4,
    subtitle: 'Maputo Central Railway Station, Mozambique',
    part: 'MAPUTO',
    page: 'pp.131~132',
    sentences: [
      "Widely regarded as one of the most beautiful buildings in Africa, Maputo Central Railway Station comes from Portuguese colonial rule.",
      "The gorgeous white and green building features grand arches and pillars in the Victorian style.",
      "You can even walk around old locomotives near the entrance.",
      "The main station in Mozambique's capital also has a museum that regularly hosts big cultural events as well as permanent and temporary exhibitions.",
      "Just outside the station stands a massive stone statue of a woman holding a book in one hand and a sword and shield in the other.",
      "A huge striking snake is beside her.",
      "Locals refer to her as the \"Snake Lady.\"",
      "The sculpture is actually a monument which honors those Mozambicans and Portuguese who died during World War I.",
      "Maputo Central Railway Station is a remarkable blend of history, art, and cultural significance.",
    ],
  },
  {
    no: 5,
    subtitle: 'Chhatrapati Shivaji Maharaj Terminus, India',
    part: 'MUMBAI',
    page: 'pp.133~134',
    sentences: [
      "Chhatrapati Shivaji Maharaj Terminus, located in Mumbai, India, is a historic railway station and a UNESCO World Heritage Site.",
      "Built in 1887 to honor Queen Victoria, Empress of India, it was initially known as Victoria Terminus.",
      "However, in 1996, the station changed its name to Chhatrapati Shivaji Terminus after Chhatrapati Shivaji, an influential and respected ruler in Indian history.",
      "In 2017, the station was again renamed \"Chhatrapati Shivaji Maharaj Terminus,\" where the title \"Maharaj\" has the literal meaning \"Great King.\"",
      "The station features a stunning blend of Anglo-Indian architectural styles, and it even has symbols representing the two nations on top of pillars—the British lion and the Indian tiger.",
      "It was crafted with the skills and materials from both countries.",
      "Today, it serves as India's busiest railway station with over three million daily commuters.",
    ],
  },
  {
    no: 6,
    subtitle: 'Grand Central Terminal, USA',
    part: 'NEW YORK',
    page: 'p.135',
    sentences: [
      "Grand in every way, Grand Central lives up to its name.",
      "Big, luxurious, and beautifully built, it is as much a meeting place as a station.",
      "This New York landmark has repeatedly been named the most beautiful or most iconic station in the world.",
      "It has over forty platforms spread across two underground levels, making it one of the stations with the most platforms worldwide.",
      "It has featured in countless movie scenes, too.",
      "Grand Central is also famous for its own art: A vast star chart mural decorates the ceiling of the main hall, while various murals, sculptures, and paintings can be found both inside and outside the terminal.",
      "It is no wonder that Grand Central is one of the most visited tourist attractions in the world, bringing in over 26 million visitors annually.",
    ],
  },
  {
    no: 7,
    subtitle: 'Beautiful Train Stations (Closing)',
    part: 'CLOSING',
    page: 'p.135',
    sentences: [
      "When planning your next trip, consider the fascinating experience of train travel.",
      "From the comfort of your seat, you can enjoy ever-changing views of diverse civilizations and stunning landscapes.",
      "Also, while you wait at a picturesque station, the harmonious blend of architecture, technology, art, history, and culture offers a deeply enriching experience.",
    ],
  },
];
