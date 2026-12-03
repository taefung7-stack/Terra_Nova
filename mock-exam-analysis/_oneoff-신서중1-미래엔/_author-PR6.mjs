/* 신서중1 미래엔 Unit 6 <Plus Reading> — What Do You Want to Be? 본문분석 저작
 * 실행: node _author-PR6.mjs  → data/PR6/{1,2}.json  (본문암기 build-memorize.mjs 도 이 passage_ko 를 읽는다)
 * 해석은 워크시트에 없어 새로 썼다(중1 눈높이, 문장 단위 1:1).
 * 문장마다 카드 1개(신서중2 MR8 교훈 — 묶으면 분석 포인트가 없는 문장이 생긴다).
 * Ch1 문제는 워크시트 1번(NOT 언급된 직업, 정답 ③ firefighter)을 그대로 옮겼다(hide_answer 라 choices 는 인쇄 안 됨).
 * ⚠️ 낫표·꺾쇠 괄호는 PDF 빈칸 렌더 — 일반 괄호로 쓴다. ★ data/PR6 를 직접 고치지 말 것. */
import { writeChapter } from './_author.mjs';
import { SOURCE } from './_SOURCE-PR6.js';

const LIGHT = 'natural soft diffused daylight, bright airy room, high-key exposure, low contrast, true-to-life color, sharp focus';
const NO = '--no face, close-up, hands, text, letters, words, numbers, signage, logo, watermark, screen content, golden hour, sunset, dramatic lighting, neon, night, heavy shadows, dark moody grading';

