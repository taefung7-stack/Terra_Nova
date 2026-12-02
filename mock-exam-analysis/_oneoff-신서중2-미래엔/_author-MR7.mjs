/* 신서중2 미래엔 Lesson 7-⑦ More Reading — How Do Animals Survive the Heat? 본문분석 저작
 * 실행: node _author-MR7.mjs  → data/MR7/1.json
 * 해석은 워크시트에 없어 새로 썼다(워크시트 각주 어휘 뜻과 맞춤).
 * 워크시트 1번(제목 4지선다, 정답 ③)을 그대로 옮기고 verify 규격(5지)에 맞춰 ⑤를 하나 보탰다
 * (hide_answer 라 인쇄되지 않는다). 워크시트 2번 T/F 는 카드 note·points 에 반영했다.
 * ⚠️ 낫표·꺾쇠 괄호는 PDF 빈칸 렌더 — 일반 괄호로 쓴다. */
import { writeChapter } from './_author.mjs';
import { SOURCE } from './_SOURCE-MR7.js';

const LIGHT = 'natural soft diffused daylight, bright hazy sky, high-key exposure, low contrast, true-to-life color, sharp focus';
const NO = '--no people, person, face, hands, text, letters, words, numbers, signage, logo, watermark, golden hour, sunset, dramatic lighting, neon, night, heavy shadows, dark moody grading';

