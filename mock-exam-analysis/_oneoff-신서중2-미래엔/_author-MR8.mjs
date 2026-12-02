/* 신서중2 미래엔 Lesson 8-⑦ More Reading — The Hidden Cost of Free Delivery 본문분석 저작
 * 실행: node _author-MR8.mjs  → data/MR8/1.json
 * 해석은 워크시트에 없어 새로 썼다. 빈칸 (A)(B)(C)는 정본(_SOURCE-MR8.js)에서 채운 값으로 쓴다.
 * 워크시트 문제(빈칸 서술형)는 객관식이 아니라 분석지 형식을 위해 내용일치 5지를 새로 붙였다
 * (hide_answer 라 인쇄 안 됨). 가격 비교표는 본문 문장이 아니라 카드 note·flow 에 적었다.
 * ⚠️ 낫표·꺾쇠 괄호는 PDF 빈칸 렌더 — 일반 괄호로 쓴다. */
import { writeChapter } from './_author.mjs';
import { SOURCE } from './_SOURCE-MR8.js';

const LIGHT = 'natural soft diffused daylight, bright airy room, high-key exposure, low contrast, true-to-life color, sharp focus';
const NO = '--no people, person, face, hands, text, letters, words, numbers, signage, logo, watermark, golden hour, sunset, dramatic lighting, neon, night, heavy shadows, dark moody grading';

