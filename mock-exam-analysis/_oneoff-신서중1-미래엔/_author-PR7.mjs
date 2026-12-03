/* 신서중1 미래엔 추가지문 — Which Language Has the Most Words? 본문분석 저작
 * 실행: node _author-PR7.mjs  → data/PR7/1.json  (본문암기 build-memorize.mjs 도 이 passage_ko 를 읽는다)
 * 해석은 워크시트에 없어 새로 썼다(중1 눈높이, 문장 단위 1:1). 문장마다 카드 1개.
 * 문제: 워크시트 1번 발문(영어 단어 발달에 가장 영향을 끼치지 않은 것)은 사진에서 보기가 잘려
 *       보기 5개를 본문 근거로 새로 구성했다(hide_answer 라 choices 는 인쇄 안 됨).
 * ⚠️ 낫표·꺾쇠 괄호는 PDF 빈칸 렌더 — 일반 괄호로 쓴다. ★ data/PR7 을 직접 고치지 말 것. */
import { writeChapter } from './_author.mjs';
import { SOURCE } from './_SOURCE-PR7.js';

const LIGHT = 'natural soft diffused daylight, bright airy room, high-key exposure, low contrast, true-to-life color, sharp focus';
const NO = '--no people, person, face, hands, text, letters, words, numbers, writing, signage, logo, watermark, flags, golden hour, sunset, dramatic lighting, neon, night, heavy shadows, dark moody grading';

