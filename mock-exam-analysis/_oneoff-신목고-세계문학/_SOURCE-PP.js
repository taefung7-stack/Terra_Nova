/* ===================================================================
 * 신목고 2학년 2학기 기말고사 — 세계문화 "Passports Open Windows to Cultures" 원문 정본 (ground truth)
 * ===================================================================
 * 교과서 Unit 4 "Travel: In Search of the Unseen" pp.140~144 전사 (지도서 사진 5장, 2026-12-04).
 * 유닛 ID 는 PP(Passports) — 기존 WE·WI·TS 를 건드리지 않도록 분리.
 *
 * ★ 이 파일은 원문이므로 임의 수정 금지.
 *
 * 구조: 단순 산문(shape: 'plain'). 교과서 소제목(나라) = 챕터, 맺음 문단은 Ch6.
 *   Ch1 p.140  INTRO — 여권은 문화를 보여 주는 예술품          9문장
 *   Ch2 p.141  Belgium — A Journey with Cartoon Characters     9문장
 *   Ch3 p.142  Lebanon — Traveling with the Sun and the Moon   8문장
 *   Ch4 p.143  Indonesia — A Look at Natural Wonders and Traditions  5문장
 *   Ch5 p.144  New Zealand — Kiwis Exploring the World         6문장
 *   Ch6 p.144  CLOSING — 여권과 문화 교류                       4문장
 *
 * ┌─ 전사 시 확인한 것 ───────────────────────────────────────────┐
 * │ · Ch1 끝 "waiting for you!" — 느낌표.                          │
 * │ · Ch2 "Hergé's" — é 유지. "comic-strip" 하이픈 복합어.          │
 * │ · Ch2 "on the page opposite the photo ID is a drawing …" — 장소 │
 * │   부사구 도치(주어 a drawing). 원문 그대로.                      │
 * │ · Ch4 "Mt. Kelimutu" — 약어 마침표, 문장 경계 아님.              │
 * │ · Ch4 "wayang," — 콤마가 따옴표 안.                             │
 * │ · Ch5 "Māori" — 장음 부호 ā 유지(3회).                          │
 * │ · Ch5 "One / page even showcases" — 사진 레이아웃상 줄이 들여쓰기│
 * │   됐을 뿐 같은 문단.                                             │
 * └────────────────────────────────────────────────────────────────┘
 * 전사 규칙(WE·WI·TS 와 동일): 곡선 따옴표 → 곧은 따옴표(" ')로 정규화. 문장 단위.
 *
 *      node _oneoff-신목고-세계문학/verify-source.mjs PP
 * =================================================================== */