const chapters = [
  {
    no: 1, type: '내용일치', answer: 4,
    question: '다음 글의 내용과 일치하는 것은?',
    summary: '금요일 저녁, 민호와 세 친구는 배가 너무 고파 프라이드치킨 두 마리를 주문하기로 해요. 민호는 무료 배달 앱(B)을 찾고 가장 쌀 거라고 생각하지만, 지윤은 무료 배달이 항상 최저가는 아니라며 실제로 낼 총비용을 계산해 보자고 해요. 할인이 가장 큰 앱 C의 5,000원 쿠폰은 30,000원 초과 주문에만 쓸 수 있어서 딱 30,000원인 치킨 두 마리에는 쓸 수 없어요. 세 앱의 최종 가격을 계산해 보니 앱 A가 29,000원으로 가장 쌌고, 친구들은 무료 배달이나 큰 할인이 항상 가장 낮은 가격을 뜻하지는 않는다는 것을 배워요.',
    mainIdea: 'Free delivery or a big discount does not always mean the lowest price, so we should compare the total cost and check the coupon conditions before ordering.',
    titleEn: 'The Hidden Cost of Free Delivery',
    ko: [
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
    ],
    choices: [
      ['민호와 친구들은 피자 두 판을 주문하기로 했다.', '주문하기로 한 것은 **프라이드치킨 두 마리**({two fried chickens})다.'],
      ['배달이 무료인 앱 B가 결국 가장 쌌다.', '앱 B 총액 = 32,000 + 0 - 1,000 = **31,000원**. 가장 싼 것은 **앱 A(29,000원)**.'],
      ['앱 C의 쿠폰은 30,000원짜리 주문에도 쓸 수 있다.', '{orders over 30,000 won} — 30,000원을 **넘는** 주문만 가능. 딱 30,000원은 **안 된다**.'],
      ['친구들은 세 앱의 최종 가격을 계산해 앱 A를 골랐다.', '{Let’s calculate the final prices of all three apps.} → {App A is the cheapest!} **정답**.'],
      ['지윤은 할인이 큰 앱을 고르는 것이 가장 좋다고 했다.', '지윤의 결론은 반대 — {a big discount doesn’t always mean the lowest price}.'],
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
      'coupon|명|쿠폰|voucher|—|—',
      'exactly|부|정확히, 딱|precisely|roughly 대략|exact 정확한',
      'spend|동|(돈을) 쓰다|pay|save 아끼다|spend-spent-spent',
      'wonder|동|궁금해하다|ask oneself|—|wonderful 멋진',
      'final|형|최종의, 마지막의|last|first 처음의|finally 마침내',
      'cheap|형|(값이) 싼|inexpensive|expensive 비싼|cheaper – cheapest',
    ],
    flow: [
      ['🍗', '상황 — 치킨 두 마리 주문', '금요일 저녁, **너무 배가 고파서** 민호와 세 친구가 치킨 두 마리를 시키기로 한다. 민호는 **무료 배달 앱**을 발견한다.'],
      ['🧾', '비교 — 세 앱의 가격표', '치킨 1마리 A 14,000원 / B 16,000원 / C 15,000원 · 배달비 A 3,000원 / B 무료 / C 2,000원 · 쿠폰 A 2,000원 / B 1,000원 / C 5,000원 할인(**C는 30,000원 초과 주문만**).'],
      ['⚠️', '함정 — 쿠폰 조건', '할인이 가장 큰 앱 C 쿠폰은 **30,000원을 넘어야** 사용 가능. 치킨 두 마리는 **딱 30,000원** → 사용 불가.'],
      ['✅', '결론 — 앱 A 29,000원', 'A 28,000+3,000-2,000 = **29,000** / B 32,000-1,000 = 31,000 / C 30,000+2,000 = 32,000. **무료 배달이나 큰 할인이 항상 최저가는 아니다.**'],
    ],
    cards: [
      {
        covers: [1, 2, 3],
        en: 'It is Friday evening. | Minho and his three friends are at Minho’s house. | They are [g:so hungry that] they [r:decide to order] | two fried chickens for dinner.',
        note: '**해석 도움** — 배경: 금요일 저녁, 민호의 집, **치킨 두 마리**(= 30,000원이 될지가 뒤에서 중요해진다).',
        points: [
          ['grammar', '**so + 형용사 + that 주어 + 동사** — {so hungry that they decide ~} "**너무** 배가 고파서 ~하기로 한다". 원인(so ~) → 결과(that ~).'],
          ['grammar', '**decide + to부정사** — {decide to order} "주문하기로 결정하다". decide는 to부정사를 목적어로 취한다(decide ordering ×).'],
          ['grammar', '**비인칭 주어 it** — {It is Friday evening.} 요일·시간·날씨를 말할 때 쓰는 it("그것"으로 해석 ×).'],
        ],
      },
      {
        covers: [4, 5, 6],
        en: 'Minho: Look! | I found a delivery app | [h:offering free delivery]! | [g:Let’s order] from here!',
        note: '**해석 도움** — 민호는 **무료 배달**만 보고 바로 주문하려 한다 — 이야기의 문제 제기.',
        points: [
          ['grammar', '**현재분사의 후치 수식** — {a delivery app offering free delivery} "무료 배달을 **제공하는** 배달 앱"(= an app that offers ~).'],
          ['grammar', '**Let’s + 동사원형** — {Let’s order} "~하자"(제안).'],
          ['vocab', '**offer** — 제공하다. **delivery app** — 배달 앱.'],
        ],
      },
      {
        covers: [7, 8, 9],
        en: 'Jiyun: Wait! | Free delivery [r:doesn’t always mean] the lowest price. | We should check | [h:how much the chicken costs] on other apps.',
        note: '**해석 도움** — 지윤의 8번 문장이 글 전체의 **주제** — 마지막 35번에서 다시 반복된다.',
        points: [
          ['grammar', '**부분부정 not always** — {doesn’t always mean} "**항상** ~을 뜻하는 **것은 아니다**"(전혀 아니다 ×). 그럴 때도 있고 아닐 때도 있다는 뜻.'],
          ['grammar', '**간접의문문 how much + 주어 + 동사** — {check how much the chicken costs} "치킨이 **얼마인지** 확인하다". (how much does the chicken cost ×)'],
          ['vocab', '**cost** — (값이) ~이다, 비용이 들다. 주어 {the chicken} 이 단수라 {costs}.'],
        ],
      },
      {
        covers: [10, 11, 12],
        en: 'Alex: Good idea! | Let’s [r:compare] the prices first. | Minho: App B has free delivery, | so it [g:must be] the cheapest!',
        note: '**해석 도움** — 가격 비교표 등장(치킨 A 14,000 / B 16,000 / C 15,000원). 민호는 **배달비만 보고** B가 가장 싸다고 단정한다.',
        points: [
          ['grammar', '**강한 추측의 must** — {it must be the cheapest} "**틀림없이** 가장 쌀 것이다". 의무(~해야 한다)가 아니라 **추측**의 must.'],
          ['grammar', '**최상급 the + -est** — {the cheapest} "가장 싼". cheap – cheaper – cheapest.'],
          ['reading', '**원인 → 결과 so** — {App B has free delivery, so ~} 민호의 추론. 그러나 B는 **치킨 값이 가장 비싸다**(16,000원) — 추론의 허점.'],
        ],
      },
      {
        covers: [13, 14, 15],
        en: 'Jiyun: [r:Not necessarily]. | We need to find out | [h:how much we’ll actually pay]. | Let’s [g:calculate] the total cost | for two orders of chicken.',
        note: '**해석 도움** — 지윤의 반박: 배달비가 아니라 **실제로 낼 총비용**(치킨 값 × 2 + 배달비 - 쿠폰)을 계산해야 한다.',
        points: [
          ['grammar', '**간접의문문** — {find out how much we’ll actually pay} "우리가 실제로 **얼마를** 낼지 알아내다"(의문사 + 주어 + 동사).'],
          ['vocab', '**Not necessarily** — "꼭 그렇지는 않아"(부분 부정의 대답). 상대 말이 **항상** 맞지는 않다는 뜻.'],
          ['vocab', '**total cost / two orders of chicken** — 총비용 / 치킨 **두 마리 주문**(order 주문, 셀 수 있는 명사).'],
        ],
      },
      {
        covers: [16, 17, 18],
        en: 'Alex: Wow! | App C has [g:the biggest discount]! | We can [r:save] 5,000 won!',
        note: '**해석 도움** — Alex는 **할인 금액**만 본다(C 5,000원 OFF). 그러나 쿠폰에는 **조건**이 붙어 있다.',
        points: [
          ['grammar', '**최상급 the biggest** — big – bigger – **biggest**. 단모음 + 단자음으로 끝나면 자음을 겹친다.'],
          ['vocab', '**discount / save** — 할인 / (돈을) 아끼다. 같은 save가 "구하다"의 뜻도 있다.'],
          ['reading', '**인물별 판단 기준** — 민호는 **배달비**, Alex는 **할인액**, 지윤은 **총액**을 본다. 지윤의 기준이 정답에 이른다.'],
        ],
      },
      {
        covers: [19, 20, 21],
        en: 'Jiyun: Wait a minute. | Look at the small letters under the coupon. | It can only [g:be used] | for orders [r:over 30,000 won].',
        note: '**해석 도움** — 쿠폰 조건(Coupon Condition): A·B는 **조건 없음**, C는 **30,000원 초과 주문만**.',
        points: [
          ['grammar', '**조동사 수동태 can be + p.p.** — {can only be used} "~에만 **사용될 수 있다**". 주어 {It}(= 쿠폰)은 사용하는 게 아니라 **사용되는** 대상.'],
          ['vocab', '**over** — (수량) **~을 넘는**, ~ 초과. 30,000원 **자체는 포함되지 않는다** — 다음 대화의 핵심.'],
          ['vocab', '**small letters** — 작은 글씨(계약서·쿠폰의 **세부 조건**). Wait a minute — 잠깐만.'],
        ],
      },
      {
        covers: [22, 23, 24, 25],
        en: 'Minho: But two orders of chicken [r:cost] [g:exactly] 30,000 won. | Can we use the coupon? | Jiyun: No, we can’t. | We [g:have to] spend [h:more than 30,000 won].',
        note: '**해석 도움** — 앱 C 치킨 15,000 × 2 = **딱 30,000원** → **초과가 아니라서** 쿠폰 사용 불가.',
        points: [
          ['grammar', '**have to + 동사원형** — {have to spend} "써야 한다"(= must). 부정 {don’t have to} 는 "~할 필요 없다".'],
          ['vocab', '**more than 30,000 won = over 30,000 won** — 30,000원 **초과**(30,000원 포함 ×). exactly 30,000 은 해당하지 않는다.'],
          ['vocab', '**spend + 돈** — (돈을) 쓰다. 주어 {two orders}(복수) → 동사 {cost}(costs ×).'],
        ],
      },
      {
        covers: [26, 27, 28],
        en: 'Alex: Oh, then we can’t get the discount! | I [r:wonder] [h:which app is the cheapest] now. | Jiyun: Let’s calculate the [g:final] prices | of all three apps.',
        note: '**해석 도움** — 쿠폰을 못 쓰게 되자 다시 **세 앱의 최종 가격**을 계산한다.',
        points: [
          ['grammar', '**간접의문문 which + 명사가 주어인 경우** — {which app is the cheapest} 의문사구 {which app} 자체가 **주어**라 어순이 그대로다(which app + 동사).'],
          ['vocab', '**wonder + 간접의문문** — "~인지 궁금하다". I wonder which/what/if ~.'],
          ['vocab', '**final price / all three apps** — 최종 가격 / 세 앱 **모두**(all + 수사 + 복수 명사).'],
        ],
      },
      {
        covers: [29, 30, 31, 32],
        en: 'Minho: Great! | [g:App A] is the cheapest! | The total cost is only [g:₩29,000]! | Alex: That’s [r:cheaper than] the other apps!',
        note: '**해석 도움** — 워크시트 빈칸 (A) **App A**, (B) **29,000**. A = 14,000×2 + 3,000 - 2,000 = **29,000** / B = 16,000×2 - 1,000 = 31,000 / C = 15,000×2 + 2,000 = 32,000(쿠폰 ×).',
        points: [
          ['grammar', '**비교급 + than** — {cheaper than the other apps} "다른 앱들**보다** 더 싼". the other + 복수 명사 = 나머지 전부.'],
          ['reading', '**반전** — 배달비가 있는 앱 A가, 무료 배달 B·할인 최대 C보다 **실제로는 가장 싸다**.'],
          ['vocab', '**only** — (금액 앞) 겨우, 단지. 예상보다 **적다**는 느낌을 준다.'],
        ],
      },
      {
        covers: [33, 34, 35],
        en: 'Jiyun: See? | Now we know [h:what to check] | before ordering food online! | Free delivery or a big discount | [r:doesn’t always mean] the lowest price.',
        note: '**해석 도움** — 결론(빈칸 C): 8번 문장을 되받아 **무료 배달이나 큰 할인 = 항상 최저가 ×**. 주문 전 **총액과 조건**을 확인하자는 교훈.',
        points: [
          ['grammar', '**의문사 + to부정사** — {what to check} "**무엇을** 확인해야 할지" = what we should check.'],
          ['grammar', '**전치사 + 동명사** — {before ordering} "주문하기 **전에**". before 뒤 -ing.'],
          ['grammar', '**A or B 주어의 수 일치** — {Free delivery or a big discount doesn’t ~} or로 연결된 주어는 **B에 맞춘다** → 단수 a big discount → {doesn’t}.'],
        ],
      },
    ],
    prompt: `Photorealistic food photograph, wide banner composition. A cozy wooden living room table with two open takeout boxes of crispy golden fried chicken, a smartphone lying face-down beside them, a small paper receipt roll and a pocket calculator, a few paper napkins and a bottle of soda, warm homey dinner mood, brightly lit. ${LIGHT}, golden chicken brown, warm wood and soft cream white. ${NO}, screen content, menu, price tag, pizza, burger, restaurant, delivery scooter --ar 16:5 --v 8.1 --style raw`,
  },
];

let off = 0;
for (const c of chapters) {
  for (const card of c.cards) card.covers = card.covers.map(n => n - off);
  writeChapter('MR8', SOURCE, c);
  off += SOURCE.find(x => x.no === c.no).sentences.length;
}
