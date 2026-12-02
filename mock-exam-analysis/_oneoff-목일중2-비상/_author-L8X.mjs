/* 목일중2 비상(황종배) Lesson 8 Extra Reading · Honey Bees — 본문분석 저작
 * 실행: node _author-L8X.mjs  → data/L8X/{1,2}.json
 * 프린트 필기(간접의문문 why · keep -ing · 목적의 to부정사 · 주격 관계대명사 that/who · help + 목적어 + 동사원형 ·
 * be p.p.(is stung) · as quickly as possible · stop A from B · 가주어 it/진주어 to · 조건 부사절 현재시제 · 단어표 뜻)를
 * 문장 카드에 [수업 필기] 로 반영했다. 프린트에 문제가 없어 type/choices 는 분석지 형식용(hide_answer 라 인쇄 안 됨).
 * 해석은 프린트에 없어 새로 썼다. ⚠️ 낫표(「 」)는 PDF 빈칸 렌더 — 쓰지 말 것. */
import { writeChapter } from './_author.mjs';
import { SOURCE } from './_SOURCE-L8X.js';

const EXAM = '목일중 2학년 · 비상(황종배) Extra Reading';
const STYLE = 'cinematic editorial illustration blended with painterly 3D rendering, bright vivid high-key daylight, cheerful airy mood, crisp clean composition, wide banner composition with the subject centered';
const NO = '--no text, letters, words, numbers, logos, labels, watermark, signature, people, person, faces, hands, needles, syringes, blood, dark mood, gloom, fog, night, muted colors';

