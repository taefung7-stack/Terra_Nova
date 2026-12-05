/* 봉영여중2 — 2학년 2학기 기말고사 추가 독해 자료 1 (Frictionmaxxing) 저작 데이터
 * 실행: node _author-EX2.mjs → data/EX2/1.json. JSON 은 직접 고치지 말 것.
 * 사진 속 수업 필기(박스·동그라미·물결·O.C/동S 표시·여백 뜻)를 문장 카드에 **[수업 필기]** 로 녹였다.
 * 원본 프린트에 문제가 없어 type/choices 는 분석지 형식용으로 새로 붙였다(hide_answer 라 인쇄 안 됨). */
import { writeChapter } from './_author.mjs';
import { SOURCE } from './_SOURCE-EX2.js';
import { LIGHT, NO } from './_author-EX-1.mjs';

const EXAM = '봉영여중 2학년 · 2학기 기말 추가 독해';

const chapters = [
  {
    no: 1, exam: EXAM, type: '주제', answer: 2,
    question: '다음 글의 주제로 가장 적절한 것은?',
    summary: '오늘날 기술 덕분에 클릭 몇 번이면 음식 주문도, 정보 검색도, 문제 해결도 할 수 있어요. 그런데 편한 생활에 익숙해지면 작은 문제도 다루기 어렵게 느껴져요. 그래서 일상에서 일부러 작은 어려움을 택하는 프릭션맥싱이 주목받아요. AI 대신 스스로 답을 찾고, 휴대폰 없이 산책하고, 엘리베이터 대신 계단을 이용하는 식이죠. 운동이 몸을 튼튼하게 하듯 작은 도전이 마음을 단단하게 해요. 물론 지나친 스트레스는 해로우니 균형이 중요해요.',
    mainIdea: 'Choosing small difficulties in everyday life, in a healthy balance, can make us mentally stronger and help us grow.',
    titleEn: 'Frictionmaxxing: Growing Stronger Through Small Difficulties',
    ko: [
      '오늘날 현대 기술은 우리의 삶을 그 어느 때보다 더 쉽고 더 편안하게 만든다.',
      '우리는 클릭 몇 번만으로 음식을 주문하고, 정보를 찾고, 문제를 해결할 수 있다.',
      '그러나 우리가 편안한 생활 방식에 익숙해짐에 따라, 작은 문제조차 다루기 어렵게 느껴질 수 있다.',
      '어떤 전문가들은 약간의 스트레스를 경험하는 것이 실제로 우리를 더 강하게 만들 수 있다고 말한다.',
      '이 생각은 프릭션맥싱과 관련이 있는데, 그것은 일상생활에서 작은 어려움을 경험하는 것을 선택하는 것을 의미한다.',
      '예를 들어, 모든 문제를 해결하기 위해 AI를 사용하는 대신, 우리는 스스로 답을 찾으려고 노력할 수 있다.',
      '우리는 또한 휴대폰 없이 산책을 하거나 엘리베이터 대신 계단을 이용할 수 있다.',
      '규칙적인 운동이 우리 몸을 더 강하게 만드는 것처럼, 작은 도전을 다루는 것은 우리가 정신적으로 더 강해지도록 도울 수 있다.',
      '물론 너무 많은 스트레스는 우리의 건강을 해칠 수 있으므로, 건강한 균형을 찾는 것이 중요하다.',
      '결국, 어려움에 맞서는 법을 배우는 것은 우리가 성장하도록 도울 수 있다.',
    ],
    choices: [
      ['현대 기술이 생활을 편리하게 만든 과정', '편리한 기술은 글의 **출발점(배경)**일 뿐이다.'],
      ['일상의 작은 어려움을 택해 강해지는 방법', '프릭션맥싱 = 작은 어려움을 **일부러 택해** 정신적으로 강해지기 — **정답**.'],
      ['AI를 학습에 활용하는 올바른 방법', 'AI 는 **쓰지 않는** 예시로만 나온다.'],
      ['규칙적인 운동이 건강에 주는 이점', '운동은 **비유(Just as ~)**로 쓰였을 뿐이다.'],
      ['스트레스를 완전히 없애야 하는 이유', '오히려 **약간의 스트레스**는 도움이 된다고 말한다.'],
    ],
    vocab: [
      'modern|형|현대의|contemporary|ancient 고대의|modernize 현대화하다',
      'technology|명|기술|—|—|technological 기술의',
      'comfortable|형|편안한|cozy, easy|uncomfortable 불편한|comfort 편안함',
      'get used to|숙|~에 익숙해지다|become accustomed to|—|be used to ~에 익숙하다',
      'lifestyle|명|생활 방식|way of life|—|—',
      'handle|동|다루다, 처리하다|deal with, manage|—|handling 처리',
      'expert|명|전문가|specialist|beginner 초보자|expertise 전문 지식',
      'suggest|동|제안하다, (~라고) 말하다|propose|—|suggestion 제안',
      'be related to|숙|~와 관련이 있다|be connected to|—|relation 관계',
      'frictionmaxxing|명|프릭션맥싱(일부러 불편함을 택하는 생활 방식)|—|—|friction 마찰 + maxxing 극대화',
      'difficulty|명|어려움|hardship, trouble|ease 쉬움|difficult 어려운',
      'instead of|숙|~ 대신에|in place of|—|instead 대신에(부)',
      'on one’s own|숙|혼자서, 스스로|by oneself, alone|—|—',
      'regular|형|규칙적인|routine|irregular 불규칙한|regularly 규칙적으로',
      'deal with|숙|~을 다루다, 처리하다|handle, cope with|avoid 피하다|deal – dealt – dealt',
      'challenge|명|도전, 어려운 일|difficulty, test|—|challenging 도전적인',
      'mentally|부|정신적으로|psychologically|physically 신체적으로|mental 정신의',
      'harm|동|해치다|damage, hurt|protect 보호하다|harmful 해로운',
      'balance|명|균형|equilibrium|imbalance 불균형|balanced 균형 잡힌',
      'face|동|맞서다, 직면하다|confront|avoid 피하다|—',
    ],
    flow: [
      ['📱', '배경 — 편리한 기술', '현대 기술 덕분에 **클릭 몇 번**으로 주문·검색·문제 해결을 한다.'],
      ['⚠️', '문제 — 편안함의 함정', '편안함에 **익숙해질수록** 작은 문제조차 다루기 **어렵게 느껴진다**.'],
      ['🧗', '해결 — 프릭션맥싱', '**약간의 스트레스**가 우리를 강하게 한다 → 일상에서 **작은 어려움을 택하기**(AI 대신 스스로, 폰 없이 산책, 계단).'],
      ['⚖️', '결론 — 균형과 성장', '운동이 몸을 강하게 하듯 작은 도전이 **마음을 강하게** 한다. 단, **건강한 균형**이 중요 — 어려움에 맞서는 법이 **성장**을 돕는다.'],
    ],
    cards: [
      {
        covers: [1, 2],
        tags: ['grammar', 'vocab'],
        en: 'Today, | [h:modern technology] [g:makes] [r:our lives] [r:easier and more comfortable] | [h:than ever before]. | We can [g:order] food, | [g:find] information, | and [g:solve] problems | with just a few clicks.',
        note: '**해석 도움** — 현대 기술은 우리 삶을 **그 어느 때보다** 쉽고 편하게 만든다. **클릭 몇 번**으로 주문하고, 찾고, 해결한다 — **글의 배경**.',
        points: [
          ['grammar', '**[수업 필기] make + 목적어 + 형용사 (5형식)** — {makes}(V) {our lives}(O) {easier and more comfortable}(O.C). 목적격보어 자리에는 **부사(easily) 불가**, 형용사만. 주어 {modern technology} 는 단수 → {makes}.'],
          ['grammar', '**비교급 + than ever before = 그 어느 때보다 더 ~한** — {easier}(-er) 와 {more comfortable}(more + 원급)이 and 로 연결. 비교급 형태가 다른 점에 주의.'],
          ['grammar', '**[수업 필기] 병렬 ①②③** — {can} 뒤 동사원형 세 개 {order}① {find}② {solve}③ 이 A, B, and C 로 병렬. {with just a few clicks} = 클릭 **몇 번만으로**({a few} + 복수명사 = 몇몇의).'],
        ],
      },
      {
        covers: [3],
        tags: ['grammar', 'vocab'],
        en: '[r:However], | [g:as] we [h:get used to] a comfortable lifestyle, | [r:even small problems] can [g:feel] [r:difficult] | [g:to handle].',
        note: '**해석 도움** — **그러나** 편안한 생활에 **익숙해짐에 따라**, 작은 문제**조차** 다루기 어렵게 느껴질 수 있다 — **문제 제기**.',
        points: [
          ['grammar', '**[수업 필기] However = 그러나 / as = ~하면서, ~함에 따라** — 동그라미 친 {as} 는 접속사로 **비례·변화**("~할수록, ~함에 따라"). 이유(~ 때문에)·시간(~할 때)의 as 와 문맥으로 구별.'],
          ['grammar', '**[수업 필기] get used to + 명사/-ing = ~에 익숙해지다** — 여기서 {to} 는 **전치사**라 뒤에 명사 {a comfortable lifestyle}. {used to + 동사원형}(~하곤 했다)과 헷갈리지 말 것.'],
          ['grammar', '**[수업 필기] 감각동사 feel + 형용사 / to handle 다루기에** — {feel difficult}(○) / {feel difficultly}(×). {to handle} 은 형용사 {difficult} 를 꾸미는 to부정사 "**다루기에** 어려운". {even} = ~조차(필기 ①: 이 문장의 주어 {even small problems}).'],
        ],
      },
      {
        covers: [4, 5],
        tags: ['grammar', 'vocab'],
        en: 'Some [r:experts] [h:suggest] [g:that] [h:experiencing a little stress] | can actually [g:make] [r:us] [r:stronger]. | This idea [h:is related to] [r:frictionmaxxing], | [g:which] [h:means] | [h:choosing] [g:to experience] [r:small difficulties] | in everyday life.',
        note: '**해석 도움** — 전문가들은 **약간의 스트레스를 경험하는 것**이 우리를 더 강하게 만든다고 말한다. 이것이 **프릭션맥싱** — 일상에서 **작은 어려움을 일부러 택하는 것** — 과 관련 있다 — **핵심 개념**.',
        points: [
          ['grammar', '**[수업 필기] 동명사 주어 ① experiencing a little stress** — that절 안의 주어가 동명사구 → **단수 취급**. 이어서 {make}(V) {us}(O) {stronger}(O.C) 5형식. {a little} + 셀 수 없는 명사 {stress} = **약간의** 스트레스.'],
          ['vocab', '**[수업 필기] suggest = 제안하다 / experts 동그라미** — 여기서 {suggest that ~} 은 "**~라고 말하다(시사하다)**"의 뜻이라 that절에 **should 를 쓰지 않는다**(제안·요구의 suggest 는 {(should) 동사원형}). {be related to} = ~와 **관련이 있다**.'],
          ['grammar', '**[수업 필기] 계속적 용법 , which = and it** — 콤마 뒤 {which} 의 선행사는 {frictionmaxxing}. {which means} 의 {means} 는 V. 계속적 용법에는 **that 불가**.'],
          ['grammar', '**[수업 필기] choosing (동명사) + to experience** — {means} 의 목적어 {choosing}(동명사). {choose} 는 **to부정사를 목적어**로 → {choosing to experience}. 하단 필기 {frictionmaxxing} = friction(**마찰**) + maxxing(**극대화**) → 일부러 불편(마찰)을 늘리는 생활.'],
        ],
      },
      {
        covers: [6, 7],
        tags: ['grammar', 'vocab'],
        en: '[r:For example], | [h:instead of] [g:using] AI | [g:to solve] every problem, | we can [g:try to] find answers | [r:on our own]. | We can also [g:take] a walk | without our phones | [r:or] [g:use] the stairs | [h:instead of] the elevator.',
        note: '**해석 도움** — **예를 들어** 모든 문제를 AI 로 푸는 **대신** 스스로 답을 찾으려 **노력**하고, 휴대폰 없이 산책하거나 엘리베이터 **대신** 계단을 이용할 수 있다 — **프릭션맥싱의 예시**.',
        points: [
          ['grammar', '**[수업 필기] instead of + 동명사/명사 = ~ 대신에** — {of} 는 전치사라 {using}(동명사). 뒤의 {instead of the elevator} 는 명사. {to solve} = ~하기 **위해**(목적). {every} + **단수명사** {problem}.'],
          ['grammar', '**[수업 필기] try to V = 노력하다(○) / try V-ing = 시험 삼아 해 보다(×)** — 여백 필기 그대로: 이 문장은 **노력하다**의 뜻이라 {try to find}. {try finding} 으로 바꾸면 뜻이 달라진다.'],
          ['vocab', '**[수업 필기] on our own = 혼자서, 스스로** — = {by ourselves}. 여백 필기 {calculator} = **계산기** — AI 대신 쓸 수 있는 도구로 수업 중 덧붙인 단어.'],
          ['grammar', '**병렬 take / use** — {can also} 뒤에 {take a walk ~} **or** {use the stairs ~} — 동사원형 두 개가 or 로 병렬. {without our phones} = 휴대폰 **없이**.'],
        ],
      },
      {
        covers: [8],
        tags: ['grammar', 'vocab'],
        en: '[h:Just as] regular exercise [g:makes] [r:our bodies] [r:stronger], | [h:dealing with small challenges] | can [g:help] [r:us] [r:become] [g:mentally] stronger.',
        note: '**해석 도움** — 규칙적인 운동이 몸을 강하게 하는 **것처럼**, **작은 도전을 다루는 것**은 우리가 **정신적으로** 더 강해지도록 돕는다 — **비유로 설명**.',
        points: [
          ['grammar', '**[수업 필기] Just as ~ = 꼭 ~하는 것처럼** — 접속사 {as}(~처럼) 앞에 {Just} 로 강조. 종속절 {regular exercise makes our bodies stronger} 도 **5형식**({makes} V / {our bodies} O / {stronger} O.C).'],
          ['grammar', '**[수업 필기] 동명사 주어 ② dealing with ~** — {deal with} = **다루다**(필기). 주어 {dealing with small challenges} 는 단수 취급. {challenges} 물결 = 도전, 어려운 일.'],
          ['grammar', '**[수업 필기] help + 목적어 + (to) 동사원형** — {help}(V) {us}(O) {become}(O.C). help 의 목적격보어는 **동사원형 또는 to부정사** 둘 다 가능. {mentally} 동그라미 = **부사**("정신적으로")가 형용사 {stronger} 를 꾸민다.'],
        ],
      },
      {
        covers: [9, 10],
        tags: ['grammar', 'title'],
        en: '[r:Of course], | [h:too much stress] can [r:harm] our health, | so [g:it] is important | [g:to find] a healthy [r:balance]. | [r:In the end], | [h:learning to face difficulties] | can [g:help] [r:us] [r:grow].',
        note: '**해석 도움** — **물론** 너무 많은 스트레스는 건강을 해치니 **건강한 균형**을 찾는 것이 중요하다. **결국** 어려움에 **맞서는 법을 배우는 것**이 우리를 **성장**시킨다 — **주제 문장(결론)**.',
        points: [
          ['grammar', '**[수업 필기] too much stress — much(○) / many(×)** — {stress} 는 **셀 수 없는 명사**라 {much}. {too much} = **지나치게 많은**. {Of course} = 물론 → 앞 내용에 **단서**(양보)를 붙인다. {so} = 그래서(결과).'],
          ['grammar', '**[수업 필기] 가주어 it ~ 진주어 to부정사** — {it}(가S) {is important} {to find a healthy balance}(진S). "건강한 균형을 **찾는 것**이 중요하다". it 을 "그것"으로 해석하지 않는다.'],
          ['grammar', '**[수업 필기] 동명사 주어 ③ learning to face difficulties** — {learning}(동명사 주어, 단수) + {to face}("**맞서는 것**을 배우다"; learn 은 to부정사 목적어). {face} = 동사 **맞서다**. {In the end} = **결국**(필기 박스).'],
          ['grammar', '**[수업 필기] help us grow — 원형부정사** — 동그라미 {grow} 는 help 의 목적격보어 동사원형(= {to grow}). 앞의 {help us become} 과 같은 구조 — 글 전체의 **결론 = 주제**.'],
        ],
      },
    ],
    prompt: 'Photorealistic architectural photograph, wide banner composition. A bright modern building lobby with a wide light-wood staircase rising beside closed brushed-steel elevator doors; tall glass windows behind the stairs open onto a green park path with trees. A small indoor plant and a paper notebook with a pencil rest on a bench near the bottom step. Calm, healthy mood of choosing the stairs and a slower, active life. ' + LIGHT + ', warm wood, soft white and fresh leaf green. ' + NO + ', smartphones, screens, computers, robots, crowds --ar 16:5 --v 8.1',
  },
];

for (const c of chapters) writeChapter('EX2', SOURCE, c);
