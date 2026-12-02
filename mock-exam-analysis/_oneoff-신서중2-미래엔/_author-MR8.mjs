/* 신서중2 미래엔 Lesson 8-⑦ More Reading — The Hidden Cost of Free Delivery 본문분석 저작
 * 실행: node _author-MR8.mjs  → data/MR8/{1,2}.json  (2026-12-02 두 챕터로 분할: 1~18 / 19~35)
 * 해석은 워크시트에 없어 새로 썼다. 빈칸 (A)(B)(C)는 정본(_SOURCE-MR8.js)에서 채운 값으로 쓴다.
 * 워크시트 문제(빈칸 서술형)는 객관식이 아니라 분석지 형식을 위해 내용일치 5지를 새로 붙였다
 * (hide_answer 라 인쇄 안 됨). 가격 비교표는 본문 문장이 아니라 카드 note·flow 에 적었다.
 * ⚠️ 낫표·꺾쇠 괄호는 PDF 빈칸 렌더 — 일반 괄호로 쓴다. */
import { writeChapter } from './_author.mjs';
import { SOURCE } from './_SOURCE-MR8.js';

const LIGHT = 'natural soft diffused daylight, bright airy room, high-key exposure, low contrast, true-to-life color, sharp focus';
const NO = '--no people, person, face, hands, text, letters, words, numbers, signage, logo, watermark, golden hour, sunset, dramatic lighting, neon, night, heavy shadows, dark moody grading';

const KO = [
  '금요일 저녁이에요.',
  '민호와 그의 세 친구는 민호의 집에 있어요.',
  '그들은 너무 배가 고파서 저녁으로 프라이드치킨 두 마리를 주문하기로 해요.',
  '민호: 봐!',
  '무료 배달을 제공하는 배달 앱을 찾았어!',
  '여기서 주문하자!',
  '지윤: 잠깐!',
  '무료 배달이 항상 가장 낮은 가격을 뜻하는 건 아니야.',
  '다른 앱에서 치킨이 얼마인지 확인해 봐야 해.',
  'Alex: 좋은 생각이야!',
  '먼저 가격을 비교해 보자.',
  '민호: 앱 B는 배달이 무료니까, 틀림없이 가장 쌀 거야!',
  '지윤: 꼭 그렇지는 않아.',
  '우리가 실제로 얼마를 낼지 알아봐야 해.',
  '치킨 두 마리 주문의 총비용을 계산해 보자.',
  'Alex: 와!',
  '앱 C의 할인이 가장 커!',
  '5,000원을 아낄 수 있어!',
  '지윤: 잠깐만.',
  '쿠폰 아래의 작은 글씨를 봐.',
  '그 쿠폰은 30,000원이 넘는 주문에만 사용할 수 있어.',
  '민호: 하지만 치킨 두 마리는 딱 30,000원이야.',
  '쿠폰을 쓸 수 있을까?',
  '지윤: 아니, 못 써.',
  '우리는 30,000원보다 많이 써야 해.',
  'Alex: 아, 그럼 할인을 못 받는구나!',
  '이제 어느 앱이 가장 싼지 궁금하다.',
  '지윤: 세 앱의 최종 가격을 모두 계산해 보자.',
  '민호: 좋아!',
  '앱 A가 가장 싸!',
  '총비용이 겨우 29,000원이야!',
  'Alex: 다른 앱들보다 싸네!',
  '지윤: 봤지?',
  '이제 우리는 온라인으로 음식을 주문하기 전에 무엇을 확인해야 하는지 알게 됐어!',
  '무료 배달이나 큰 할인이 항상 가장 낮은 가격을 뜻하는 건 아니야.',
];