const chapters = [
  {
    no: 1, type: '제목', answer: 3,
    question: '다음 글의 제목으로 가장 적절한 것은?',
    summary: '덥고 건조한 곳에서 살아남는 저마다의 비밀을 가진 생물들을 소개하는 글이에요. 낙타는 혹에 저장한 지방으로 에너지를 얻고 긴 속눈썹으로 모래바람에서 눈을 보호해요. 캥거루쥐는 먹는 씨앗에서 물을 얻고, 낮에는 시원한 땅속 집에 머물다 밤에 나와 뜨거운 햇볕을 피해요. 사와로 선인장은 굵은 줄기에 빗물을 저장하고, 날카로운 가시로 몸을 지키며, 땅 가까이 퍼진 뿌리로 비가 온 뒤 물을 재빨리 흡수해요.',
    mainIdea: 'Camels, kangaroo rats, and the saguaro cactus each have special features that help them survive in hot, dry deserts.',
    titleEn: 'Amazing Secrets of Surviving in the Desert',
    ko: [
      '덥고 건조한 곳에서 살아남기 위한 자신만의 비밀을 가진 놀라운 동물들이 있어요.',
      '먼저, 뜨거운 사막에 사는 낙타를 살펴보세요.',
      '낙타는 물을 마시지 않고 오랜 시간을 지낼 수 있어요.',
      '낙타의 혹은 물이 아니라 지방으로 가득 차 있어요!',
      '그 지방은 먹이를 찾기 힘들 때 낙타에게 에너지를 줘요.',
      '낙타는 또한 날리는 모래로부터 눈을 보호하는 긴 속눈썹을 가지고 있어요.',
      '낙타의 특별한 몸은 너무 건조해서 많은 동물들이 살 수 없는 곳에서 낙타가 살아남도록 도와줘요.',
      '또한, 캥거루쥐가 있어요.',
      '이 작은 동물들은 물을 찾기 어려운 건조한 사막에 살아요.',
      '그들은 자신이 먹는 씨앗에서 물을 얻어요.',
      '그들은 또한 더운 낮 동안 시원한 땅속 집에 머물러요.',
      '그들은 밤에 밖으로 나오기 때문에 타는 듯한 햇볕의 열기를 피해요.',
      '이 영리한 동물들은 물이 아주 적은 곳에서도 살아남을 수 있어요.',
      '마지막으로, 식물은 뜨거운 사막에서 어떻게 살아남을까요?',
      '사와로 선인장을 만나 보세요.',
      '그것의 굵은 초록색 줄기는 비 오는 날 동안 모은 물을 저장해요.',
      '그것은 날카로운 가시로 덮여 있기 때문에 배고픈 동물들로부터 자신을 보호할 수 있어요.',
      '그것의 뿌리는 땅 가까이에 넓게 퍼져 있어서 잠깐 비가 온 뒤에 재빨리 물을 흡수해요.',
      '그 선인장은 매우 놀라운 특징을 가지고 있어서 식물이 거의 자랄 수 없는 덥고 건조한 곳에서도 살 수 있어요.',
    ],
    choices: [
      ['Animals That Live Together in the Desert', '사막 생물들이 **함께 사는 모습**은 나오지 않는다. 낙타·캥거루쥐·선인장을 **각각** 소개할 뿐이다.'],
      ['Different Ways to Find Food in the Desert', '**먹이 찾기**가 아니라 **더위·건조함 속에서 살아남는 방법**(물·에너지·보호)이 중심이다.'],
      ['Amazing Secrets of Surviving in the Desert', '첫 문장 {amazing animals that have their own secrets to survive} 를 그대로 담은 제목. 세 생물의 **생존 비밀**을 모두 아우른다. **정답**.'],
      ['The Problems of Living with Desert Animals', '사막 동물과 **함께 살 때의 문제점**은 전혀 다루지 않는다.'],
      ['Why Plants Cannot Grow in the Desert', '마지막 문단은 오히려 선인장이 사막에서 **어떻게 살아남는지**를 설명한다. 글의 일부(식물)만 다루면서 내용도 반대다.'],
    ],
    vocab: [
      'survive|동|살아남다, 생존하다|live through|die 죽다|survival 생존(명)',
      'desert|명|사막|wasteland|—|deserted 버려진, 사람이 없는',
      'hump|명|(낙타의) 혹|—|—|—',
      'be filled with|숙|~으로 가득 차 있다|be full of|be empty 비어 있다|fill 채우다',
      'energy|명|에너지, 힘|power|—|energetic 활기찬',
      'eyelash|명|속눈썹|lash|—|eyelid 눈꺼풀',
      'protect|동|보호하다|guard, defend|attack 공격하다|protection 보호(명)',
      'kangaroo rat|명|캥거루쥐|—|—|—',
      'seed|명|씨앗|—|—|—',
      'underground|형|지하의, 땅속의|—|aboveground 지상의|ground 땅',
      'avoid|동|피하다|stay away from|face 맞서다|avoidance 회피(명)',
      'saguaro cactus|명|사와로 선인장|—|—|cacti / cactuses 복수형',
      'stem|명|(식물의) 줄기|stalk|—|—',
      'spine|명|가시; 척추|thorn|—|spiny 가시가 많은',
      'spread out|숙|넓게 퍼지다|stretch out|—|spread-spread-spread',
      'take in|숙|흡수하다, 받아들이다|absorb|give off 내뿜다|—',
      'feature|명|특징, 특색|characteristic|—|feature 특징으로 하다(동)',
    ],
    flow: [
      ['🌵', '도입 — 더위 속 생존의 비밀', '덥고 건조한 곳에서 **살아남는 자신만의 비밀**을 가진 생물들이 있다 — 세 가지 예를 차례로(First / Also / Finally) 소개한다.'],
      ['🐪', '예시1 — 낙타', '혹 속 **지방**(물 ×)이 먹이가 없을 때 **에너지**가 되고, **긴 속눈썹**이 날리는 모래로부터 눈을 지킨다.'],
      ['🐭', '예시2 — 캥거루쥐', '먹는 **씨앗에서 물**을 얻고, 낮에는 **시원한 땅속 집**에 있다가 **밤에** 나와 뜨거운 햇볕을 피한다.'],
      ['🌱', '예시3 — 사와로 선인장', '**굵은 줄기**에 빗물 저장, **날카로운 가시**로 몸 보호, 땅 가까이 **퍼진 뿌리**로 짧은 비 뒤 물을 재빨리 흡수한다.'],
    ],
    cards: [
      {
        covers: [1],
        en: 'There are some [g:amazing] animals | [h:that have their own secrets] | [r:to survive] in hot, dry places.',
        note: '**해석 도움** — 글 전체의 주제문. {their own secrets to survive}(살아남기 위한 자신만의 비밀)가 이어질 세 예시의 공통점이다.',
        points: [
          ['grammar', '**주격 관계대명사 that** — {animals that have ~} "~을 가진 동물들". 선행사 {animals} 가 복수라 동사도 {have}.'],
          ['grammar', '**to부정사의 형용사적 용법** — {secrets to survive} "살아남기 **위한** 비밀". to부정사가 앞의 명사 {secrets} 를 꾸민다.'],
          ['vocab', '**amazing** — "놀라운"(현재분사형 형용사). 대상이 놀라움을 **주는** 쪽일 때 -ing.'],
        ],
      },
      {
        covers: [2, 3],
        en: 'First, [g:take a look at] camels | [h:living in the hot desert]. | Camels can go a long time | [r:without drinking] water.',
        note: '**해석 도움** — 첫 번째 예시 **낙타** 등장. 물을 마시지 않고 오래 견딘다는 것이 낙타의 대표 특징.',
        points: [
          ['grammar', '**현재분사의 후치 수식** — {camels living in the hot desert} "뜨거운 사막에 **사는** 낙타". 분사구가 길면 명사 **뒤**에서 꾸민다(= camels that live ~).'],
          ['grammar', '**전치사 + 동명사** — {without drinking} "마시지 **않고**". 전치사 뒤에는 동사원형이 아니라 -ing.'],
          ['vocab', '**take a look at / go a long time** — ~을 살펴보다 / 오랫동안 지내다(버티다).'],
        ],
      },
      {
        covers: [4, 5],
        en: 'Their humps [g:are filled with] fat, | not water! | The fat gives them energy | [h:when food is hard] [r:to find].',
        note: '**해석 도움** — 흔한 오해 바로잡기: 혹 속에는 **물이 아니라 지방**. (워크시트 T/F 1번 — "혹에 물을 저장" → **F**, water가 아니라 fat)',
        points: [
          ['grammar', '**be filled with** — "~으로 가득 차 있다"(수동태). 행위자가 아니라 **내용물**을 {with} 로 나타낸다.'],
          ['grammar', '**4형식 give + 간접목적어 + 직접목적어** — {gives them energy} "그들에게 에너지를 준다" = gives energy **to** them.'],
          ['grammar', '**형용사 + to부정사(부사적 용법)** — {hard to find} "찾기 어려운". to부정사가 형용사 {hard} 의 뜻을 한정한다.'],
        ],
      },
      {
        covers: [6, 7],
        en: 'Camels also have long eyelashes | [h:protecting their eyes] [r:from blowing sand]. | Their special bodies [g:help them survive] | in a place [h:which is so dry] | [r:that many animals cannot live there].',
        note: '**해석 도움** — 낙타의 두 번째 비밀 **긴 속눈썹**. 7번은 낙타 문단의 정리 — 특별한 몸 덕분에 **다른 동물은 못 사는 곳**에서도 산다.',
        points: [
          ['grammar', '**현재분사 후치 수식 + protect A from B** — {eyelashes protecting their eyes from blowing sand} "날리는 모래**로부터** 눈을 **보호하는** 속눈썹". {blowing} 도 {sand} 를 꾸미는 현재분사.'],
          ['grammar', '**help + 목적어 + 동사원형** — {help them survive} "그들이 살아남도록 돕다"(to survive 도 가능).'],
          ['grammar', '**so + 형용사 + that 주어 cannot ~** — {so dry that many animals cannot live there} "**너무** 건조해서 많은 동물이 살 수 **없는**". {which} 는 {a place} 를 꾸미는 **주격 관계대명사**.'],
        ],
      },
      {
        covers: [8, 9, 10],
        en: 'Also, there are kangaroo rats. | These small animals live in dry deserts | [g:in which] finding water is difficult. | They get water from the seeds | [h:they eat].',
        note: '**해석 도움** — 두 번째 예시 **캥거루쥐**. 물을 마시는 대신 **먹는 씨앗에서** 물을 얻는다.',
        points: [
          ['grammar', '**전치사 + 관계대명사 in which** — {deserts in which finding water is difficult} = deserts **where** ~. {which} 앞의 {in} 은 "사막 **안에서**"의 in. (in that ×)'],
          ['grammar', '**동명사 주어** — {finding water is difficult} "물을 **찾는 것은** 어렵다". 동명사 주어는 **단수** 취급 → {is}.'],
          ['grammar', '**목적격 관계대명사 생략** — {the seeds (that/which) they eat} "그들이 먹는 씨앗". 뒤에 {eat} 의 목적어가 빠져 있다.'],
        ],
      },
      {
        covers: [11, 12, 13],
        en: 'They also stay in cool [r:underground] homes | during the hot day. | [g:Because they come out at night], | they [r:avoid] the [h:burning] heat of the sun. | These smart animals can survive | in places with very little water.',
        note: '**해석 도움** — 낮엔 땅속, **밤에 활동** → 뜨거운 햇볕을 피한다. (워크시트 T/F 2번 — "캥거루쥐는 밤에 활동해 뜨거운 해를 피한다" → **T**)',
        points: [
          ['grammar', '**이유의 접속사 because** — {Because they come out at night} "밤에 나오기 **때문에**". because + **주어 + 동사**(절) / because of + 명사(구).'],
          ['grammar', '**during + 명사** — {during the hot day} "더운 낮 **동안**". during 뒤에는 기간을 나타내는 **명사**(while 뒤에는 절).'],
          ['vocab', '**burning / very little** — 타는 듯한(현재분사) / 아주 **적은**(셀 수 없는 명사 water 앞 — few ×). (워크시트 T/F 4번 — 사막 동물은 매일 물을 마시지 않아도 살 수 있다 → **T**)'],
        ],
      },
      {
        covers: [14, 15, 16],
        en: 'Finally, [h:how do plants survive] in the hot desert? | Meet the saguaro cactus. | Its thick, green [r:stem] [g:stores] water | [h:collected during rainy days].',
        note: '**해석 도움** — 세 번째 예시는 동물이 아닌 **식물**: 사와로 선인장. 첫 번째 비밀은 **줄기에 물 저장**.',
        points: [
          ['grammar', '**과거분사의 후치 수식** — {water collected during rainy days} "비 오는 날 동안 **모아진** 물". 물은 모으는 것이 아니라 **모아지는** 대상 → 과거분사(수동).'],
          ['grammar', '**주어-동사 수 일치** — 주어 {Its thick, green stem}(단수) → 동사 {stores}. 형용사 두 개를 쉼표로 나란히 썼다.'],
          ['reading', '**Finally** — First(낙타) → Also(캥거루쥐) → **Finally**(선인장). 순서를 나타내는 연결어로 글의 구조를 잡는다.'],
        ],
      },
      {
        covers: [17],
        en: '[g:Because it is covered with] sharp [r:spines], | it can [h:protect itself from] hungry animals.',
        note: '**해석 도움** — 두 번째 비밀 **가시** = 배고픈 동물로부터의 **보호**. 물 흡수와는 관계없다. (워크시트 T/F 3번 — "날카로운 가시가 땅에서 물을 흡수" → **F**, 물을 흡수하는 건 **roots**)',
        points: [
          ['grammar', '**be covered with** — "~으로 덮여 있다"(수동태). {by} 가 아니라 {with} 를 쓰는 관용 표현.'],
          ['grammar', '**재귀대명사 itself** — {protect itself} 주어({it} = 선인장)와 목적어가 **같은 대상**일 때 재귀대명사(protect it ×).'],
          ['vocab', '**spine** — 가시(척추라는 뜻도 있음). **protect A from B** — B로부터 A를 보호하다.'],
        ],
      },
      {
        covers: [18, 19],
        en: 'Its roots [r:spread out] near the ground | and quickly [r:take in] water | after a short rain. | The cactus has [g:such amazing features] | [g:that] it can live in a hot and dry place | [h:in which few plants can grow].',
        note: '**해석 도움** — 세 번째 비밀 **얕고 넓게 퍼진 뿌리** → 짧은 비에도 물을 재빨리 흡수. 19번은 선인장 문단의 결론.',
        points: [
          ['grammar', '**such + (a) + 형용사 + 명사 + that ~** — {such amazing features that it can live ~} "**매우** 놀라운 특징을 가져서 ~할 수 있다". so 뒤엔 형용사, such 뒤엔 **(형용사+)명사**.'],
          ['grammar', '**전치사 + 관계대명사** — {a place in which few plants can grow} = a place **where** ~ "식물이 거의 자랄 수 없는 곳".'],
          ['vocab', '**spread out / take in / few** — 넓게 퍼지다 / 흡수하다 / 거의 **없는**(셀 수 있는 복수 명사 앞, 부정의 뜻 — a few "조금 있는"과 구별).'],
        ],
      },
    ],
    prompt: `Photorealistic nature photograph, wide banner composition. A vast bright desert landscape: on the left a single camel with one large hump standing on soft golden sand dunes, in the center a tall green saguaro cactus with thick upward-reaching arms covered in fine spines, small dry desert shrubs and pebbles scattered on the sandy ground, distant hazy mountains on the horizon. ${LIGHT}, warm sand beige, cactus green and pale blue sky. ${NO}, buildings, road, car, snow, ice, ocean --ar 16:5 --v 8.1 --style raw`,
  },
];

let off = 0;
for (const c of chapters) {
  for (const card of c.cards) card.covers = card.covers.map(n => n - off);
  writeChapter('MR7', SOURCE, c);
  off += SOURCE.find(x => x.no === c.no).sentences.length;
}