const chapters = [
  {
    no: 1, type: '내용불일치', answer: 3,
    question: '윗글에서 미래의 직업으로 언급되지 않은 것은?',
    summary: '14살 학생들에게 커서 무엇이 되고 싶은지 인터뷰한 글이에요. 많은 학생이 의사·교사·우주 비행사를, 어떤 학생들은 예술가·운동선수·요리사를, 또 다른 학생들은 콘텐츠 크리에이터를 꿈꾸고, 한 학생은 슈퍼히어로가 되고 싶다고 했어요. 첫 번째로 Jenny는 스마트폰으로 재미있는 영상을 만들고 친구들과 아이디어를 나누는 것을 좋아해서, 열심히 노력해 유명한 콘텐츠 크리에이터가 되겠다고 말해요.',
    mainIdea: 'Students have many different dreams, and Jenny wants to become a famous content creator because she loves making and sharing videos.',
    titleEn: 'What Do You Want to Be?',
    ko: [
      '나는 14살 학생들 한 무리에게 그들이 커서 무엇이 되고 싶은지 인터뷰했다.',
      '많은 아이들이 의사, 교사, 또는 우주 비행사가 되기를 꿈꾼다.',
      '몇몇은 예술가, 운동선수, 또는 요리사가 되고 싶어 한다.',
      '다른 몇몇은 콘텐츠 크리에이터가 되고 싶어 한다.',
      '흥미롭게도, 한 학생은 슈퍼히어로가 되고 싶다고 말했다!',
      '여기 학생들의 대답이 있다.',
      '함께 살펴보자.',
      'Jenny: 저는 커서 콘텐츠 크리에이터가 될 계획이에요.',
      '저는 제 스마트폰으로 재미있고 흥미로운 영상을 만드는 것을 정말 좋아해요.',
      '제 창의적인 아이디어를 친구들과 나누는 것은 언제나 신나요.',
      '사람들이 제 영상을 보고 크게 웃으면, 저는 정말 행복해요.',
      '저는 열심히 노력해서 앞으로 유명한 콘텐츠 크리에이터가 될 거예요.',
    ],
    choices: [
      ['astronaut', '2번 문장 {doctors, teachers, or astronauts} 에 나온다.'],
      ['artist', '3번 문장 {artists, athletes, or chefs} 에 나온다.'],
      ['firefighter', '소방관은 글 어디에도 나오지 않는다. **정답**. (글에 나온 직업: 의사·교사·우주 비행사·예술가·운동선수·요리사·콘텐츠 크리에이터·슈퍼히어로)'],
      ['content creator', '4번 문장과 Jenny 의 꿈(8번)에 나온다.'],
      ['chef', '3번 문장 {artists, athletes, or chefs} 에 나온다.'],
    ],
    vocab: [
      'interview|동|인터뷰하다, 면접하다|—|—|interviewer 인터뷰하는 사람',
      'a group of|숙|한 무리의, 한 그룹의|—|—|group 무리',
      'grow up|숙|자라다, 어른이 되다|become an adult|—|grown-up 어른',
      'dream of|숙|~을 꿈꾸다|—|—|dream 꿈(명)',
      'astronaut|명|우주 비행사|—|—|—',
      'athlete|명|운동선수|player|—|athletic 운동의',
      'chef|명|요리사, 주방장|cook|—|—',
      'content creator|명|콘텐츠 크리에이터(창작자)|—|—|create 만들다',
      'interestingly|부|흥미롭게도|—|—|interesting 흥미로운',
      'take a look|숙|살펴보다, 한번 보다|have a look|—|—',
      'plan|동|계획하다|—|—|plan 계획(명)',
      'creative|형|창의적인|—|—|creativity 창의성',
      'laugh out loud|숙|크게 소리 내어 웃다|—|cry 울다|laughter 웃음',
      'famous|형|유명한|well-known|unknown 알려지지 않은|fame 명성',
      'in the future|숙|미래에, 앞으로|someday|in the past 과거에|—',
    ],
    flow: [
      ['🎤', '도입 — 꿈 인터뷰', '14살 학생들에게 **커서 무엇이 되고 싶은지** 물었다.'],
      ['💭', '여러 가지 꿈', '**Many**(의사·교사·우주 비행사) / **Some**(예술가·운동선수·요리사) / **Others**(콘텐츠 크리에이터) — 그리고 **슈퍼히어로**!'],
      ['📱', 'Jenny 의 꿈', '스마트폰으로 **재미있는 영상 만들기**와 **아이디어 나누기**를 좋아한다 → 콘텐츠 크리에이터.'],
      ['🌟', 'Jenny 의 다짐', '사람들이 웃으면 행복하다 → **열심히 노력해서 유명한 크리에이터**가 되겠다.'],
    ],
    cards: [
      {
        covers: [1],
        en: 'I [g:interviewed] [h:a group of] 14-year-old students | about [r:what they want to be] | [h:when they grow up].',
        note: '**해석 도움** — 글의 도입. 글쓴이가 **누구에게 무엇을** 물었는지 알려 준다.',
        points: [
          ['grammar', '**간접의문문 (의문사 + 주어 + 동사)** — {about what they want to be} "그들이 **무엇이** 되고 싶은지에 대해". 의문문 What do they want to be? 가 문장 속에 들어가면 {do} 가 빠지고 **주어+동사** 순서.'],
          ['grammar', '**하이픈으로 이은 형용사** — {14-year-old students} "14살의 학생들". 명사 앞에서 꾸밀 때는 {year} 에 **s 를 붙이지 않는다**(14-years-old ×).'],
          ['grammar', '**시간의 접속사 when** — {when they grow up} "그들이 **자랐을 때**". when 절에서는 미래의 일도 **현재시제**로 쓴다(will grow up ×).'],
          ['vocab', '**a group of** — 한 무리의. 뒤에는 **복수명사**({students}).'],
        ],
      },
      {
        covers: [2],
        en: 'Many children [g:dream of] [r:becoming] doctors, teachers, | or astronauts.',
        note: '**해석 도움** — 가장 **많은** 학생들의 꿈. 뒤에 Some / Others 로 이어진다.',
        points: [
          ['grammar', '**전치사 + 동명사** — {dream of becoming} "~이 **되는 것을** 꿈꾸다". 전치사 {of} 뒤에는 동사원형이 아니라 **-ing**(dream of become ×).'],
          ['grammar', '**A, B, or C** — 셋 이상을 나열할 때는 쉼표로 잇고 마지막 앞에 {or}/{and}.'],
          ['vocab', '**children** — child 의 복수형(불규칙). **astronaut** — 우주 비행사.'],
        ],
      },
      {
        covers: [3],
        en: '[g:Some] want [r:to be] artists, athletes, | or chefs.',
        note: '**해석 도움** — 전체 중 **일부**의 꿈. 다음 문장 Others 와 짝을 이룬다.',
        points: [
          ['grammar', '**Some ~, Others ~** — "**몇몇은** ~, **다른 몇몇은** ~". 전체 중 일부를 차례로 소개할 때 쓴다. 여기서 {Some} 은 Some students 를 줄인 **대명사**.'],
          ['grammar', '**want + to부정사** — {want to be} "~이 **되고 싶다**". want 는 목적어로 **to부정사**를 쓴다(want being ×).'],
          ['vocab', '**athlete** — 운동선수. **chef** — 요리사(ch 를 /ʃ/ 로 발음).'],
        ],
      },
      {
        covers: [4],
        en: '[g:Others] want [r:to be] content creators.',
        note: '**해석 도움** — 또 다른 일부의 꿈 = 콘텐츠 크리에이터. (Jenny 의 꿈과 연결)',
        points: [
          ['grammar', '**others vs. the others** — {Others} "(또) 다른 몇몇" = 남은 사람 중 **일부**. **the others** 는 "나머지 **전부**". 여기서는 Others 뒤에도 다른 꿈(슈퍼히어로)이 나오므로 the others 가 아니다.'],
          ['grammar', '**others = other + 복수명사** — {Others} = Other students. 대명사라 뒤에 명사가 오지 않는다.'],
          ['vocab', '**content creator** — 콘텐츠 크리에이터(영상·글 등을 만드는 사람). **create** 만들다 → **creator** 만드는 사람.'],
        ],
      },
      {
        covers: [5],
        en: '[g:Interestingly], one student said | [r:that] he wants to be a superhero!',
        note: '**해석 도움** — 특이한 꿈 하나를 소개하며 흥미를 끈다(뒤의 Leo 의 꿈).',
        points: [
          ['grammar', '**문장 전체를 꾸미는 부사** — {Interestingly,} "흥미롭게도". 문장 맨 앞에서 쉼표와 함께 **글쓴이의 느낌**을 나타낸다.'],
          ['grammar', '**명사절 접속사 that** — {said that he wants ~} "~**라고** 말했다". that 절이 {said} 의 **목적어**(that 은 생략 가능).'],
          ['grammar', '**one + 단수명사** — {one student} → 대명사 {he}, 동사 {wants}(3인칭 단수 -s).'],
        ],
      },
      {
        covers: [6],
        en: '[g:Here are] the [r:students’] answers.',
        note: '**해석 도움** — 이제부터 학생들의 대답을 하나씩 보여 주겠다는 연결 문장.',
        points: [
          ['grammar', '**Here + be동사 + 주어 (도치)** — {Here are the students’ answers.} "여기 ~이 있다". 주어 {answers} 가 **복수**라 {are}. (Here is + 단수)'],
          ['grammar', '**복수명사의 소유격** — {students’} "학생들의". s 로 끝나는 복수명사는 **아포스트로피(’)만** 붙인다(students’s ×).'],
        ],
      },
      {
        covers: [7],
        en: '[g:Let’s] [r:take a look] together.',
        note: '**해석 도움** — 독자에게 함께 보자고 권하는 말.',
        points: [
          ['grammar', '**Let’s + 동사원형** — "~하자"(제안). Let’s = Let us. 뒤에 **동사원형**(Let’s taking ×).'],
          ['vocab', '**take a look (at)** — 한번 보다, 살펴보다 = **have a look**.'],
        ],
      },
      {
        covers: [8],
        en: 'Jenny: I [g:plan] [r:to become] a content creator | [h:when I grow up].',
        note: '**해석 도움** — 첫 번째 학생 **Jenny** 의 꿈 = 콘텐츠 크리에이터.',
        points: [
          ['grammar', '**plan + to부정사** — {plan to become} "~이 **될 계획이다**". plan·want·hope·wish·decide 는 목적어로 **to부정사**.'],
          ['grammar', '**시간 부사절의 현재시제** — {when I grow up} 미래의 일이지만 **현재시제**(will grow up ×).'],
        ],
      },
      {
        covers: [9],
        en: 'I really [g:like] [r:making] funny and interesting videos | [h:with my smartphone].',
        note: '**해석 도움** — Jenny 가 크리에이터를 꿈꾸는 **이유** — 영상 만들기를 좋아한다.',
        points: [
          ['grammar', '**like + 동명사 / to부정사** — {like making} = **like to make** "만드는 것을 좋아하다". like 는 둘 다 목적어로 쓸 수 있고 뜻이 같다.'],
          ['grammar', '**형용사 A and B** — {funny and interesting videos} 형용사 두 개가 {and} 로 이어져 함께 {videos} 를 꾸민다.'],
          ['vocab', '**with + 도구** — {with my smartphone} "스마트폰**으로**"(수단·도구의 with).'],
        ],
      },
      {
        covers: [10],
        en: '[g:Sharing] my creative ideas [h:with my friends] | [r:is] always exciting.',
        note: '**해석 도움** — 두 번째 이유: 아이디어를 **나누는 것**이 즐겁다.',
        points: [
          ['grammar', '**동명사 주어** — {Sharing my creative ideas with my friends} "~을 **나누는 것은**". 동명사 주어는 **단수** 취급 → {is}(friends 를 보고 are ×).'],
          ['grammar', '**같은 뜻 바꿔 쓰기** — = **To share** my creative ideas ~ is always exciting. = **It** is always exciting **to share** my creative ideas ~(가주어 it, 진주어 to부정사).'],
          ['vocab', '**exciting vs. excited** — 감정을 **일으키는** 것은 -ing({exciting} 신나는), 감정을 **느끼는** 사람은 -ed(excited 신이 난).'],
          ['grammar', '**빈도부사의 위치** — {is always} be동사 **뒤**, 일반동사 앞.'],
        ],
      },
      {
        covers: [11],
        en: '[g:When] people [r:watch] my videos [r:and] [r:laugh out loud], | I [h:feel very happy].',
        note: '**해석 도움** — Jenny 가 행복을 느끼는 순간.',
        points: [
          ['grammar', '**병렬 구조** — {people watch ~ and laugh ~} 하나의 주어 {people} 에 동사 둘이 {and} 로 나란히(같은 형태 — laughs ×, laughing ×).'],
          ['grammar', '**감각동사 feel + 형용사** — {feel very happy} "아주 행복하게 **느끼다**". feel 뒤에는 **형용사**(happily ×).'],
          ['vocab', '**laugh out loud** — 소리 내어 크게 웃다(줄임말 **LOL**).'],
        ],
      },
      {
        covers: [12],
        en: 'I [g:will] [r:work] hard [g:and] [r:become] a famous content creator | [h:in the future].',
        note: '**해석 도움** — Jenny 의 다짐. 꿈을 위해 **노력**하겠다는 말로 마무리.',
        points: [
          ['grammar', '**will + 동사원형 and 동사원형** — {will work ~ and become ~} 조동사 {will} 이 두 동사에 함께 걸린다 → 둘 다 **동사원형**(and becomes ×).'],
          ['grammar', '**부사 hard** — {work hard} "열심히 일하다(노력하다)". hard 는 형용사·부사 모양이 같다. **hardly** 는 "거의 ~않다"로 뜻이 다르다.'],
          ['vocab', '**famous** — 유명한 = well-known. **in the future** — 앞으로, 미래에.'],
        ],
      },
    ],
    prompt: `Photorealistic lifestyle photograph, wide banner composition. A cheerful bright teenager's bedroom desk set up for making videos: a smartphone on a small tripod with a ring light, a colorful notebook full of doodled idea sketches, sticky notes, a small potted plant, a few toys and props for a funny video, a cozy bed and bookshelf in soft focus behind. ${LIGHT}, pastel yellow, mint and soft pink. ${NO}, people, person, office, computer monitor --ar 16:5 --v 8.1 --style raw`,
  },
  {
    no: 2, type: '내용불일치', answer: 4,
    question: 'Mia와 Leo에 관한 윗글의 내용과 일치하지 않는 것은?',
    summary: 'Mia는 아픈 사람들을 돕고 싶어 배려심 있는 의사가 되기를 바라요. 작년에 남동생이 심하게 아팠을 때 친절한 의사 선생님이 도와준 일이 계기가 되었고, 지금은 병원 청소년 봉사 프로그램에 참여하며 과학을 열심히 공부해요. Leo는 하늘을 날며 위험에 처한 사람과 동물을 구하는 용감한 슈퍼히어로가 꿈이에요. 글쓴이는 모든 직업이 중요하니 꿈이 달라도 좋다고 하며, 열심히 노력하고 자신을 믿으면 꿈이 이루어질 거라고 응원해요.',
    mainIdea: 'Every dream is important, so work hard, believe in yourself, and keep dreaming big.',
    titleEn: 'Work Hard, Believe in Yourself, and Dream Big',
    ko: [
      'Mia: 저는 아픈 사람들을 돕고 싶기 때문에 어른이 되면 배려심 있는 의사가 되기를 바라요.',
      '작년에 제 남동생이 몹시 아팠을 때, 친절한 의사 선생님이 그를 도와주셨어요.',
      '제 남동생은 나아졌고 저는 깊이 감사했어요.',
      '지금 저는 시간이 날 때 병원의 청소년 자원봉사 프로그램에 참여해요.',
      '또한, 생명을 구하는 것이 제 꿈이기 때문에 저는 과학을 열심히 공부해요.',
      '저는 많은 사람들을 건강하고 행복하게 만들고 싶어요.',
      'Leo: 제 꿈은 커서 용감한 슈퍼히어로가 되는 거예요.',
      '저는 하늘을 날고 위험한 상황에서 사람들이나 동물들을 구하고 싶어요.',
      '사람들이 도움을 요청하면, 저는 빨리 가서 그들을 도울 거예요.',
      '세상을 안전하고 평화롭게 만드는 것이 제 목표예요.',
      '학생들은 많은 다양한 꿈을 가지고 있다.',
      '나는 각각의 직업이 중요하고 저마다의 방식으로 우리를 돕기 때문에 그것이 좋다고 생각한다.',
      '기억하라, 너는 네가 원하는 무엇이든 될 수 있다.',
      '그저 열심히 노력하고 너 자신을 믿어라!',
      '네 꿈은 이루어질 것이다.',
      '계속 크게 꿈꿔라!',
    ],
    choices: [
      ['Mia wants to help sick people.', '13번 {because I want to help sick people} 과 일치.'],
      ['A kind doctor helped Mia’s brother last year.', '14번 {a kind doctor helped him} 과 일치.'],
      ['Mia studies science hard to save lives.', '17번 {I study science hard because it is my dream to save lives} 와 일치.'],
      ['Leo wants to be a doctor like Mia.', 'Leo 의 꿈은 의사가 아니라 **용감한 슈퍼히어로**다(19번). **정답**.'],
      ['Leo wants to rescue people and animals.', '20번 {rescue people or animals from dangerous situations} 와 일치.'],
    ],
    vocab: [
      'caring|형|배려하는, 보살피는|kind|cold 차가운|care 돌보다',
      'adult|명|어른, 성인|grown-up|child 아이|adulthood 성인기',
      'terribly|부|몹시, 심하게|very|—|terrible 끔찍한',
      'get better|숙|(병이) 나아지다|recover|get worse 악화되다|—',
      'deeply|부|깊이, 몹시|—|—|deep 깊은',
      'grateful|형|감사하는, 고마워하는|thankful|ungrateful 고마워할 줄 모르는|gratitude 감사',
      'youth|명|청소년, 젊음|—|old age 노년|young 젊은',
      'volunteer|명|자원봉사자; 자원봉사의|—|—|volunteer 자원하다(동)',
      'save lives|숙|생명을 구하다|rescue|—|life-lives(복수)',
      'brave|형|용감한|bold|afraid 두려워하는|bravery 용기',
      'rescue|동|구하다, 구조하다|save|—|rescuer 구조자',
      'situation|명|상황|condition|—|—',
      'call for help|숙|도움을 요청하다|—|—|—',
      'peaceful|형|평화로운|calm|violent 폭력적인|peace 평화',
      'unique|형|독특한, 고유한|special|common 흔한|—',
      'believe in|숙|~을 믿다(신뢰하다)|trust|doubt 의심하다|belief 믿음',
      'come true|숙|(꿈이) 이루어지다|—|—|—',
    ],
    flow: [
      ['🩺', 'Mia — 의사의 꿈', '아픈 사람을 돕고 싶다 ← 남동생을 도와준 **친절한 의사**에게 감사 → 봉사 프로그램 참여·과학 공부.'],
      ['🦸', 'Leo — 슈퍼히어로의 꿈', '하늘을 날며 **위험에 처한 사람·동물을 구조** → 세상을 **안전하고 평화롭게**.'],
      ['🌈', '모든 꿈은 소중하다', '꿈은 저마다 다르지만 **모든 직업은 중요**하고 각자의 방식으로 우리를 돕는다.'],
      ['💪', '응원의 메시지', '원하는 무엇이든 될 수 있다 — **열심히 노력하고 자신을 믿어라**, **Keep dreaming big!**'],
    ],
    cards: [
      {
        covers: [13],
        en: 'Mia: I [g:hope] [r:to be] a caring doctor | [h:when I become an adult] | [g:because] I want [r:to help] sick people.',
        note: '**해석 도움** — 두 번째 학생 **Mia** 의 꿈과 **이유**(because 절).',
        points: [
          ['grammar', '**hope + to부정사** — {hope to be} "~이 **되기를 바라다**". hope 는 목적어로 to부정사(hope being ×).'],
          ['grammar', '**이유의 접속사 because** — {because I want to help ~} "~하고 싶기 **때문에**". because 뒤에는 **주어 + 동사**.'],
          ['vocab', '**become an adult** = **grow up** "어른이 되다". **caring** — 배려하는, 남을 보살피는.'],
        ],
      },
      {
        covers: [14],
        en: '[g:When] my younger brother [r:was] [h:terribly] sick last year, | a kind doctor [r:helped] him.',
        note: '**해석 도움** — Mia 가 의사를 꿈꾸게 된 **계기**(과거의 경험).',
        points: [
          ['grammar', '**과거시제 일치** — {last year} 가 있으므로 {was} / {helped} 모두 **과거형**.'],
          ['grammar', '**부사 + 형용사** — {terribly sick} "**몹시** 아픈". 부사 {terribly} 가 형용사 {sick} 을 꾸민다.'],
          ['vocab', '**younger brother** = **little brother**(15번) "남동생". 같은 사람을 다른 말로 받는다.'],
        ],
      },
      {
        covers: [15],
        en: 'My little brother [g:got better] | and I was [h:deeply] [r:grateful].',
        note: '**해석 도움** — 결과: 동생이 나았고, Mia 는 깊이 감사했다.',
        points: [
          ['grammar', '**get + 비교급** — {got better} "(병이) 나아졌다". get 은 "~하게 되다"(상태 변화). get-**got**-got.'],
          ['grammar', '**be동사 + 형용사** — {was grateful} "감사했다". {deeply} 는 형용사를 꾸미는 **부사**.'],
          ['vocab', '**grateful** = thankful 감사하는. (great 와 철자 혼동 주의)'],
        ],
      },
      {
        covers: [16],
        en: 'Now, I [g:join] the [r:youth volunteer program] [h:at the hospital] | [h:when I have free time].',
        note: '**해석 도움** — Mia 가 꿈을 위해 **지금 하고 있는 일** ①.',
        points: [
          ['grammar', '**현재시제 — 습관·반복** — {I join ~ when I have free time} "시간이 날 때(마다) 참여한다". 지금 반복하는 일은 **현재시제**.'],
          ['grammar', '**명사 + 명사** — {youth volunteer program} 앞의 명사들이 형용사처럼 뒤 명사를 꾸민다 "청소년 자원봉사 프로그램".'],
          ['vocab', '**volunteer** — 자원봉사(자). **free time** — 여가 시간.'],
        ],
      },
      {
        covers: [17],
        en: 'Also, I study science hard | [g:because] [r:it] is my dream | [r:to save lives].',
        note: '**해석 도움** — 꿈을 위해 하는 일 ②: 과학 공부. 이유 = 생명을 구하는 것이 꿈이라서.',
        points: [
          ['grammar', '**가주어 it, 진주어 to부정사** — {it is my dream to save lives} "생명을 **구하는 것이** 내 꿈이다". {it} 은 뜻이 없고 진짜 주어는 {to save lives}. = because **to save lives is my dream** = because **my dream is to save lives**.'],
          ['grammar', '**because + 절** — because 뒤에 주어({it}) + 동사({is}). (because of + 명사)'],
          ['vocab', '**save lives** — 생명을 구하다. {life} 의 복수형은 **lives**(f → ves).'],
        ],
      },
      {
        covers: [18],
        en: 'I [g:wish] [r:to make] [h:many people] [h:healthy and happy].',
        note: '**해석 도움** — Mia 의 최종 바람.',
        points: [
          ['grammar', '**5형식 make + 목적어 + 형용사** — {make many people healthy and happy} "많은 사람들을 **건강하고 행복하게** 만들다". 목적어 뒤에 **형용사**(healthily ×, happily ×).'],
          ['grammar', '**wish + to부정사** — {wish to make} "~하기를 바라다"(= hope to).'],
        ],
      },
      {
        covers: [19],
        en: 'Leo: My dream [g:is] [r:to become] a brave superhero | [h:when I grow up].',
        note: '**해석 도움** — 세 번째 학생 **Leo** = 5번 문장의 "슈퍼히어로가 되고 싶은 학생".',
        points: [
          ['grammar', '**to부정사의 명사적 용법(보어)** — {My dream is to become ~} "내 꿈은 ~이 **되는 것**이다". to부정사가 be동사 뒤에서 **보어**. = becoming 으로도 쓸 수 있다.'],
          ['vocab', '**brave** — 용감한 = bold. **superhero** — 슈퍼히어로.'],
        ],
      },
      {
        covers: [20],
        en: 'I want [r:to fly] in the sky [g:and] [r:rescue] people or animals | [h:from dangerous situations].',
        note: '**해석 도움** — 슈퍼히어로로서 하고 싶은 일 두 가지(날기·구조하기).',
        points: [
          ['grammar', '**to부정사의 병렬** — {want to fly ~ and (to) rescue ~} {and} 뒤의 {to} 는 반복되지 않아 **생략**됐다 → {rescue} 는 동사원형.'],
          ['grammar', '**rescue A from B** — "B 로부터 A 를 구하다". protect A from B 와 같은 짜임.'],
          ['vocab', '**rescue** = save 구하다. **dangerous situation** — 위험한 상황.'],
        ],
      },
      {
        covers: [21],
        en: '[g:When] people [r:call for help], | I [g:will] go fast [r:and] help them.',
        note: '**해석 도움** — Leo 의 다짐: 도움 요청에 빨리 달려가겠다.',
        points: [
          ['grammar', '**시간 부사절은 현재, 주절은 미래** — {When people call for help, I will go ~}. when 절은 미래 일이라도 **현재시제**(will call ×), 주절은 {will}.'],
          ['grammar', '**부사 fast** — {go fast} "빨리 가다". fast 는 형용사·부사 모양이 같다(fastly ×).'],
          ['vocab', '**call for help** — 도움을 요청하다.'],
        ],
      },
      {
        covers: [22],
        en: '[g:Making] the world [h:safe and peaceful] | [r:is] my goal.',
        note: '**해석 도움** — Leo 의 최종 목표.',
        points: [
          ['grammar', '**동명사 주어 → 단수 동사** — {Making the world safe and peaceful} "세상을 안전하고 평화롭게 **만드는 것은**" → {is}.'],
          ['grammar', '**같은 뜻 바꿔 쓰기** — = **To make** the world safe and peaceful is my goal. = **It** is my goal **to make** the world safe and peaceful.'],
          ['grammar', '**make + 목적어 + 형용사** — {make the world safe and peaceful} 목적어 뒤에 **형용사**(18번과 같은 짜임).'],
        ],
      },
      {
        covers: [23],
        en: 'Students have [h:many different] dreams.',
        note: '**해석 도움** — 맺음말 시작. 세 학생의 이야기를 정리한다.',
        points: [
          ['grammar', '**many + 복수명사** — {many different dreams} many 는 **셀 수 있는** 명사의 복수형 앞(셀 수 없으면 much).'],
          ['vocab', '**different** — 다른, 다양한 ↔ same. **difference** 차이(명).'],
        ],
      },
      {
        covers: [24],
        en: 'I think [g:it] is good | [h:because] [g:each job] [r:is] important [h:and] [r:helps] us | in unique ways.',
        note: '**해석 도움** — 꿈이 다양한 것이 좋은 이유: 모든 직업이 **중요**하고 각자의 방식으로 우리를 **돕는다**.',
        points: [
          ['grammar', '**each + 단수명사 + 단수동사** — {each job is ~ and helps ~} each 는 "각각의" → 뒤 명사·동사 모두 **단수**(each jobs ×, help ×).'],
          ['grammar', '**병렬 구조** — {is important and helps us} 주어 {each job} 에 동사 두 개가 {and} 로 연결 → 둘 다 3인칭 단수형.'],
          ['grammar', '**that 생략 + 대명사 it** — {I think (that) it is good} {it} 은 앞 문장 전체(학생들이 다양한 꿈을 가진 것)를 가리킨다.'],
          ['vocab', '**unique** — 독특한, 고유한. **in ~ ways** — ~한 방식으로.'],
        ],
      },
      {
        covers: [25],
        en: '[g:Remember], you can be [r:anything] [h:you want].',
        note: '**해석 도움** — 독자(학생)에게 직접 건네는 응원.',
        points: [
          ['grammar', '**명령문** — {Remember,} 주어 없이 **동사원형**으로 시작하는 명령문 "기억해라".'],
          ['grammar', '**목적격 관계대명사 생략** — {anything (that) you want} "네가 원하는 **어떤 것이든**". 뒤의 {want} 의 목적어가 빠져 있다.'],
          ['grammar', '**조동사 can + 동사원형** — {can be} "~이 될 수 있다"(가능).'],
        ],
      },
      {
        covers: [26],
        en: '[g:Just] [r:work] hard [g:and] [r:believe in] [h:yourself]!',
        note: '**해석 도움** — 꿈을 이루는 두 가지 방법: 노력 + 자기 믿음.',
        points: [
          ['grammar', '**명령문의 병렬** — {work hard and believe in yourself} 동사원형 두 개를 {and} 로 연결.'],
          ['grammar', '**재귀대명사** — {yourself} "너 자신". 명령문의 숨은 주어가 {you} 라 목적어도 **yourself**(you ×). myself / himself / herself / ourselves / themselves.'],
          ['vocab', '**believe in** — ~을 믿다(신뢰하다). believe A 는 "A 의 말을 믿다"와 구별.'],
        ],
      },
      {
        covers: [27],
        en: 'Your dream [g:will] [r:come true].',
        note: '**해석 도움** — 노력과 믿음의 결과.',
        points: [
          ['vocab', '**come true** — (꿈·소원이) **이루어지다**. come 뒤의 형용사 {true} 가 "~하게 되다"의 결과를 나타낸다.'],
          ['grammar', '**will + 동사원형** — 미래의 예측 "~할 것이다"(will comes ×).'],
        ],
      },
      {
        covers: [28],
        en: '[g:Keep] [r:dreaming] big!',
        note: '**해석 도움** — 글 전체의 마지막 응원 문장.',
        points: [
          ['grammar', '**keep + 동명사** — {Keep dreaming} "**계속** 꿈꿔라". keep 은 목적어로 **-ing**(keep to dream ×). enjoy·finish·stop 도 동명사를 쓴다.'],
          ['vocab', '**dream big** — 크게 꿈꾸다. 여기서 {big} 은 "크게"라는 **부사**처럼 쓰였다.'],
        ],
      },
    ],
    prompt: `Photorealistic still-life photograph, wide banner composition. A bright clean table seen from slightly above: on the left a doctor's stethoscope resting on an open science notebook with a small model of a heart and a microscope, on the right a folded red superhero cape and a toy rescue helicopter, in the middle a small jar of colorful paper stars, a clear blue sky visible through a big window behind. ${LIGHT}, sky blue, white and warm red. ${NO}, people, person, hospital bed, blood, needle --ar 16:5 --v 8.1 --style raw`,
  },
];

let off = 0;
for (const c of chapters) {
  for (const card of c.cards) card.covers = card.covers.map(n => n - off);
  writeChapter('PR6', SOURCE, c);
  off += SOURCE.find(x => x.no === c.no).sentences.length;
}