export const SOURCE = [
  {
    no: 1,
    subtitle: 'Passports Open Windows to Cultures (Intro)',
    part: 'INTRO',
    page: 'p.140',
    sentences: [
      "When you travel abroad, what will you take with you?",
      "One thing you must not forget is your passport.",
      "This legal document allows you to enter the country you want to visit.",
      "It is not only a document for identification, but an artwork that showcases a country's culture.",
      "It can help you feel proud of your cultural heritage as a cultural ambassador when you are abroad.",
      "Realizing that passports can be a powerful tool for displaying culture visually, many governments have introduced significant changes to their passport designs.",
      "These changes not only enhance security features to prevent forgery but also provide a better means for countries to showcase their unique cultures.",
      "So, as you flip through the pages of different passports from around the world, you can explore and learn about various cultures.",
      "It is an exciting journey waiting for you!",
    ],
  },
  {
    no: 2,
    subtitle: 'Belgium — A Journey with Cartoon Characters',
    part: 'BELGIUM',
    page: 'p.141',
    sentences: [
      "Belgium is a country known for its cartoon characters, such as the Smurfs, Tintin, and other comic-strip heroes.",
      "The passport pages showcase these characters and trigger the joy of traveling.",
      "For instance, on the page opposite the photo ID is a drawing of the rocket that allowed the fearless boy reporter Tintin to visit the moon.",
      "Hergé's comic book containing the drawing was published in 1954, 15 years before Neil Armstrong walked on the moon.",
      "Another page features a Smurf with a backpack and maps, gazing at a globe.",
      "To ensure that travel stamps are legible, the cartoon characters are depicted in silhouette.",
      "However, when the pages are exposed to ultraviolet light, the characters and other interesting details become clearly visible.",
      "Belgian travelers take pride in presenting their passports at immigration.",
      "These passports showcase their lively culture and love for cartoons.",
    ],
  },
  {
    no: 3,
    subtitle: 'Lebanon — Traveling with the Sun and the Moon',
    part: 'LEBANON',
    page: 'p.142',
    sentences: [
      "Lebanon's passport features a cedar tree on its front cover, symbolizing eternity, happiness, and prosperity.",
      "The navy blue color reminds us of the Mediterranean Sea, which surrounds the country.",
      "In this country, cedar trees used to grow tall across Mount Lebanon, which explains why the cedar tree is also present on the country's flag.",
      "The inner portion of the passport is made up of 48 unique pages, each displaying the sun in a different setting or location.",
      "It is fascinating to note that under ultraviolet light, the sun magically transforms into the moon.",
      "This remarkable feature showcases Lebanese people's deep love for astronomy and navigation.",
      "It reminds Lebanese of the rich history of the Phoenicians, who were renowned explorers, traders, and sailors.",
      "The passport is a proud representation of Lebanon's cultural heritage and their strong ties to the skies.",
    ],
  },
  {
    no: 4,
    subtitle: 'Indonesia — A Look at Natural Wonders and Traditions',
    part: 'INDONESIA',
    page: 'p.143',
    sentences: [
      "Indonesia's passport offers something unique.",
      "It showcases the country's natural splendor, including the extraordinary crater lakes near the active volcano of Mt. Kelimutu, each with its own mysterious colors.",
      "The passport also features the art of \"wayang,\" a traditional Indonesian puppet play performed using shadows.",
      "Moreover, it highlights the Komodo dragon, a distinctive animal found only in Indonesia.",
      "By flipping through the pages of the Indonesian passport, you can dive into the wonders and mysteries of a nation that has over 17,000 islands.",
    ],
  },
  {
    no: 5,
    subtitle: 'New Zealand — Kiwis Exploring the World',
    part: 'NEW ZEALAND',
    page: 'p.144',
    sentences: [
      "Citizens of New Zealand, also known as Kiwis, have the opportunity to explore the world while embracing their national identity and pride.",
      "The New Zealand passport reflects this in its use of both English and Māori, the country's official languages.",
      "The cover of the passport features the silver fern, a symbol of New Zealand, found in its damp forests, which has been historically significant to the Māori people for food and healing purposes.",
      "Inside the passport, you will find pages decorated with images of navigation and travel including those of ships, stars, maps, animals, and plants.",
      "One page even showcases an astrolabe, a tool used by New Zealand's explorers to navigate the seas by measuring celestial bodies.",
      "Most importantly, the passport symbolizes the harmonious coexistence of European settlers and the indigenous Māori in New Zealand, sending a powerful message to the world.",
    ],
  },
  {
    no: 6,
    subtitle: 'Passports and Cross-Cultural Understanding (Closing)',
    part: 'CLOSING',
    page: 'p.144',
    sentences: [
      "Indeed, as you have witnessed, a passport represents the cultural identity of its holders.",
      "When you engage with people from different countries, it is worthwhile to show curiosity about the traditional and cultural elements present in their passports and listen to their stories.",
      "This can open up new destinations you may wish to explore and also provide an opportunity to share the significance of your own culture with new acquaintances.",
      "In a world where travel is more common than ever, the humble passport can promote cross-cultural exchange, understanding, and harmony.",
    ],
  },
];