const chapters = [
  /* ── Ch1 1~18 상황과 비교 ─────────────────────────── */
  {
    no: 1, type: '내용일치', answer: 2,
    question: '다음 글의 내용과 일치하는 것은?',
    summary: '금요일 저녁, 민호와 세 친구는 배가 너무 고파 프라이드치킨 두 마리를 주문하기로 해요. 민호는 무료 배달을 해 주는 앱을 찾아 여기서 시키자고 하지만, 지윤은 무료 배달이 항상 가장 싼 것은 아니라며 다른 앱의 가격도 확인하자고 해요. 민호는 배달비가 없는 앱 B가 틀림없이 가장 쌀 거라고 하지만, 지윤은 실제로 낼 총비용을 계산해 보자고 하지요. 그때 Alex가 앱 C의 할인이 가장 커서 5,000원을 아낄 수 있다고 외쳐요.',
    mainIdea: 'Before ordering, the friends decide to compare the total cost on different apps instead of choosing the one with free delivery.',
    titleEn: 'Free Delivery: Is It Really the Cheapest?',
    ko: KO.slice(0, 18),
    choices: [
      ['민호와 친구들은 피자 두 판을 주문하기로 했다.', '주문하기로 한 것은 **프라이드치킨 두 마리**({two fried chickens})다.'],
      ['지윤은 다른 앱의 가격도 확인해 보자고 했다.', '{We should check how much the chicken costs on other apps.} **정답**.'],
      ['민호는 할인이 가장 큰 앱을 먼저 찾았다.', '민호가 찾은 것은 **무료 배달** 앱이다. 할인이 큰 앱 C는 **Alex**가 찾았다.'],
      ['Alex는 가격 비교가 필요 없다고 했다.', '{Good idea! Let’s compare the prices first.} — 오히려 **먼저 비교하자**고 했다.'],
      ['앱 C를 쓰면 3,000원을 아낄 수 있다.', '{We can save 5,000 won!} — **5,000원**이다.'],
    ],
    vocab: [
      'decide|동|결정하다|make up one’s mind|hesitate 망설이다|decision 결정(명)',
      'order|동|주문하다|—|—|order 주문(명)',
      'delivery|명|배달|—|pickup 직접 가져감|deliver 배달하다(동)',
      'offer|동|제공하다|provide|refuse 거절하다|offer 제안(명)',
      'compare|동|비교하다|contrast|—|comparison 비교(명)',
      'necessarily|부|반드시, 꼭|always|—|necessary 필요한',
      'actually|부|실제로|really, in fact|—|actual 실제의',
      'calculate|동|계산하다|work out, figure out|—|calculation 계산(명)',
      'total|형|총, 전체의|whole, entire|partial 부분의|total 합계(명)',
      'discount|명|할인|price cut|—|discount 할인하다(동)',
      'save|동|(돈을) 아끼다, 절약하다|—|waste 낭비하다|savings 저축(명)',
    ],
    flow: [
      ['🍗', '상황 — 치킨 두 마리 주문', '금요일 저녁, **너무 배가 고파서** 민호와 세 친구가 치킨 **두 마리**를 시키기로 한다.'],
      ['📱', '발견 — 무료 배달 앱', '민호는 **무료 배달** 앱을 찾아 여기서 주문하자고 한다. 앱 B는 배달비가 없으니 **틀림없이 가장 쌀 거라고** 생각한다.'],
      ['✋', '반론 — 총비용을 비교하자', '지윤: **무료 배달이 항상 최저가는 아니다**. 다른 앱 가격을 확인하고 **실제로 낼 총비용**을 계산하자.'],
      ['💸', '큰 할인 — 앱 C', 'Alex가 앱 C의 할인이 **가장 커서 5,000원**을 아낄 수 있다고 외친다 — 그런데 정말 그럴까?'],
    ],
    cards: [
      {
        covers: [1],
        en: '[g:It] is Friday evening.',
        note: '**해석 도움** — 이야기의 시간 배경: **금요일 저녁**.',
        points: [
          ['grammar', '**비인칭 주어 it** — 요일·시간·날씨·날짜를 말할 때 쓰는 주어. "그것"으로 해석하지 않는다(It is Friday evening. 금요일 저녁이다).'],
          ['vocab', '**요일 + 시간대** — {Friday evening} 금요일 저녁. 부사로 쓸 때는 **on** Friday evening(금요일 저녁에).'],
        ],
      },
      {
        covers: [2],
        en: '[g:Minho and his three friends] [r:are] at [h:Minho’s] house.',
        note: '**해석 도움** — 등장인물: **민호 + 세 친구**(지윤·Alex 등), 장소는 **민호의 집**.',
        points: [
          ['grammar', '**A and B 주어 = 복수** — {Minho and his three friends} 는 여러 명 → 동사 {are}(is ×).'],
          ['grammar', '**소유격 ’s** — {Minho’s house} "민호**의** 집". 사람 이름 뒤에 ’s 를 붙여 소유를 나타낸다.'],
          ['vocab', '**be at + 장소** — "~에 있다". 여기서 {are} 는 "~이다"가 아니라 **존재**(있다)의 뜻.'],
        ],
      },
      {
        covers: [3],
        en: 'They are [g:so hungry that] they [r:decide to order] | two [h:fried] chickens for dinner.',
        note: '**해석 도움** — 원인(너무 배고픔) → 결과(치킨 **두 마리** 주문 결정). 두 마리라는 수량이 뒤에서 쿠폰 조건(30,000원)과 연결된다.',
        points: [
          ['grammar', '**so + 형용사 + that 주어 + 동사** — {so hungry that they decide ~} "**너무** 배가 고파서 ~하기로 한다". 원인(so ~) → 결과(that ~).'],
          ['grammar', '**decide + to부정사** — {decide to order} "주문하기로 결정하다"(decide ordering ×).'],
          ['vocab', '**fried** — "튀긴"(과거분사형 형용사). 닭이 튀기는 게 아니라 **튀겨진** 것 → 과거분사. {for dinner} 저녁 식사로.'],
        ],
      },
      {
        covers: [4, 5],
        en: 'Minho: [r:Look]! | I [g:found] a delivery app | [h:offering free delivery]!',
        note: '**해석 도움** — 민호는 **무료 배달**만 보고 바로 그 앱을 고르려 한다 — 이야기의 문제 제기.',
        points: [
          ['grammar', '**명령문 Look!** — 동사원형으로 시작해 상대의 **주의를 끄는** 말("봐!"). 주어 you 가 생략되어 있다.'],
          ['grammar', '**현재분사의 후치 수식** — {a delivery app offering free delivery} "무료 배달을 **제공하는** 배달 앱"(= an app that offers ~).'],
          ['vocab', '**find – found – found** — 찾다/발견하다의 과거형 {found}. **offer** 제공하다, **delivery** 배달.'],
        ],
      },
      {
        covers: [6],
        en: '[g:Let’s order] [r:from here]!',
        note: '**해석 도움** — 민호의 성급한 제안: 다른 앱과 **비교하지 않고** 바로 주문하자고 한다.',
        points: [
          ['grammar', '**Let’s + 동사원형** — {Let’s order} "~하자"(제안). Let’s = Let us. 부정은 {Let’s not order}.'],
          ['vocab', '**order from ~** — "~에서(~을 통해) 주문하다". {here} 는 부사지만 전치사 from 뒤에서 "여기"라는 장소를 나타낸다.'],
        ],
      },
      {
        covers: [7, 8],
        en: 'Jiyun: [r:Wait]! | Free delivery [g:doesn’t always mean] [h:the lowest price].',
        note: '**해석 도움** — 지윤의 8번 문장이 글 전체의 **주제** — 마지막 35번 문장에서 다시 반복된다.',
        points: [
          ['grammar', '**명령문 Wait!** — "잠깐!" 상대의 행동을 **멈추게** 하는 말.'],
          ['grammar', '**부분부정 not always** — {doesn’t always mean} "**항상** ~을 뜻하는 **것은 아니다**"(전혀 아니다 ×). 그럴 때도 있고 아닐 때도 있다는 뜻.'],
          ['grammar', '**3인칭 단수 부정 doesn’t** — 주어 {Free delivery}(단수) → {doesn’t + 동사원형 mean}. {the lowest} 는 low 의 최상급 "가장 낮은".'],
        ],
      },
      {
        covers: [9],
        en: 'We [r:should] check | [h:how much the chicken costs] on other apps.',
        note: '**해석 도움** — 해결책 제시: 한 앱만 보지 말고 **다른 앱의 가격**도 확인하자.',
        points: [
          ['grammar', '**조동사 should** — "~해야 한다, ~하는 게 좋겠다"(충고·제안). should + 동사원형 {check}.'],
          ['grammar', '**간접의문문 how much + 주어 + 동사** — {check how much the chicken costs} "치킨이 **얼마인지** 확인하다". (how much does the chicken cost ×)'],
          ['vocab', '**cost** — (값이) ~이다, 비용이 들다. 주어 {the chicken} 이 단수라 {costs}. {other apps} 다른 앱들(other + 복수 명사).'],
        ],
      },
      {
        covers: [10, 11],
        en: 'Alex: [r:Good idea]! | Let’s [g:compare] the prices [h:first].',
        note: '**해석 도움** — Alex가 지윤의 말에 **동의**하고, 주문 전에 **가격 비교**부터 하자고 한다. → 이어서 가격 비교표(치킨 A 14,000원 / B 16,000원 / C 15,000원).',
        points: [
          ['vocab', '**Good idea!** — "좋은 생각이야!" 동의 표현. That’s a good idea! 에서 That’s 가 생략된 형태.'],
          ['grammar', '**Let’s + 동사원형** — {Let’s compare} "비교하자". compare A with B(A와 B를 비교하다)도 함께 알아 두기.'],
          ['vocab', '**first** — (부사) "먼저, 우선". 순서상 다른 일보다 **앞서** 한다는 뜻.'],
        ],
      },
      {
        covers: [12],
        en: 'Minho: App B has free delivery, | [r:so] it [g:must be] [h:the cheapest]!',
        note: '**해석 도움** — 민호는 **배달비만 보고** B가 가장 싸다고 단정한다. 그러나 B는 치킨 값이 **가장 비싸다**(16,000원) — 추론의 허점.',
        points: [
          ['grammar', '**강한 추측의 must** — {it must be the cheapest} "**틀림없이** 가장 쌀 것이다". 의무(~해야 한다)가 아니라 **추측**의 must.'],
          ['grammar', '**결과의 접속사 so** — {A, so B} "A해서 B하다". 앞이 원인, 뒤가 결과.'],
          ['grammar', '**최상급 the + -est** — {the cheapest} "가장 싼". cheap – cheaper – cheapest.'],
        ],
      },
      {
        covers: [13],
        en: 'Jiyun: [g:Not necessarily].',
        note: '**해석 도움** — 민호의 단정("틀림없이 가장 쌀 거야")을 **부드럽게 반박**하는 말.',
        points: [
          ['grammar', '**부분부정의 대답** — {Not necessarily.} "꼭 그렇지는 않아." 상대 말이 **항상** 맞는 건 아니라는 뜻(완전히 틀렸다 ×).'],
          ['vocab', '**necessarily** — (부정문에서) 반드시, 꼭. necessary(필요한)의 부사형. That’s not necessarily true 를 줄인 말.'],
        ],
      },
      {
        covers: [14],
        en: 'We [r:need to] [r:find out] | [h:how much we’ll actually pay].',
        note: '**해석 도움** — 지윤의 기준: 배달비가 아니라 **실제로 낼 총비용**을 알아야 한다.',
        points: [
          ['grammar', '**간접의문문** — {find out how much we’ll actually pay} "우리가 실제로 **얼마를** 낼지 알아내다"(의문사 + 주어 + 동사).'],
          ['grammar', '**need to + 동사원형** — "~할 필요가 있다, ~해야 한다". {we’ll} = we will(미래).'],
          ['vocab', '**find out / actually** — 알아내다 / **실제로**(겉보기와 달리 진짜로).'],
        ],
      },
      {
        covers: [15],
        en: 'Let’s [g:calculate] [h:the total cost] | for [r:two orders of chicken].',
        note: '**해석 도움** — 총비용 = 치킨 값 × 2 + 배달비 − 쿠폰 할인. 이 계산이 결론으로 이어진다.',
        points: [
          ['grammar', '**Let’s + 동사원형** — {Let’s calculate} "계산해 보자"(제안).'],
          ['vocab', '**calculate / total cost** — 계산하다 / 총비용(total 전체의).'],
          ['vocab', '**two orders of chicken** — 치킨 **두 마리 주문**. order(주문)는 셀 수 있는 명사라 {orders}. 음식 chicken 은 셀 수 없어 단위로 센다.'],
        ],
      },
      {
        covers: [16, 17],
        en: 'Alex: [r:Wow]! | App C has [g:the biggest discount]!',
        note: '**해석 도움** — Alex는 **할인 금액**만 본다(C 5,000원 OFF). 그러나 쿠폰에는 **조건**이 붙어 있다.',
        points: [
          ['vocab', '**Wow!** — "와!" 놀라움을 나타내는 감탄사.'],
          ['grammar', '**최상급 the biggest** — big – bigger – **biggest**. 단모음 + 단자음으로 끝나면 자음을 겹친다(hot – hottest).'],
          ['reading', '**인물별 판단 기준** — 민호는 **배달비**, Alex는 **할인액**, 지윤은 **총액**을 본다. 지윤의 기준이 정답에 이른다.'],
        ],
      },
      {
        covers: [18],
        en: 'We [r:can] [g:save] 5,000 won!',
        note: '**해석 도움** — Alex의 기대: 5,000원 할인을 받을 수 있다 → 바로 다음에 지윤이 **조건**을 지적한다.',
        points: [
          ['grammar', '**조동사 can** — "~할 수 있다"(가능). can + 동사원형 {save}.'],
          ['vocab', '**save** — (돈을) 아끼다, 절약하다. "구하다, 저장하다"의 뜻도 있다. 반대말 waste 낭비하다.'],
          ['vocab', '**won** — 원(한국 화폐 단위). 복수형으로 쓰지 않는다(5,000 wons ×).'],
        ],
      },
    ],
    prompt: `Photorealistic food photograph, wide banner composition. A cozy wooden living room table with two open takeout boxes of crispy golden fried chicken, a smartphone lying face-down beside them, a few paper napkins and a bottle of soda, warm homey dinner mood, brightly lit. ${LIGHT}, golden chicken brown, warm wood and soft cream white. ${NO}, screen content, menu, price tag, calculator, receipt, pizza, burger, restaurant, delivery scooter --ar 16:5 --v 8.1 --style raw`,
  },

  /* ── Ch2 19~35 쿠폰의 함정과 결론 ─────────────────────────── */
  {
    no: 2, type: '요지', answer: 4,
    question: '다음 글의 요지로 가장 적절한 것은?',
    summary: '지윤은 쿠폰 아래의 작은 글씨를 보라고 해요. 앱 C의 쿠폰은 30,000원이 넘는 주문에만 쓸 수 있는데, 치킨 두 마리는 딱 30,000원이라 할인을 받을 수 없어요. 그래서 세 앱의 최종 가격을 모두 계산해 보니 앱 A가 29,000원으로 가장 쌌어요. 친구들은 온라인으로 음식을 주문하기 전에 무엇을 확인해야 하는지 알게 되었고, 무료 배달이나 큰 할인이 항상 가장 낮은 가격을 뜻하지는 않는다는 것을 배워요.',
    mainIdea: 'Free delivery or a big discount does not always mean the lowest price, so we should check coupon conditions and compare the final cost before ordering.',
    titleEn: 'The Coupon Trap: Check the Small Letters',
    ko: KO.slice(18),
    choices: [
      ['쿠폰은 할인이 클수록 무조건 이득이다.', '앱 C의 쿠폰은 할인은 컸지만 **조건** 때문에 쓸 수 없었다.'],
      ['배달비가 없는 앱이 항상 가장 싸다.', '배달비가 없는 앱 B는 **31,000원**으로 가장 싸지 않았다.'],
      ['온라인 주문은 친구들과 함께 해야 한다.', '함께 주문하는 것은 상황일 뿐, 글의 요지가 아니다.'],
      ['주문 전에 쿠폰 조건과 최종 가격을 꼭 확인해야 한다.', '{what to check before ordering} — 작은 글씨(조건)와 **최종 가격**을 확인해야 한다. **정답**.'],
      ['음식은 직접 가게에 가서 사는 것이 더 싸다.', '가게에서 직접 사는 이야기는 없다.'],
    ],
    vocab: [
      'coupon|명|쿠폰|voucher|—|—',
      'exactly|부|정확히, 딱|precisely|roughly 대략|exact 정확한',
      'spend|동|(돈을) 쓰다|pay|save 아끼다|spend-spent-spent',
      'discount|명|할인|price cut|—|discount 할인하다(동)',
      'wonder|동|궁금해하다|ask oneself|—|wonderful 멋진',
      'calculate|동|계산하다|work out, figure out|—|calculation 계산(명)',
      'final|형|최종의, 마지막의|last|first 처음의|finally 마침내',
      'cheap|형|(값이) 싼|inexpensive|expensive 비싼|cheaper – cheapest',
      'total|형|총, 전체의|whole, entire|partial 부분의|total 합계(명)',
      'check|동|확인하다|examine|ignore 무시하다|check 확인(명)',
      'online|부|온라인으로|on the Internet|offline 오프라인으로|—',
    ],
    flow: [
      ['🔍', '발견 — 쿠폰 아래 작은 글씨', '지윤: 앱 C 쿠폰은 **30,000원이 넘는** 주문에만 쓸 수 있다.'],
      ['⚠️', '함정 — 딱 30,000원', '치킨 두 마리는 **딱 30,000원** → **넘지 않으므로** 쿠폰 사용 불가. 할인을 못 받는다.'],
      ['🧾', '계산 — 세 앱의 최종 가격', 'A 28,000+3,000-2,000 = **29,000** / B 32,000-1,000 = 31,000 / C 30,000+2,000 = 32,000 → **앱 A가 가장 싸다**.'],
      ['✅', '결론 — 확인하고 주문하자', '**무료 배달이나 큰 할인이 항상 최저가는 아니다** — 주문 전에 조건과 최종 가격을 확인해야 한다.'],
    ],
    cards: [
      {
        covers: [19],
        en: 'Jiyun: [g:Wait a minute].',
        note: '**해석 도움** — 지윤이 다시 한번 **멈추게** 한다 — 놓친 정보가 있다는 신호.',
        points: [
          ['vocab', '**Wait a minute.** — "잠깐만." 관용 표현. a minute 은 실제 1분이 아니라 **짧은 시간**(= Wait a second / Just a moment).'],
          ['grammar', '**명령문** — 동사원형 {Wait} 로 시작. 상대에게 요청·지시하는 문장.'],
        ],
      },
      {
        covers: [20],
        en: '[r:Look at] [h:the small letters] | [g:under the coupon].',
        note: '**해석 도움** — 쿠폰 아래 **작은 글씨** = 사용 **조건**. 눈에 잘 안 띄지만 중요한 정보다.',
        points: [
          ['grammar', '**명령문 + look at** — {Look at ~} "~을 봐". look 은 자동사라 목적어 앞에 {at} 이 필요하다.'],
          ['grammar', '**전치사구의 후치 수식** — {the small letters under the coupon} "쿠폰 **아래의** 작은 글씨". under the coupon 이 앞 명사를 꾸민다.'],
          ['vocab', '**small letters** — 작은 글씨(쿠폰·계약서의 **세부 조건**). letter 는 "편지" 외에 "글자"라는 뜻.'],
        ],
      },
      {
        covers: [21],
        en: 'It can only [g:be used] | for orders [r:over 30,000 won].',
        note: '**해석 도움** — 쿠폰 조건(Coupon Condition): A·B는 **조건 없음**, C는 **30,000원 초과 주문만**.',
        points: [
          ['grammar', '**조동사 수동태 can be + p.p.** — {can only be used} "~에만 **사용될 수 있다**". 주어 {It}(= 쿠폰)은 사용하는 게 아니라 **사용되는** 대상.'],
          ['vocab', '**over** — (수량) **~을 넘는**, ~ 초과. 30,000원 **자체는 포함되지 않는다** — 다음 대화의 핵심.'],
          ['vocab', '**only** — "~만, 오직". 조동사와 동사 사이 {can only be used} 에 놓여 **사용 범위를 제한**한다.'],
        ],
      },
      {
        covers: [22],
        en: 'Minho: [r:But] two orders of chicken [g:cost] [h:exactly] 30,000 won.',
        note: '**해석 도움** — 앱 C 치킨 15,000 × 2 = **딱 30,000원**. 민호는 조건에 맞을지 헷갈린다.',
        points: [
          ['grammar', '**주어-동사 수 일치** — 주어 {two orders of chicken}(복수) → 동사 {cost}(costs ×). 현재시제 cost.'],
          ['vocab', '**exactly** — 정확히, 딱. 30,000원에서 **더하지도 빼지도 않은** 금액.'],
          ['grammar', '**역접 But** — 앞 내용(30,000원 초과만 가능)에 대해 **의문·반론**을 제기한다.'],
        ],
      },
      {
        covers: [23],
        en: '[g:Can] we use [h:the coupon]?',
        note: '**해석 도움** — 민호의 질문: 딱 30,000원인데 쿠폰을 쓸 수 있을까?',
        points: [
          ['grammar', '**조동사 의문문 Can + 주어 + 동사원형?** — "~할 수 있을까?"(가능 여부). 대답은 Yes, we can. / No, we can’t.'],
          ['grammar', '**정관사 the** — {the coupon} 앞에서 이미 말한 **그** 쿠폰(앱 C의 5,000원 쿠폰).'],
        ],
      },
      {
        covers: [24],
        en: 'Jiyun: No, [g:we can’t].',
        note: '**해석 도움** — 지윤의 답: **쓸 수 없다** — 30,000원은 "초과"가 아니기 때문.',
        points: [
          ['grammar', '**조동사 의문문의 짧은 대답** — Can we ~? → No, **we can’t**. 뒤의 use the coupon 이 **생략**되었다.'],
          ['grammar', '**can’t = cannot** — 할 수 없다(불가능). can not 처럼 띄어 쓰지 않는다.'],
        ],
      },
      {
        covers: [25],
        en: 'We [g:have to] [r:spend] | [h:more than 30,000 won].',
        note: '**해석 도움** — 쿠폰을 쓰려면 30,000원보다 **더** 써야 한다 → 딱 30,000원은 해당 없음.',
        points: [
          ['grammar', '**have to + 동사원형** — {have to spend} "써야 한다"(= must). 부정 {don’t have to} 는 "~할 필요 없다".'],
          ['vocab', '**more than 30,000 won = over 30,000 won** — 30,000원 **초과**(30,000원 포함 ×). exactly 30,000 은 해당하지 않는다.'],
          ['vocab', '**spend + 돈** — (돈을) 쓰다. spend – spent – spent.'],
        ],
      },
      {
        covers: [26],
        en: 'Alex: Oh, [r:then] we [g:can’t get] the discount!',
        note: '**해석 도움** — Alex가 상황을 정리: 쿠폰을 못 쓰니 **할인도 없다** → 앱 C가 가장 싸다는 생각이 무너진다.',
        points: [
          ['vocab', '**then** — 여기서는 "**그렇다면**, 그럼"(앞 내용을 받아 결론을 냄). 시간의 "그때"가 아니다.'],
          ['grammar', '**can’t + 동사원형** — {can’t get} "받을 수 없다". {the discount} 는 앞에 나온 **그** 할인(C의 5,000원).'],
          ['vocab', '**Oh** — "아" 깨달음·실망을 나타내는 감탄사.'],
        ],
      },
      {
        covers: [27],
        en: 'I [r:wonder] [h:which app is the cheapest] now.',
        note: '**해석 도움** — 처음 생각(B, C)이 모두 틀렸으니 이제 **진짜** 가장 싼 앱이 궁금하다.',
        points: [
          ['grammar', '**간접의문문 — 의문사구가 주어인 경우** — {which app is the cheapest} 의문사구 {which app} 자체가 **주어**라 어순이 그대로다(which app + 동사).'],
          ['vocab', '**wonder + 간접의문문** — "~인지 궁금하다". I wonder which/what/if ~.'],
          ['vocab', '**now** — 이제, 지금(쿠폰을 못 쓰게 된 **지금 상황**에서).'],
        ],
      },
      {
        covers: [28],
        en: 'Jiyun: Let’s calculate [g:the final prices] | of [r:all three apps].',
        note: '**해석 도움** — 지윤의 해결책: 세 앱 모두 **최종 가격**(치킨 값 + 배달비 − 쓸 수 있는 쿠폰)을 계산하자.',
        points: [
          ['grammar', '**Let’s + 동사원형** — {Let’s calculate} "계산해 보자". 지윤은 처음부터 끝까지 **계산(근거)**으로 판단한다.'],
          ['vocab', '**final** — 최종의, 마지막의. final price 최종 가격(모든 비용·할인을 반영한 값).'],
          ['vocab', '**all three apps** — 세 앱 **모두**(all + 수사 + 복수 명사).'],
        ],
      },
      {
        covers: [29, 30],
        en: 'Minho: [r:Great]! | [g:App A] is [h:the cheapest]!',
        note: '**해석 도움** — 워크시트 빈칸 (A) = **App A**. 배달비가 있는 앱 A가 실제로는 가장 싸다는 **반전**.',
        points: [
          ['vocab', '**Great!** — "좋아!, 잘됐다!" 만족·기쁨을 나타내는 말.'],
          ['grammar', '**최상급 the cheapest** — 셋 이상 중 "가장 싼". 비교 대상이 세 앱이라 비교급이 아닌 **최상급**.'],
          ['reading', '**계산 근거** — A = 14,000×2 + 3,000 - 2,000 = **29,000원** / B = 16,000×2 - 1,000 = 31,000원 / C = 15,000×2 + 2,000 = 32,000원(쿠폰 사용 불가).'],
        ],
      },
      {
        covers: [31],
        en: 'The total cost is [r:only] [g:₩29,000]!',
        note: '**해석 도움** — 워크시트 빈칸 (B) = **29,000**. A: 치킨 28,000원 + 배달비 3,000원 - 쿠폰 2,000원.',
        points: [
          ['vocab', '**only** — (금액 앞) 겨우, 단지. 예상보다 **적다**는 느낌을 준다.'],
          ['grammar', '**주어 The total cost + is** — total cost(총비용)는 하나의 금액 → 단수 동사 {is}.'],
        ],
      },
      {
        covers: [32],
        en: 'Alex: [h:That’s] [g:cheaper than] [r:the other apps]!',
        note: '**해석 도움** — 29,000원이 B(31,000원)·C(32,000원)보다 싸다는 확인.',
        points: [
          ['grammar', '**비교급 + than** — {cheaper than the other apps} "다른 앱들**보다** 더 싼". cheap – **cheaper** – cheapest.'],
          ['grammar', '**지시대명사 That** — {That’s} = That is. That 은 앞에서 말한 **29,000원**을 가리킨다.'],
          ['vocab', '**the other + 복수 명사** — "나머지 전부"(여기선 B와 C 두 앱). another 는 "또 다른 하나".'],
        ],
      },
      {
        covers: [33, 34],
        en: 'Jiyun: [r:See]? | Now we know [g:what to check] | [h:before ordering] food online!',
        note: '**해석 도움** — 지윤이 처음 주장(8번)이 맞았음을 확인시키며 교훈을 끌어낸다: 주문 전 **총액과 조건**을 확인하자.',
        points: [
          ['vocab', '**See?** — "봤지?, 알겠지?" Do you see? 를 줄인 말. 자기 말이 맞았음을 확인시킬 때 쓴다.'],
          ['grammar', '**의문사 + to부정사** — {what to check} "**무엇을** 확인해야 할지" = what we should check. {know} 의 목적어.'],
          ['grammar', '**전치사 + 동명사** — {before ordering} "주문하기 **전에**". before 뒤 -ing. {online} 은 부사 "온라인으로".'],
        ],
      },
      {
        covers: [35],
        en: '[h:Free delivery or a big discount] | [g:doesn’t always mean] the lowest price.',
        note: '**해석 도움** — 결론(빈칸 C): 8번 문장을 **확장**해 반복 — 무료 배달뿐 아니라 **큰 할인**도 항상 최저가는 아니다.',
        points: [
          ['grammar', '**A or B 주어의 수 일치** — {Free delivery or a big discount doesn’t ~} or로 연결된 주어는 **B에 맞춘다** → 단수 a big discount → {doesn’t}.'],
          ['grammar', '**부분부정 not always** — "항상 ~인 것은 아니다". 무료 배달·큰 할인이 최저가**일 때도 있지만** 아닐 때도 있다.'],
          ['reading', '**주제문 반복(수미상관)** — 8번(Free delivery doesn’t always mean the lowest price)과 짝을 이루어 글의 **핵심 메시지**를 강조한다.'],
        ],
      },
    ],
    prompt: `Photorealistic still life photograph, wide banner composition. A bright clean desk with a pocket calculator, a few blank paper coupons with a dotted cut line beside small scissors, a short blank receipt and a neat small stack of coins, calm careful mood of checking prices before buying. ${LIGHT}, soft mint, warm cream and light wood. ${NO}, screen content, menu, price tag, fried chicken, food, smartphone, pizza, restaurant, delivery scooter --ar 16:5 --v 8.1 --style raw`,
  },
];

let off = 0;
for (const c of chapters) {
  for (const card of c.cards) card.covers = card.covers.map(n => n - off);
  writeChapter('MR8', SOURCE, c);
  off += SOURCE.find(x => x.no === c.no).sentences.length;
}
