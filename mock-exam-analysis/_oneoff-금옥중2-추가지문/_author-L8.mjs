/* 금옥중2 Lesson 8 추가지문(Reading No6) — Autonomous Driving 본문분석 저작
 * 실행: node _author-L8.mjs  → data/L8/1.json
 * 해석은 워크시트에 없어 새로 썼다. 워크시트의 선생님 필기(관계부사 where, This is called = We call this ~,
 * become + 형용사, 현재완료, 가주어·진주어, 지각동사 see + O + 동사원형 병렬, because of)를 카드 포인트에 반영했다.
 * 문장마다 카드 1개(전 문장 분석 — 신서중2 MR8 지적 사항 반영).
 * ⚠️ 낫표·꺾쇠 괄호는 PDF 빈칸 렌더 — 일반 괄호로 쓴다. */
import { writeChapter } from './_author.mjs';
import { SOURCE } from './_SOURCE-L8.js';

const LIGHT = 'natural soft diffused daylight, bright overcast sky, high-key exposure, low contrast, true-to-life color, sharp focus';
const NO = '--no people, person, face, hands, driver, text, letters, words, numbers, license plate, signage, logo, watermark, golden hour, sunset, dramatic lighting, neon, night, heavy shadows, dark moody grading';

const chapters = [
  {
    no: 1, type: '제목', answer: 4,
    question: '다음 글의 제목으로 가장 적절한 것은?',
    summary: '스스로 달리는 자동차, 즉 자율주행이 현실이 되고 있다는 내용으로 시작하는 글이에요. 자율주행차가 필요한 가장 큰 이유는 안전인데, 사람과 달리 피곤하거나 졸리지 않아 사고를 크게 줄일 수 있고, 장애인이나 노인도 편하게 이동할 수 있어요. 하지만 피할 수 없는 사고 상황에서 승객과 보행자 중 누구를 보호할지 같은 어려운 윤리적 문제도 생겨요. 그래서 엔지니어와 입법자들이 기술을 발전시키고 새로운 규칙을 만들며 함께 노력하고 있고, 곧 자율주행차는 흔한 풍경이 될 거예요.',
    mainIdea: 'Self-driving cars can make roads safer and help many people travel, but we must solve their ethical problems through better technology and new laws.',
    titleEn: 'Self-Driving Cars: Benefits and Challenges',
    ko: [
      '자동차가 스스로 운전하는 세상을 상상해 보세요.',
      '이것은 자율주행이라고 불리며, 현실이 되고 있어요.',
      '기술은 최근에 우리의 삶을 많이 바꿔 왔어요.',
      '많은 세계적인 기업들이 이미 자신들만의 자율주행차를 만들고 있어요.',
      '이 똑똑한 자동차들이 사람 운전자 없이 신호등을 읽고 다른 차들을 피하는 것을 보는 것은 놀라워요.',
      '우리는 왜 자율주행차가 필요할까요?',
      '가장 중요한 이유는 안전이에요.',
      '많은 교통사고는 사람의 실수나 피곤한 운전자 때문에 일어나요.',
      '하지만 자율주행차는 피곤해지거나 졸리지 않아요.',
      '그러므로 자동차 사고를 크게 줄이는 것이 가능해요.',
      '또한, 장애인이나 노인들도 이 자동차를 타고 어디든 편안하게 이동할 수 있어요.',
      '하지만 자율주행차는 어려운 질문들도 가져와요.',
      '예를 들어, 사고를 피할 수 없다면, 자동차는 승객을 보호하는 것과 보행자를 구하는 것 중에서 어떻게 선택해야 할까요?',
      '사람들은 몇 년 동안 이 윤리적인 문제를 논의해 왔지만, 완벽한 답을 찾는 것은 쉽지 않아요.',
      '우리는 이러한 도덕적 선택에 대해 신중하게 생각해야 해요.',
      '이러한 어려움을 극복하기 위해, 많은 엔지니어와 입법자들이 함께 매우 열심히 일하고 있어요.',
      '그들은 기술을 발전시키고 새로운 규칙을 만들고 있어요.',
      '미래를 위해 더 나은 시스템과 더 안전한 법을 만드는 것이 필요해요.',
      '곧, 우리 주변 어디에서나 자율주행차를 보는 것이 흔해질 거예요.',
    ],
    choices: [
      ['How to Drive a Car Safely at Night', '밤 운전 요령은 나오지 않는다. **tired or sleepy** 는 사람 운전자의 약점을 말하기 위한 표현일 뿐이다.'],
      ['Why Human Drivers Are Better Than Machines', '글은 오히려 사람의 **실수·피로**가 사고 원인이고 자율주행차는 피곤하지 않다고 한다. 내용과 **반대**.'],
      ['The History of Global Car Companies', '4번 문장에 {global companies} 가 나오지만 기업의 **역사**는 다루지 않는다. 지엽적인 소재.'],
      ['Self-Driving Cars: Benefits and Challenges', '2문단의 **장점**(안전·이동 편의)과 3~4문단의 **과제**(윤리 문제·극복 노력)를 모두 담는다. **정답**.'],
      ['Ethical Problems That Can Never Be Solved', '3문단의 윤리 문제만 다루는 데다, 4문단은 엔지니어·입법자가 **극복하려 노력**한다고 하므로 "절대 해결할 수 없다"는 지나치다.'],
    ],
    vocab: [
      'autonomous|형|자율의, 자주적인|self-driving|—|autonomy 자율(명)',
      'by themselves|숙|스스로, 저절로|on their own|—|by oneself 기본형',
      'lately|부|최근에|recently|—|late 늦은(형)',
      'global|형|세계적인, 전 세계의|worldwide, international|local 지역의|globe 지구(명)',
      'traffic light|명|신호등|signal|—|traffic 교통(명)',
      'avoid|동|피하다|stay away from|face 맞서다|avoidance 회피(명)',
      'safety|명|안전|security|danger 위험|safe 안전한(형)',
      'accident|명|사고|crash|—|accidental 우연한(형)',
      'reduce|동|줄이다|decrease, cut|increase 늘리다|reduction 감소(명)',
      'significantly|부|상당히, 크게|greatly|slightly 약간|significant 중요한, 상당한(형)',
      'disabled|형|장애가 있는|—|able-bodied 비장애의|disability 장애(명)',
      'elderly|형|나이가 지긋한|old, aged|young 젊은|elder 손윗사람(명)',
      'unavoidable|형|피할 수 없는|inevitable|avoidable 피할 수 있는|avoid 피하다(동)',
      'pedestrian|명|보행자|walker|driver 운전자|—',
      'ethical|형|윤리적인|moral|unethical 비윤리적인|ethics 윤리(명)',
      'overcome|동|극복하다|get over|give up 포기하다|overcome-overcame-overcome',
      'lawmaker|명|입법자, 국회의원|legislator|—|law 법(명)',
      'upgrade|동|개선하다, 향상시키다|improve|downgrade 격하하다|upgrade 향상(명)',
    ],
    flow: [
      ['🚗', '도입 — 자율주행의 등장', '자동차가 **스스로 운전**하는 자율주행이 **현실**이 되고 있다 — 세계적 기업들이 이미 신호를 읽고 다른 차를 피하는 차를 만든다.'],
      ['🛡️', '장점 — 안전과 이동', '가장 중요한 이유는 **안전**: 사고는 사람의 실수·피로 때문인데 자율주행차는 지치지 않는다 → 사고 감소. 장애인·노인도 **편하게 이동**.'],
      ['⚖️', '과제 — 윤리적 문제', '하지만(**However**) 피할 수 없는 사고에서 **승객 vs 보행자**를 어떻게 선택할까? 오랜 논의에도 완벽한 답이 없다 → 신중히 생각해야 한다.'],
      ['🔧', '극복 노력과 전망', '엔지니어·입법자가 **기술 개선 + 새 규칙** 마련에 힘쓴다. 더 나은 시스템과 법이 필요하고, 곧 자율주행차가 **흔해질** 것이다.'],
    ],
    cards: [
      {
        covers: [1],
        en: '[g:Imagine] a world | [h:where cars drive] [r:by themselves].',
        note: '**해석 도움** — 글의 도입. 명령문으로 독자에게 자율주행 세상을 **상상**하게 하며 주제를 꺼낸다.',
        points: [
          ['grammar', '**관계부사 where** — {a world where cars drive ~} "자동차가 ~하는 **세상**". 선행사가 장소(world)이고 뒤 문장이 완전하므로 where(= in which).'],
          ['grammar', '**명령문** — 주어 없이 동사원형 {Imagine} 으로 시작 "~을 상상해 보세요".'],
          ['vocab', '**by themselves** — "스스로, 저절로"(by + 재귀대명사). 주어 {cars} 가 복수라 themselves.'],
        ],
      },
      {
        covers: [2],
        en: '[g:This is called] autonomous driving, | and [h:it] [r:is becoming real].',
        note: '**해석 도움** — {This} = 앞 문장의 "자동차가 스스로 운전하는 것", {it} = autonomous driving.',
        points: [
          ['grammar', '**5형식 수동태 be called + 명사** — {This is called autonomous driving} = **We call this autonomous driving**(call + 목적어 + 목적격보어). 수동태로 바꿔도 보어는 그대로 남는다.'],
          ['grammar', '**become + 형용사(2형식)** — {is becoming real} "현실이 **되고 있다**". 현재진행형(be + -ing)으로 지금 진행 중인 변화를 나타낸다.'],
          ['vocab', '**autonomous** — "자율의". autonomous driving = self-driving(자율주행).'],
        ],
      },
      {
        covers: [3],
        en: 'Technology [g:has changed] our lives | a lot [r:lately].',
        note: '**해석 도움** — 자율주행이 등장한 배경: **기술의 발전**이 우리 삶을 바꿔 왔다.',
        points: [
          ['grammar', '**현재완료 have/has + p.p.** — {has changed} "바꿔 **왔다**". 과거부터 지금까지 이어진 변화(계속·결과). 주어 {Technology} 가 단수라 has.'],
          ['vocab', '**lately** — "최근에"(= recently). {late}(늦은, 늦게)와 뜻이 다르니 주의. 현재완료와 잘 어울린다.'],
          ['vocab', '**a lot** — "많이"(부사로 동사 changed 를 수식).'],
        ],
      },
      {
        covers: [4],
        en: 'Many [r:global] companies [g:already] make | [h:their own] self-driving cars.',
        note: '**해석 도움** — 자율주행이 "현실이 되고 있다"는 근거: 기업들이 **이미** 만들고 있다.',
        points: [
          ['vocab', '**already** — "이미, 벌써". 보통 일반동사 **앞**, be동사·조동사 **뒤**에 온다.'],
          ['grammar', '**one’s own** — {their own self-driving cars} "**자신들만의** 자율주행차". own 이 소유를 강조한다.'],
          ['vocab', '**global / self-driving** — 세계적인 / 자율주행의(self + 현재분사 driving 으로 만든 복합 형용사).'],
        ],
      },
      {
        covers: [5],
        en: '[g:It] is amazing | [g:to see] these smart cars | [h:read] traffic lights [r:and] [h:avoid] other cars | without a human driver.',
        note: '**해석 도움** — 문단1의 마무리. 운전자 **없이** 신호를 읽고 다른 차를 피하는 모습이 놀랍다.',
        points: [
          ['grammar', '**가주어 It ~ 진주어 to부정사** — {It is amazing to see ~} "~을 **보는 것은** 놀랍다". 긴 주어 to see ~ 를 뒤로 보내고 자리에 It.'],
          ['grammar', '**지각동사 see + 목적어 + 동사원형** — {see these smart cars read ~ and avoid ~} "차들이 ~을 읽고 ~을 피하는 것을 보다". 목적격보어 **read** 와 **avoid** 가 and 로 **병렬**(to read ×, reads ×).'],
          ['vocab', '**amazing** — 놀라운(감정을 **주는** 쪽이라 -ing). **without a human driver** — 사람 운전자 없이.'],
        ],
      },
      {
        covers: [6],
        en: '[g:Why do we need] autonomous cars?',
        note: '**해석 도움** — 문단2를 여는 **질문**. 바로 다음 문장부터 그 답(이유)이 나온다.',
        points: [
          ['grammar', '**의문사 + do + 주어 + 동사원형** — {Why do we need ~?} 일반동사 의문문은 조동사 do 를 써서 만든다(Why we need ~? ×).'],
          ['reading', '**질문 → 답 구조** — 글쓴이가 스스로 묻고(6번) 답한다(7번~). 질문 문장은 문단의 **주제**를 알려 준다.'],
          ['vocab', '**autonomous cars** — 자율주행차(= self-driving cars). 글 안에서 같은 대상을 두 표현으로 번갈아 쓴다.'],
        ],
      },
      {
        covers: [7],
        en: '[g:The most important] reason | is [r:safety].',
        note: '**해석 도움** — 자율주행차가 필요한 **가장 중요한 이유 = 안전**. 문단2의 핵심 단어.',
        points: [
          ['grammar', '**최상급 the most + 형용사** — {the most important} "가장 중요한". 긴 형용사는 -est 대신 most 를 쓴다.'],
          ['grammar', '**2형식 주어 + be + 보어** — 주어 {The most important reason}, 보어 {safety}(명사).'],
          ['vocab', '**safety** — 안전(명사). 형용사 safe(안전한)와 품사를 구별 — 18번 {safer} 는 safe 의 비교급.'],
        ],
      },
      {
        covers: [8],
        en: 'Many traffic accidents happen | [g:because of] [h:human mistakes] or [h:tired drivers].',
        note: '**해석 도움** — 사고의 원인은 **사람**(실수·피로). 다음 문장의 "자율주행차는 지치지 않는다"와 대조를 이룬다.',
        points: [
          ['grammar', '**because of + 명사(구)** — {because of human mistakes or tired drivers} "~ **때문에**". because 뒤에는 **절**(주어 + 동사), because of 뒤에는 **명사구**.'],
          ['grammar', '**자동사 happen** — "일어나다". 목적어를 갖지 않고 수동태로도 쓰지 않는다(are happened ×).'],
          ['vocab', '**tired** — 피곤한(감정을 **느끼는** 쪽이라 -ed). {tired drivers} 피곤한 운전자들.'],
        ],
      },
      {
        covers: [9],
        en: '[r:However], self-driving cars do not [g:get tired or sleepy].',
        note: '**해석 도움** — **However** 로 사람 운전자와 **대조**: 자율주행차는 피곤하거나 졸리지 않다.',
        points: [
          ['grammar', '**get + 형용사(2형식)** — {get tired or sleepy} "피곤해지다 / 졸리게 되다". get 이 "~한 상태가 되다"의 뜻.'],
          ['reading', '**However(역접)** — 앞 문장(사람은 피곤해서 사고를 낸다)과 반대되는 내용을 이끈다.'],
          ['vocab', '**sleepy** — 졸린. tired 와 or 로 나란히 연결된 형용사.'],
        ],
      },
      {
        covers: [10],
        en: '[r:Therefore], [g:it] is possible | [g:to reduce] car accidents [h:significantly].',
        note: '**해석 도움** — 8·9번에서 이끈 **결론**: 그러므로 사고를 크게 줄일 수 있다.',
        points: [
          ['grammar', '**가주어 it ~ 진주어 to부정사** — {it is possible to reduce ~} "~을 **줄이는 것은** 가능하다".'],
          ['reading', '**Therefore(결과)** — "그러므로". 앞의 원인(사람의 실수 vs 지치지 않는 차) → 결과(사고 감소).'],
          ['vocab', '**reduce / significantly** — 줄이다 / 상당히, 크게(부사로 동사 reduce 를 수식).'],
        ],
      },
      {
        covers: [11],
        en: '[r:Also], [h:disabled or elderly] people | can travel anywhere [g:comfortably] | with these cars.',
        note: '**해석 도움** — 두 번째 장점: 장애인·노인의 **이동 편의**. **Also** 로 이유를 하나 더 보탠다.',
        points: [
          ['grammar', '**형용사 + 명사** — {disabled or elderly people} 형용사 두 개가 or 로 연결되어 people 을 꾸민다.'],
          ['grammar', '**부사의 동사 수식** — {travel anywhere comfortably} "어디든 **편안하게** 이동하다". comfortable(형) → comfortably(부).'],
          ['vocab', '**disabled / elderly** — 장애가 있는 / 나이가 지긋한(-ly 로 끝나지만 **형용사**).'],
        ],
      },
      {
        covers: [12],
        en: '[r:However], self-driving cars [g:also] bring | [h:difficult questions].',
        note: '**해석 도움** — 글의 **전환점**. 장점(문단2)에서 문제점(문단3)으로 흐름이 바뀐다.',
        points: [
          ['reading', '**However — 흐름 전환** — 앞 문단의 장점과 반대되는 **어려운 질문(문제점)** 이 시작된다. 글의 구조를 잡는 신호어.'],
          ['grammar', '**3형식 bring + 목적어** — {bring difficult questions} "어려운 질문들을 가져오다(불러일으키다)".'],
          ['vocab', '**also** — "~도 또한". 장점뿐 아니라 문제점**도** 있다는 뜻.'],
        ],
      },
      {
        covers: [13],
        en: '[r:For example], [g:if] an accident is [h:unavoidable], | how should the car [g:choose between] | [h:protecting] its passengers or [h:saving] pedestrians?',
        note: '**해석 도움** — "어려운 질문"의 **예시**: 사고를 피할 수 없을 때 **승객 보호 vs 보행자 구조** 중 무엇을 택할까.',
        points: [
          ['grammar', '**전치사 + 동명사(병렬)** — {between protecting ~ or saving ~} 전치사 between 뒤라 동명사 protecting·saving 이 나란히 온다. 표준 어법은 **between A and B** 이니 일반 어법 문제에서는 and 를 기억(본문은 or 그대로 암기).'],
          ['grammar', '**조건의 if절 + 의문문** — {if an accident is unavoidable} "사고를 피할 수 없다면". 조건절은 현재시제. 주절은 의문사 how + 조동사 should + 주어 + 동사원형.'],
          ['vocab', '**unavoidable / passenger / pedestrian** — 피할 수 없는(un + avoid + able) / 승객 / 보행자.'],
        ],
      },
      {
        covers: [14],
        en: 'People [g:have discussed] this [h:ethical] problem | [r:for several years], | but [g:finding] a perfect answer | is not easy.',
        note: '**해석 도움** — 오랫동안 논의했지만 **완벽한 답은 없다** — 문제가 그만큼 어렵다는 뜻.',
        points: [
          ['grammar', '**현재완료(계속) + for 기간** — {have discussed ~ for several years} "몇 년 **동안** 논의해 **왔다**". discuss 는 타동사라 about 없이 바로 목적어(discuss about ×).'],
          ['grammar', '**동명사 주어 + 단수 동사** — {finding a perfect answer is not easy} "완벽한 답을 **찾는 것은** 쉽지 않다". 동명사 주어는 단수 취급 → is.'],
          ['vocab', '**ethical** — 윤리적인(= moral). 15번 {moral choices} 와 같은 내용을 다른 단어로 바꿔 말했다.'],
        ],
      },
      {
        covers: [15],
        en: 'We [g:must] think carefully | [h:about these moral choices].',
        note: '**해석 도움** — 문단3의 결론: 이런 도덕적 선택을 **신중히** 생각해야 한다(글쓴이의 주장).',
        points: [
          ['grammar', '**조동사 must + 동사원형** — {must think} "생각**해야 한다**"(의무). must 뒤에는 항상 동사원형.'],
          ['grammar', '**think about + 명사** — "~에 대해 생각하다". 부사 {carefully} 가 동사 think 를 꾸민다.'],
          ['vocab', '**moral choice** — 도덕적 선택. {these} 는 13번의 "승객 vs 보행자" 같은 선택을 가리킨다.'],
        ],
      },
      {
        covers: [16],
        en: '[g:To overcome] these challenges, | many engineers and lawmakers | [h:are working] very hard together.',
        note: '**해석 도움** — 문단4 시작: 어려움을 **극복하기 위해** 엔지니어(기술)와 입법자(법)가 함께 노력한다.',
        points: [
          ['grammar', '**to부정사의 부사적 용법(목적)** — {To overcome these challenges} "이러한 어려움을 **극복하기 위해**". 문장 맨 앞에서 목적을 나타낸다.'],
          ['grammar', '**현재진행형 be + -ing** — {are working} "일하고 있다". 주어가 engineers **and** lawmakers(복수)라 are.'],
          ['vocab', '**overcome / challenge / lawmaker** — 극복하다 / 도전, 어려운 과제 / 입법자. {these challenges} = 3문단의 윤리적 문제들.'],
        ],
      },
      {
        covers: [17],
        en: 'They are [h:upgrading] technology | [r:and] [h:making] new rules.',
        note: '**해석 도움** — 두 가지 노력: 엔지니어는 **기술 개선**, 입법자는 **새 규칙** 마련.',
        points: [
          ['grammar', '**현재진행형의 병렬** — {are upgrading ~ and making ~} 하나의 are 에 -ing 두 개가 and 로 연결(and are making 에서 are 생략).'],
          ['reading', '**They** = 16번의 many engineers and lawmakers. 대명사가 가리키는 대상을 앞 문장에서 찾는다.'],
          ['vocab', '**upgrade** — 개선하다, 향상시키다(= improve). **make a rule** — 규칙을 만들다.'],
        ],
      },
      {
        covers: [18],
        en: '[g:Building] better systems and [h:safer] laws | for the future | [g:is] necessary.',
        note: '**해석 도움** — 글쓴이의 주장: 미래를 위해 더 나은 시스템과 **더 안전한 법**이 필요하다.',
        points: [
          ['grammar', '**동명사 주어 + 단수 동사** — {Building better systems and safer laws ~ is necessary} 주어의 핵심은 동명사 **Building**(단수) → is. 바로 앞 {laws}(복수)에 끌려 are 로 쓰면 틀린다.'],
          ['grammar', '**비교급** — {better}(good 의 비교급), {safer}(safe 의 비교급). "더 나은 / 더 안전한".'],
          ['vocab', '**necessary** — 필요한(형). 명사형 necessity(필요).'],
        ],
      },
      {
        covers: [19],
        en: '[r:Soon], [g:seeing] self-driving cars | [h:all around us] | [g:will be] common.',
        note: '**해석 도움** — 글의 마지막 **전망**: 곧 자율주행차가 **흔한 풍경**이 될 것이다.',
        points: [
          ['grammar', '**동명사 주어 + 미래 will be** — {seeing self-driving cars ~ will be common} "자율주행차를 **보는 것이** 흔해질 것이다". 동명사구 전체가 주어.'],
          ['grammar', '**will + 동사원형** — {will be common} 미래의 예측. be동사의 원형 be.'],
          ['vocab', '**common / all around us** — 흔한 / 우리 주변 어디에서나.'],
        ],
      },
    ],
    prompt: `Photorealistic urban photograph, wide banner composition. A clean modern city street crossing: a sleek white self-driving car with a small sensor dome on its roof waiting at a zebra crosswalk in front of a traffic light glowing green, empty driver seat visible through the side window, a few other cars driving in the distance, tidy sidewalks with young street trees, glass office buildings in the background. ${LIGHT}, soft white, steel gray and fresh green. ${NO}, crash, accident, police, rain, snow --ar 16:5 --v 8.1 --style raw`,
  },
];

let off = 0;
for (const c of chapters) {
  for (const card of c.cards) card.covers = card.covers.map(n => n - off);
  writeChapter('L8', SOURCE, c);
  off += SOURCE.find(x => x.no === c.no).sentences.length;
}