const chapters = [
  {
    no: 1, type: '내용(영향 X)', answer: 2,
    question: '윗글에서 역사적으로 영어 단어의 발달에 영향을 끼치지 않은 것은?',
    summary: '단어가 가장 많은 언어가 무엇인지에 대해서는 몇 가지 답이 있어요. 어떤 사람들은 영어라고 하는데, 그 이유는 역사에 있어요. 게르만어인 영어는 독일어·네덜란드어와 뿌리가 같고, 발달하면서 프랑스어와 라틴어의 영향을 크게 받아 많은 단어를 받아들였으며, 세계 공용어가 되면서 전 세계의 새 단어도 더했어요. 다른 사람들은 사전 표제어 수가 많은 한국어라고 해요. 한국어 개방형 사전에는 100만 개가 넘는 단어가 있지만, 영어에서 현재 실제로 쓰이는 단어는 약 17만 개예요.',
    mainIdea: 'There are two possible answers to which language has the most words: English, because of its history, and Korean, because of its dictionary entries.',
    titleEn: 'English or Korean: Which Has More Words?',
    ko: [
      '어떤 언어가 가장 많은 단어를 가지고 있을까?',
      '그것은 대답하기 쉬운 질문처럼 보인다.',
      '하지만, 가능한 답이 두어 개 있다.',
      '어떤 사람들은 영어가 다른 어떤 언어보다 더 많은 단어를 가지고 있다고 말한다.',
      '그 이유는 역사적인 것이다.',
      '영어는 게르만어(게르만 어족의 언어)이다.',
      '영어는 독일어, 네덜란드어와 공통의 뿌리를 공유한다.',
      '영어가 발달하면서, 프랑스어와 라틴어 또한 영어에 크게 영향을 미쳤다.',
      '결국, 영어는 그 언어들로부터 많은 단어를 받아들였다.',
      '또한, 영어가 세계적인 언어가 되면서, 영어는 전 세계로부터 많은 새로운 단어를 더했다.',
      '다른 사람들은 사전의 높은 표제어 수 때문에 한국어가 가장 많은 단어를 가지고 있다고 말한다.',
      '위키백과에 따르면, 한국어는 개방형 사전에 100만 개가 넘는 단어가 있는 반면, 일본어는 약 50만 개가 있다.',
      '영어는 현재 실제로 쓰이는 단어가 약 17만 개뿐이다.',
      '사실, 많은 한국어 단어는 중국어에서 왔고, 몇몇 새로운 단어는 영어와 다른 언어들에서 왔다.',
    ],
    choices: [
      ['French', '8번 {French and Latin also heavily affected it} — 프랑스어는 영어에 **크게 영향을 미쳤다**.'],
      ['Chinese', '중국어는 **한국어** 단어의 출처로만 나온다(14번 {many Korean words come from Chinese}). 영어의 발달과는 관계가 언급되지 않는다. **정답**.'],
      ['Latin', '8번 — 라틴어도 프랑스어와 함께 영어에 큰 영향을 주었고, 9번에서 영어는 이 언어들의 단어를 많이 받아들였다.'],
      ['German', '7번 {shares a common root with German and Dutch} — 독일어는 영어와 **뿌리가 같은** 언어다.'],
      ['Dutch', '7번 — 네덜란드어도 독일어와 함께 영어와 **공통의 뿌리**를 가진다.'],
    ],
    vocab: [
      'language|명|언어|tongue|—|linguist 언어학자',
      'seem like|숙|~처럼 보이다, ~인 것 같다|look like|—|—',
      'a couple of|숙|두어 개의, 몇 개의|a few|—|couple 한 쌍',
      'possible|형|가능한|—|impossible 불가능한|possibility 가능성',
      'historical|형|역사적인, 역사와 관련된|—|—|history 역사',
      'Germanic|형|게르만 어족의|—|—|German 독일어; 독일의',
      'share|동|공유하다, 함께 가지다|—|—|share 몫(명)',
      'common|형|공통의; 흔한|shared|different 다른|commonly 흔히',
      'root|명|뿌리, 근원|origin|—|—',
      'develop|동|발달하다, 성장하다|grow|—|development 발달',
      'heavily|부|크게, 심하게|greatly|lightly 가볍게|heavy 무거운',
      'affect|동|~에 영향을 미치다|influence|—|effect 영향(명)',
      'adopt|동|받아들이다, 채택하다|take in|reject 거부하다|adoption 채택',
      'global|형|세계적인|worldwide|local 지역의|globe 지구',
      'entry|명|(사전의) 표제어; 입장|—|exit 출구|enter 들어가다',
      'according to|전|~에 따르면|—|—|accord 일치하다',
      'while|접|~인 반면에; ~하는 동안|whereas|—|—',
      'currently|부|현재, 지금|now|—|current 현재의',
    ],
    flow: [
      ['❓', '질문 — 단어가 가장 많은 언어는?', '쉬워 보이지만 **가능한 답이 두어 개** 있다(However).'],
      ['📜', '답 1 — 영어(역사적 이유)', '게르만어 → 독일어·네덜란드어와 **같은 뿌리** + 프랑스어·라틴어의 **큰 영향**으로 단어 수용 + **세계 공용어**가 되며 새 단어 추가.'],
      ['📚', '답 2 — 한국어(사전 표제어 수)', '위키백과: 한국어 개방형 사전 **100만 개 이상** / 일본어 약 **50만** / 영어는 현재 쓰이는 단어 약 **17만**.'],
      ['🌏', '덧붙임 — 한국어 단어의 출처', '많은 한국어 단어는 **중국어**에서, 몇몇 새 단어는 **영어 등 다른 언어**에서 왔다.'],
    ],
    cards: [
      {
        covers: [1],
        en: '[g:Which] language has [r:the most] words?',
        note: '**해석 도움** — 글 전체가 답하려는 **질문**(제목과 같음).',
        points: [
          ['grammar', '**의문형용사 which + 명사** — {Which language} "어떤 언어가". {which} 가 명사 앞에서 "어느/어떤"의 뜻으로 꾸민다. 의문사가 **주어**라 뒤에 바로 동사 {has}(does ~ have ×).'],
          ['grammar', '**최상급 the most + 명사** — {the most words} "가장 많은 단어". many/much 의 최상급은 **most**, 앞에 **the**.'],
        ],
      },
      {
        covers: [2],
        en: 'It [g:seems like] an easy question | [r:to answer].',
        note: '**해석 도움** — "쉬워 보인다" → 다음 문장 However 로 반전이 온다.',
        points: [
          ['grammar', '**seem like + 명사** — {seems like an easy question} "쉬운 질문**처럼 보인다**". seem 뒤에 형용사가 오면 like 없이(It seems easy.).'],
          ['grammar', '**to부정사의 형용사적 용법** — {an easy question to answer} "대답하기 쉬운 질문". to부정사가 앞의 명사 {question} 을 꾸민다.'],
        ],
      },
      {
        covers: [3],
        en: '[g:However], [h:there are] [r:a couple of] possible answers.',
        note: '**해석 도움** — **반전**: 쉬워 보였지만 답이 하나가 아니다.',
        points: [
          ['reading', '**However** — "하지만, 그러나". 앞 내용과 **반대**되는 말을 이끄는 연결어(문장 앞, 쉼표와 함께).'],
          ['grammar', '**there are + 복수명사** — {there are ~ answers} "~이 있다". 뒤의 명사가 복수라 {are}.'],
          ['vocab', '**a couple of** — 두어 개의(둘 또는 몇 개). 뒤에 **복수명사**.'],
        ],
      },
      {
        covers: [4],
        en: '[g:Some] say [h:that] English has [r:more] words | [r:than any other language].',
        note: '**해석 도움** — 첫 번째 답: **영어**. Some ~ 은 11번 Others ~ 와 짝을 이룬다.',
        points: [
          ['grammar', '**비교급 + than any other + 단수명사 = 최상급** — {more words than any other language} "다른 **어떤** 언어보다 더 많은" = 가장 많은. any other 뒤에는 **단수명사**(languages ×).'],
          ['grammar', '**Some ~ / Others ~** — "어떤 사람들은 ~, 다른 사람들은 ~". 서로 다른 의견을 소개하는 짜임(11번 Others 와 연결).'],
          ['grammar', '**명사절 that** — {say that ~} "~라고 말하다". that 절이 {say} 의 목적어.'],
        ],
      },
      {
        covers: [5],
        en: 'The [r:reason] is [g:historical].',
        note: '**해석 도움** — 영어의 단어가 많은 이유는 **역사**에 있다 → 6~10번이 그 역사.',
        points: [
          ['vocab', '**historical vs. history** — {historical} 역사적인(형용사, be동사의 보어) / history 역사(명사). **historic**(역사적으로 중요한)과도 구별.'],
          ['grammar', '**2형식 주어 + be동사 + 형용사** — {The reason is historical.} 형용사가 주어를 설명하는 **보어**.'],
        ],
      },
      {
        covers: [6],
        en: 'English is [r:a Germanic language].',
        note: '**해석 도움** — 역사적 이유 ① 영어의 **출신**: 게르만어. (워크시트 각주: Germanic 게르만 어족의)',
        points: [
          ['vocab', '**Germanic** — 게르만 어족의. 독일어(German)·네덜란드어(Dutch)·영어 등이 속한 언어 무리.'],
          ['grammar', '**관사 a + 자음 발음** — {a Germanic} G 가 /dʒ/ 자음 소리라 **a**(an ×).'],
        ],
      },
      {
        covers: [7],
        en: 'It [g:shares] a common [r:root] | [h:with German and Dutch].',
        note: '**해석 도움** — {It} = English. 영어는 독일어·네덜란드어와 **뿌리가 같다**.',
        points: [
          ['grammar', '**share A with B** — "A 를 B 와 공유하다(함께 가지다)". 주어 {It}(3인칭 단수)이라 {shares}.'],
          ['vocab', '**common** — 공통의(여기) / 흔한. **root** — 뿌리, 근원(언어의 기원).'],
        ],
      },
      {
        covers: [8],
        en: '[g:As] English developed, | French and Latin also [h:heavily] [r:affected] it.',
        note: '**해석 도움** — 역사적 이유 ② 프랑스어·라틴어의 **큰 영향**. {it} = English.',
        points: [
          ['grammar', '**접속사 as (~하면서, ~함에 따라)** — {As English developed} "영어가 **발달하면서**". 시간의 흐름에 따른 변화를 나타낸다(10번도 같은 as).'],
          ['vocab', '**affect vs. effect** — {affect} ~에 영향을 미치다(**동사**) / effect 영향(**명사**). **heavily** — 크게, 심하게.'],
          ['grammar', '**복수 주어 + 과거 동사** — 주어 {French and Latin}(둘) → 과거형 {affected} 는 수에 관계없이 같다.'],
        ],
      },
      {
        covers: [9],
        en: '[g:After all], English [r:adopted] many words | [h:from them].',
        note: '**해석 도움** — 8번의 결과: 영어는 프랑스어·라틴어의 단어를 많이 **받아들였다**. {them} = French and Latin.',
        points: [
          ['vocab', '**adopt A from B** — B 로부터 A 를 받아들이다(채택하다). (adapt 적응하다와 철자 혼동 주의)'],
          ['vocab', '**After all** — 결국, 어쨌든(앞 내용의 결과·근거를 덧붙임).'],
          ['grammar', '**대명사 them** — 앞의 복수 명사 {French and Latin} 을 가리키는 목적격 대명사.'],
        ],
      },
      {
        covers: [10],
        en: 'Also, [g:as] English [r:became] a global language, | it [r:added] many new words | [h:from around the world].',
        note: '**해석 도움** — 역사적 이유 ③ **세계 공용어**가 되며 전 세계의 새 단어를 더했다.',
        points: [
          ['grammar', '**접속사 as (~하면서)** — {as English became a global language} "영어가 세계적인 언어가 **되면서**"(8번과 같은 쓰임).'],
          ['grammar', '**불규칙 과거형** — become-**became**-become. 규칙 과거형 {added}(add + ed).'],
          ['vocab', '**global** — 세계적인 ↔ local. **from around the world** — 전 세계로부터.'],
        ],
      },
      {
        covers: [11],
        en: '[g:Others] say [h:that] Korean has [r:the most] words | [g:because of] the high [r:entry] count | in its dictionaries.',
        note: '**해석 도움** — 두 번째 답: **한국어**. 이유는 사전의 **표제어 수**.',
        points: [
          ['grammar', '**because of + 명사(구)** — {because of the high entry count} "높은 표제어 수 **때문에**". because 뒤에는 **절**(주어+동사), because of 뒤에는 **명사**.'],
          ['grammar', '**Others** — 4번 {Some} 과 짝. "다른 사람들은"(Other people). 뒤에 명사가 없는 **대명사**.'],
          ['vocab', '**entry count** — 표제어 수(사전에 실린 단어의 수). {its} = Korean’s.'],
        ],
      },
      {
        covers: [12],
        en: '[g:According to] Wikipedia, | Korean has [r:over] one million words | in its open dictionary, | [g:while] Japanese has [r:about] half a million.',
        note: '**해석 도움** — 11번의 **근거**: 한국어 100만 개 이상 vs. 일본어 약 50만 개.',
        points: [
          ['grammar', '**대조의 접속사 while** — {while Japanese has ~} "~인 **반면에**". 두 대상을 견줄 때 쓴다("~하는 동안"의 뜻도 있다).'],
          ['vocab', '**According to** — ~에 따르면(출처 밝히기). **over** = more than ~ 이상 / **about** = around 약.'],
          ['vocab', '**숫자 읽기** — one million 100만 / half a million 50만. million 앞에 숫자가 오면 **s 를 붙이지 않는다**(one millions ×).'],
        ],
      },
      {
        covers: [13],
        en: 'English has [g:only] [r:about 170,000 words] | [h:currently in active use].',
        note: '**해석 도움** — 영어와의 비교: 실제로 쓰이는 단어는 약 17만 개**뿐**(only).',
        points: [
          ['vocab', '**in active use** — 실제로(활발히) 쓰이는. **currently** — 현재, 지금.'],
          ['grammar', '**숫자 읽기** — 170,000 = **one hundred (and) seventy thousand**. thousand 에도 s 를 붙이지 않는다.'],
          ['reading', '**only** — "~뿐"이라는 말로 한국어(100만 이상)와의 **차이**를 강조한다.'],
        ],
      },
      {
        covers: [14],
        en: '[g:In fact], many Korean words [r:come from] Chinese, | and some new words [r:are from] English | and other languages.',
        note: '**해석 도움** — 한국어 단어의 **출처**: 많은 단어는 중국어, 몇몇 새 단어는 영어·다른 언어. (중국어는 영어가 아니라 **한국어**에 영향을 준 언어다)',
        points: [
          ['grammar', '**come from = be from** — "~에서 오다(나오다)". 같은 문장 안에서 {come from} 과 {are from} 을 바꿔 썼다.'],
          ['vocab', '**In fact** — 사실, 실제로(앞 내용을 덧붙여 설명).'],
          ['grammar', '**many / some + 복수명사** — {many Korean words} {some new words} 셀 수 있는 명사의 복수형 → 동사도 복수({come} / {are}).'],
        ],
      },
    ],
    prompt: `Photorealistic still-life photograph, wide banner composition. A bright library reading table with several thick old dictionaries stacked and open with plain blank cream pages, a vintage globe beside them, a magnifying glass and wooden letter-free alphabet blocks scattered, a tall bookshelf in soft focus behind, soft window light. ${LIGHT}, warm cream, soft blue globe and natural wood. ${NO}, computer, phone, map labels --ar 16:5 --v 8.1 --style raw`,
  },
];

let off = 0;
for (const c of chapters) {
  for (const card of c.cards) card.covers = card.covers.map(n => n - off);
  writeChapter('PR7', SOURCE, c);
  off += SOURCE.find(x => x.no === c.no).sentences.length;
}