const chapters = [
  /* ── Ch1 벌침의 원리 ─────────────────────────── */
  {
    no: 1, exam: EXAM, type: '주제', answer: 2,
    question: '다음 글의 주제로 가장 적절한 것은?',
    summary: '호주 맥쿼리 대학의 과학자들이 꿀벌에 대한 흥미로운 사실을 발견했어요. 벌침은 벌의 몸에서 떨어져 나온 뒤에도 사람의 피부 속으로 계속 독을 넣는데, 고속 카메라로 촬영해 보니 길이가 2밀리미터밖에 안 되는 침이 펌프처럼 작동하고 있었어요. 앞뒤로 움직이는 작은 두 부분이 침을 피부 깊숙이 밀어 넣어 독이 계속 흐르게 한대요. 연구 책임자는 이 독특한 구조가 사람에게 약을 넣어 주는 작은 펌프를 만드는 데 도움이 되기를 바라요.',
    mainIdea: 'A bee’s stinger works like a tiny pump that keeps pushing venom into the skin, and this design may help companies make tiny medicine pumps.',
    titleEn: 'The Tiny Pump in a Bee’s Stinger',
    ko: [
      '호주 맥쿼리 대학의 과학자들이 꿀벌에 대한 흥미로운 발견을 했다.',
      '과학자들은 벌의 침이 벌의 몸에서 떨어져 나온 후에도 왜 사람의 피부 속으로 계속 독을 넣는지 알아냈다.',
      '과학자들은 그 작은 침을 촬영하기 위해 고속 카메라를 사용했다.',
      '그 침의 길이는 겨우 2밀리미터이다.',
      '영상은 그 침이 펌프처럼 작동한다는 것을 보여 주었다.',
      '그것에는 앞뒤로 움직이는 작은 두 부분이 있다.',
      '이 부분들은 독이 계속 흐르도록 돕기 위해 침을 사람의 피부 속으로 더 깊이 밀어 넣는다.',
      '연구 책임자는 그 펌프의 구조가 “독특하다”고 말했다.',
      '그녀는 자신의 발견이 회사들이 사람들에게 약을 넣어 줄 수 있는 작은 펌프를 만드는 데 도움이 되기를 바란다.',
    ],
    choices: [
      ['벌이 꽃에서 꿀을 모으는 방법', '꿀을 모으는 이야기는 없다.'],
      ['벌침이 펌프처럼 독을 계속 넣는 원리와 그 활용 가능성', '고속 카메라로 밝힌 **펌프 같은 침**과 **약 펌프**로의 활용 — **정답**.'],
      ['고속 카메라가 발명된 과정', '카메라는 연구에 쓴 **도구**일 뿐이다.'],
      ['벌에 쏘였을 때의 응급 처치', '응급 처치는 **다음 문단**(Ch2)의 내용이다.'],
      ['호주 대학들의 과학 교육', '대학은 연구자의 **소속**일 뿐이다.'],
    ],
    vocab: [
      'scientist|명|과학자|researcher|—|science 과학',
      'exciting|형|흥미진진한, 신나는|thrilling|boring 지루한|excite 흥분시키다',
      'discovery|명|발견|finding|—|discover 발견하다',
      'find out|숙|알아내다|discover, learn|—|—',
      'stinger|명|(벌의) 침|sting|—|sting 쏘다',
      'venom|명|(동물의) 독|poison|antidote 해독제|venomous 독이 있는',
      'film|동|촬영하다|record, shoot|—|film 영화(명)',
      'millimetre|명|밀리미터(mm)|—|—|미국식 millimeter',
      'pump|명|펌프|—|—|pump 퍼 올리다(동)',
      'backwards and forwards|숙|앞뒤로|back and forth|—|—',
      'flow|동|흐르다|run, stream|stop 멈추다|flowing 흐르는',
      'lead researcher|명|연구 책임자|head scientist|—|research 연구',
      'design|명|설계, 구조|structure|—|designer 디자이너',
      'unique|형|독특한, 유일한|special, one of a kind|common 흔한|uniquely 독특하게',
      'medicine|명|약|drug|—|medical 의학의',
    ],
    flow: [
      ['🔬', '발견 — 맥쿼리 대학 연구', '호주 과학자들이 벌침이 몸에서 떨어진 **뒤에도 왜 독을 계속 넣는지** 알아냈다.'],
      ['🎥', '방법 — 고속 카메라', '길이 **2mm**의 작은 침을 **고속 카메라**로 촬영했다.'],
      ['⚙️', '원리 — 펌프처럼', '침은 **펌프처럼** 작동한다. **앞뒤로 움직이는 두 부분**이 침을 더 깊이 밀어 넣어 **독이 계속 흐르게** 한다.'],
      ['💊', '활용 — 약 펌프', '연구 책임자는 이 **독특한** 구조가 사람에게 **약을 넣는 작은 펌프** 개발에 도움이 되기를 바란다.'],
    ],
    cards: [
      {
        covers: [1],
        en: '[h:Scientists] from Macquarie University in Australia | [g:have made] an [r:exciting] discovery | about honey bees.',
        note: '**해석 도움** — 호주 맥쿼리 대학의 과학자들이 **꿀벌**에 대한 **흥미로운 발견을 했다** — 글의 화제 제시.',
        points: [
          ['grammar', '**[수업 필기] exciting — 현재분사(감정을 주는)** — 필기: 과거분사 {excited} = 감정을 **느끼는**, 현재분사 {exciting} = 감정을 **주는**. 발견이 흥미를 **주므로** {an exciting discovery}.'],
          ['grammar', '**현재완료 have made** — 과거에 한 발견의 결과가 지금까지 이어진다. 주어 {Scientists}(복수) → {have}.'],
          ['vocab', '**[수업 필기] honey bee = 꿀벌 / make a discovery** — "발견을 하다"(= discover).'],
        ],
      },
      {
        covers: [2],
        en: 'The scientists [g:found out] | [r:why a bee’s stinger keeps putting venom] into a person’s skin | [r:after] it leaves the bee’s body.',
        note: '**해석 도움** — 과학자들은 벌침이 벌의 몸에서 **떨어져 나온 뒤에도** 왜 사람 피부 속으로 **계속 독을 넣는지** 알아냈다. {it} = a bee’s stinger.',
        points: [
          ['grammar', '**[수업 필기] 간접의문문 why + 주어 + 동사** — 괄호 친 {why a bee’s stinger keeps putting venom …} 이 {found out} 의 **목적어**. 의문문 어순({why does … keep}) 이 아니다.'],
          ['grammar', '**[수업 필기] keep + -ing = 계속 ~하다** — {keeps putting venom} "계속 독을 넣다". {keep to put} (×). 주어 {a bee’s stinger}(단수) → {keeps}.'],
          ['vocab', '**[수업 필기] stinger = 침 / venom = 독** — 단어표: {stinger} 침, 찌르는 것 / {venom} 독. {after it leaves} 의 {after} 는 접속사(주어 + 동사).'],
        ],
      },
      {
        covers: [3, 4],
        en: 'The scientists used high-speed cameras | [r:to film] the tiny stinger. | The stinger is only two millimetres long.',
        note: '**해석 도움** — 그 작은 침을 **촬영하기 위해** 고속 카메라를 썼다. 침의 길이는 **겨우 2밀리미터**다.',
        points: [
          ['grammar', '**[수업 필기] to V — 부사적 용법(~하기 위해서)** — {to film the tiny stinger} 는 카메라를 쓴 **목적**. = {in order to film}.'],
          ['vocab', '**[수업 필기] high-speed = 고속의** — {high-speed cameras} 아주 빠른 움직임을 느리게 볼 수 있는 카메라. {film} 은 여기서 동사 "촬영하다".'],
          ['grammar', '**숫자 + 단위 + 형용사** — {two millimetres long} "길이가 2밀리미터인". {millimetres} 는 영국식 철자(미국식 millimeters).'],
        ],
      },
      {
        covers: [5, 6],
        en: 'The video showed [r:that] the stinger works [g:like a pump]. | [h:It] has two small parts | [r:that] move backwards and forwards.',
        note: '**해석 도움** — 영상은 침이 **펌프처럼** 작동한다는 것을 보여 주었다. 침에는 **앞뒤로 움직이는** 작은 두 부분이 있다.',
        points: [
          ['grammar', '**[수업 필기] like a pump = 펌프처럼** — 전치사 {like} "~처럼". {showed that ~} 의 that 은 명사절 접속사.'],
          ['grammar', '**[수업 필기] 주격 관계대명사 that** — {two small parts that move …}: 선행사 {parts}(복수) → {move}. 필기 {It} = **the stinger**.'],
          ['vocab', '**backwards and forwards** — "앞뒤로"(= back and forth). 두 부분이 번갈아 움직이며 침을 밀어 넣는다.'],
        ],
      },
      {
        covers: [7],
        tags: ['title'],
        en: '[h:These parts] [g:push] the stinger deeper into a person’s skin | [r:to help keep the venom flowing].',
        note: '**해석 도움** — 이 부분들이 침을 피부 속으로 **더 깊이** 밀어 넣어 **독이 계속 흐르도록** 돕는다 — 침이 독을 계속 넣는 **이유(핵심 원리)**.',
        points: [
          ['grammar', '**[수업 필기] to V — 부사적 용법** — {to help …} "돕기 위해"(목적). {help (to) + 동사원형}: help 뒤의 to 는 생략할 수 있어 {help keep}.'],
          ['grammar', '**[수업 필기] keep + 목적어 + -ing = 목적어를 ~하도록 계속 유지하다** — {keep the venom flowing} "독이 **계속 흐르게** 하다". 앞 문장의 {keep -ing}(계속 ~하다)와 구별.'],
          ['vocab', '**deeper / flowing** — {deep} 의 비교급 "더 깊이" / 단어표 {flowing} 흐르는(moving in a steady way).'],
        ],
      },
      {
        covers: [8, 9],
        en: 'The lead researcher said | the design of the pump was “unique”. | She hopes her discovery will [g:help companies make] tiny pumps | [r:that] could give medicine to people.',
        note: '**해석 도움** — 연구 책임자는 펌프 구조가 **“독특하다”**고 했다. 그녀는 이 발견이 **회사들이** 사람에게 약을 넣어 주는 **작은 펌프를 만드는 데** 도움이 되기를 바란다.',
        points: [
          ['grammar', '**[수업 필기] help + 목적어 + 동사원형(또는 to make)** — {help companies make tiny pumps} "회사들이 작은 펌프를 **만들도록** 돕다". {make} 자리에 {to make} 도 가능.'],
          ['grammar', '**[수업 필기] 주격 관계대명사 that** — {tiny pumps that could give medicine to people}: 선행사 {pumps}. {said (that) the design …} 에서는 접속사 that 이 생략됐다.'],
          ['vocab', '**unique / lead researcher** — 단어표 {unique} 특별한·고유의(the only one of its kind) / 연구 책임자. 주어 {the design (of the pump)} 단수 → {was}.'],
        ],
      },
    ],
    prompt: `A single honey bee resting on a bright yellow sunflower in close-up, its small stinger and striped body shown clearly, a tiny glass medical pump device lying on a white lab table in the soft-focus background, theme of nature inspiring science, golden yellow, honey amber and clean white palette, ${STYLE} --ar 16:5 --v 8.1 ${NO}, swarms, beehive crowds`,
  },

  /* ── Ch2 벌에 쏘였을 때 ─────────────────────────── */
  {
    no: 2, exam: EXAM, type: '내용 일치', answer: 4,
    question: '다음 글의 내용과 일치하는 것은?',
    summary: '벌에 쏘이면 매우 아플 수 있어요. 대부분은 통증과 붉어짐, 붓기가 생기지만, 알레르기가 있는 사람에게는 위험할 수 있어요. 심한 반응으로 과민성 쇼크가 오면 얼굴이나 목이 붓거나 숨쉬기가 힘들어질 수 있거든요. 쏘였다면 가능한 한 빨리 침을 빼서 독이 더 들어가지 않게 하고, 비누와 물로 씻은 뒤 얼음주머니를 대면 좋아요. 몸이 좋지 않으면 곧바로 응급 구조대를 불러야 해요.',
    mainIdea: 'A bee sting can be dangerous for people with allergies, so the stinger should be removed quickly and emergency services called if the person feels unwell.',
    titleEn: 'What to Do After a Bee Sting',
    ko: [
      '벌에 쏘이는 것은 매우 아플 수 있다.',
      '대부분의 사람들은 벌에 쏘인 후에 통증, 붉어짐, 그리고 붓기가 생긴다.',
      '하지만 벌에 쏘이는 것은 알레르기가 있는 사람들에게는 위험할 수 있다.',
      '어떤 사람들은 심각한 반응을 보이며 과민성 쇼크에 빠진다.',
      '그들의 얼굴이나 목이 부어오르거나, 숨을 쉬는 데 어려움을 겪을 수 있다.',
      '누군가 벌에 쏘이면, 그들은 가능한 한 빨리 침을 빼내야 한다.',
      '이것은 더 많은 독이 몸속으로 들어가는 것을 막는 데 도움이 될 것이다.',
      '그 사람은 또한 그 부위를 비누와 물로 씻어야 한다.',
      '게다가, 통증과 붓기를 줄이는 데 도움이 되도록 쏘인 곳 위에 얼음주머니를 대는 것은 좋은 생각이다.',
      '그 사람이 몸이 좋지 않다고 느끼면, 누군가가 즉시 응급 구조대에 전화해야 한다.',
    ],
    choices: [
      ['벌에 쏘이면 누구나 과민성 쇼크에 빠진다.', '과민성 쇼크는 **어떤 사람들**(알레르기가 있는 사람)에게 생긴다. 대부분은 통증·붉어짐·붓기.'],
      ['침은 시간이 지난 뒤에 천천히 빼는 것이 좋다.', '{as quickly as possible} — **가능한 한 빨리** 빼야 한다.'],
      ['쏘인 부위에는 따뜻한 물수건을 대야 한다.', '**얼음주머니**({an ice pack})를 대라고 했다.'],
      ['침을 빨리 빼면 더 많은 독이 들어가는 것을 막을 수 있다.', '{This will help to stop more venom from entering their body} — **정답**.'],
      ['몸이 안 좋아도 응급 구조대를 부를 필요는 없다.', '{someone should call emergency services immediately} — **즉시** 불러야 한다.'],
    ],
    vocab: [
      'sting|명|(벌에) 쏘임, 쏘인 상처|bite|—|sting 쏘다(동, sting-stung-stung)',
      'painful|형|아픈, 고통스러운|sore|painless 아프지 않은|pain 통증',
      'redness|명|붉어짐, 발적|—|—|red 빨간',
      'swelling|명|붓기, 부어오른 곳|puffiness|—|swell 붓다',
      'dangerous|형|위험한|risky, harmful|safe 안전한|danger 위험',
      'allergy|명|알레르기|—|—|allergic 알레르기가 있는',
      'reaction|명|(몸의) 반응|response|—|react 반응하다',
      'anaphylactic shock|명|과민성 쇼크(아나필락시스 쇼크)|—|—|—',
      'throat|명|목(구멍)|—|—|—',
      'swell up|숙|부어오르다|puff up|shrink 줄어들다|swelling 붓기',
      'have trouble -ing|숙|~하는 데 어려움을 겪다|have difficulty -ing|—|—',
      'remove|동|없애다, 제거하다, 빼내다|take out|insert 끼워 넣다|removal 제거',
      'enter|동|~에 들어가다|go into|exit 나가다|entrance 입구',
      'in addition|숙|게다가|besides, also|—|add 더하다',
      'reduce|동|줄이다|lessen, decrease|increase 늘리다|reduction 감소',
      'unwell|형|몸이 좋지 않은, 아픈|sick, ill|well 건강한|—',
      'emergency services|명|응급 구조대(구급·소방 등)|—|—|emergency 비상',
      'immediately|부|즉시|right away, at once|later 나중에|immediate 즉각적인',
    ],
    flow: [
      ['🐝', '증상 — 대부분은', '벌에 쏘이면 매우 아프다. 대부분은 **통증·붉어짐·붓기**가 생긴다.'],
      ['⚠️', '위험 — 알레르기가 있으면', '**알레르기**가 있는 사람은 **과민성 쇼크**로 얼굴·목이 붓거나 **숨쉬기 어려울** 수 있다.'],
      ['🩹', '처치 — 침 빼기·씻기·얼음', '**가능한 한 빨리 침을 빼** 독이 더 들어가는 것을 막고, **비누와 물**로 씻고, **얼음주머니**를 댄다.'],
      ['🚑', '응급 — 몸이 안 좋으면', '몸이 좋지 않으면 **즉시 응급 구조대**를 불러야 한다.'],
    ],
    cards: [
      {
        covers: [1, 2],
        en: '[h:A bee sting] [g:can be] very painful. | Most people have pain, redness and swelling | after a sting.',
        note: '**해석 도움** — 벌에 쏘이면 **매우 아플 수 있다**. 대부분은 쏘인 뒤 **통증, 붉어짐, 붓기**가 생긴다 — 일반적인 증상.',
        points: [
          ['grammar', '**조동사 can be + 형용사** — {can be very painful} "매우 아플 **수 있다**"(가능성). 3번 문장 {can be dangerous} 도 같은 구조.'],
          ['vocab', '**[수업 필기] redness = 붉어짐 / swelling = 붓기** — 단어표 {swelling} 붓기, 부어오른 곳(a part of the body becomes bigger than normal). {red}+{-ness} → {redness}.'],
          ['vocab', '**sting (명사)** — "쏘임, 쏘인 상처". 동사 {sting – stung – stung} "쏘다".'],
        ],
      },
      {
        covers: [3, 4],
        en: '[r:However], a sting can be dangerous | for people [r:who] have allergies. | Some people have a serious reaction | and [g:go into] anaphylactic shock.',
        note: '**해석 도움** — **하지만** 알레르기가 있는 사람에게는 **위험할 수 있다**. 어떤 사람들은 심각한 반응을 보이며 **과민성 쇼크**에 빠진다.',
        points: [
          ['grammar', '**[수업 필기] 주격 관계대명사 who** — 동그라미 친 {who}: 선행사 {people}(사람) → {who have allergies} "알레르기가 **있는** 사람들".'],
          ['vocab', '**[수업 필기] allergy = 알레르기 / anaphylactic shock = 과민성 쇼크** — 단어표: 아나필락시스 쇼크, 숨쉬기 어렵게 하고 목숨을 잃을 수도 있는 매우 심각한 반응.'],
          ['reading', '**However 의 역할** — 대부분(통증·붓기) ↔ 알레르기가 있는 사람(**위험**). 이 대조가 뒤의 응급 처치로 이어진다.'],
        ],
      },
      {
        covers: [5],
        en: 'Their face or throat [g:may swell up], | [r:or] they may [g:have trouble breathing].',
        note: '**해석 도움** — 얼굴이나 목이 **부어오르거나**, **숨쉬기가 힘들** 수 있다 — 과민성 쇼크의 증상. {Their} = 심각한 반응을 보이는 사람들.',
        points: [
          ['grammar', '**조동사 may + 동사원형** — {may swell up} "부어오를 **수도 있다**"(추측). {or} 가 두 절을 잇는다.'],
          ['grammar', '**have trouble + -ing** — {have trouble breathing} "숨을 쉬는 데 **어려움을 겪다**"(= have difficulty breathing). {have trouble to breathe} (×).'],
          ['vocab', '**[수업 필기] swell = 붓다** — {swell up} 부어오르다. 명사 {swelling} 붓기.'],
        ],
      },
      {
        covers: [6, 7],
        tags: ['title'],
        en: '[r:If] someone [g:is stung], | they should remove the stinger [r:as quickly as possible]. | This will help to [g:stop] more venom [g:from] entering their body.',
        note: '**해석 도움** — 쏘였다면 **가능한 한 빨리** 침을 빼야 한다. 그러면 **더 많은 독이 몸속에 들어가는 것을 막는** 데 도움이 된다 — 1문단(침이 독을 계속 넣는다)과 연결되는 **핵심 처치**.',
        points: [
          ['grammar', '**[수업 필기] be p.p. (수동태) is stung** — "쏘이다". {sting – stung – stung}. someone 이 **쏘이는** 쪽이라 수동태. {they} 는 someone 을 받는 대명사.'],
          ['grammar', '**[수업 필기] as + 부사 + as possible = 가능한 한 ~하게** — 필기: {= as quickly as they can}. {possible} 자리에 {주어 + can}.'],
          ['grammar', '**[수업 필기] stop A from B(-ing) = A가 B하는 것을 막다** — {stop more venom from entering their body}. from 뒤에는 동명사 {entering}. {help to stop} = {help stop}.'],
        ],
      },
      {
        covers: [8, 9],
        en: 'The person [g:should] also wash the area with soap and water. | In addition, [h:it] is a good idea | [r:to put an ice pack over the sting] | to help reduce pain and swelling.',
        note: '**해석 도움** — 그 부위를 **비누와 물로** 씻어야 한다. **게다가** 쏘인 곳에 **얼음주머니를 대는 것**이 좋은데, 통증과 붓기를 줄이는 데 도움이 된다.',
        points: [
          ['grammar', '**[수업 필기] 가주어 it / 진주어 to부정사** — {it is a good idea to put an ice pack …}: 진짜 주어는 {to put an ice pack over the sting}(필기 대괄호).'],
          ['grammar', '**목적의 to부정사 + help + 동사원형** — {to help reduce pain and swelling} "통증과 붓기를 **줄이는 데 도움이 되도록**". help 뒤 {to} 생략.'],
          ['vocab', '**in addition / reduce / area** — 게다가 / 줄이다 / (쏘인) 부위. {with soap and water} 비누와 물로(수단).'],
        ],
      },
      {
        covers: [10],
        en: '[r:If] the person [g:feels] unwell, | someone [g:should] call emergency services immediately.',
        note: '**해석 도움** — 몸이 **좋지 않다고 느끼면**, 누군가 **즉시 응급 구조대**에 전화해야 한다 — 마지막 단계.',
        points: [
          ['grammar', '**[수업 필기] 조건의 부사절 — 현재시제** — {If the person feels unwell}: 미래의 일이라도 **현재시제**로 쓴다({will feel} ×). 필기 "현재시제" 물결 밑줄.'],
          ['grammar', '**[수업 필기] 조동사 should + 동사원형** — {should call} "~해야 한다"(의무·충고). {feel + 형용사}: {feels unwell}(부사 × ).'],
          ['vocab', '**[수업 필기] unwell / emergency** — 단어표 {unwell} 몸이 편치 않은, 아픈(feeling sick or ill) / {emergency} 비상(즉각적인 행동이 필요한 위험한 상황). {immediately} 즉시.'],
        ],
      },
    ],
    prompt: `A tidy first-aid scene on a sunny garden patio table: a small blue ice pack, a bar of soap beside a bowl of clear water, a soft towel and a white first-aid box, one honey bee resting on a nearby lavender flower in the background, calm and safe mood of caring for a bee sting, fresh sky blue, lavender and clean white palette, ${STYLE} --ar 16:5 --v 8.1 ${NO}, swarms, beehives`,
  },
];

for (const c of chapters) writeChapter('L8X', SOURCE, c);
