import { Locale } from './i18n';

export type VarkModality = 'V' | 'A' | 'R' | 'K';
export type KolbDimension = 'CE' | 'RO' | 'AC' | 'AE';
export type GardnerIntelligence = 'LOG' | 'LIN' | 'SPA' | 'MUS' | 'KIN' | 'INTER' | 'INTRA';

export interface QuestionOption {
  text: { ko: string; en: string };
  value: VarkModality | KolbDimension;
}

export interface KolbQuestionOption {
  text: { ko: string; en: string };
  value: KolbDimension;
}

export interface Question {
  id: string;
  question: { ko: string; en: string };
  options: QuestionOption[];
}

export interface LikertQuestion {
  id: string;
  statement: { ko: string; en: string };
  intelligence: GardnerIntelligence;
}

import { getVarkQuestions } from './questionsandresults';

// Use questions from questionsandresults.json
export const varkQuestions: Question[] = getVarkQuestions();

// Legacy questions (kept for reference, but not used)
export const varkQuestionsLegacy: Question[] = [
  {
    id: 'VARK-01',
    question: {
      ko: '새로운 주제를 처음 배울 때, 나는 보통…',
      en: 'When I start learning a new topic, I usually…',
    },
    options: [
      { text: { ko: '그림/도표로 전체 구조를 먼저 본다.', en: 'I look for diagrams to see the big picture.' }, value: 'V' },
      { text: { ko: '누군가 설명해주는 걸 듣거나 대화로 이해한다.', en: 'I listen to an explanation or discuss it.' }, value: 'A' },
      { text: { ko: '글로 된 개요나 정의를 읽는다.', en: 'I read a written overview/definitions.' }, value: 'R' },
      { text: { ko: '직접 해보거나 예시를 따라 해본다.', en: 'I try it hands-on with examples.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-02',
    question: {
      ko: '회의/수업 내용을 기억하려면…',
      en: 'To remember what I learned in a class/meeting…',
    },
    options: [
      { text: { ko: '슬라이드, 차트, 색 표시가 도움이 된다.', en: 'Slides, charts, and color cues help.' }, value: 'V' },
      { text: { ko: '녹음해서 다시 듣는 게 좋다.', en: 'Re-listening to audio helps.' }, value: 'A' },
      { text: { ko: '노트를 자세히 적고 다시 읽는다.', en: 'I take detailed notes and reread them.' }, value: 'R' },
      { text: { ko: '실습/과제로 적용해보면 잘 기억난다.', en: 'I remember by applying it in tasks.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-03',
    question: {
      ko: '길을 찾을 때 나는…',
      en: 'When finding my way, I…',
    },
    options: [
      { text: { ko: '지도를 보고 방향을 잡는다.', en: 'Prefer maps/visual navigation.' }, value: 'V' },
      { text: { ko: '사람에게 길을 물어 설명을 듣는다.', en: 'Ask for spoken directions.' }, value: 'A' },
      { text: { ko: '주소/지시를 글로 읽고 따라간다.', en: 'Follow written directions.' }, value: 'R' },
      { text: { ko: '한 번 가보면서 몸으로 익힌다.', en: 'Learn by walking/driving it once.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-04',
    question: {
      ko: '새로운 앱/도구를 배울 때 가장 편한 것은…',
      en: 'When learning a new app/tool, I prefer…',
    },
    options: [
      { text: { ko: '화면 캡처/튜토리얼 이미지로 따라 하기', en: 'Visual walkthroughs' }, value: 'V' },
      { text: { ko: '누군가 옆에서 말로 알려주기', en: 'Spoken guidance' }, value: 'A' },
      { text: { ko: '사용 설명서/문서 읽기', en: 'Reading documentation' }, value: 'R' },
      { text: { ko: '일단 눌러보며 시행착오', en: 'Trial-and-error' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-05',
    question: {
      ko: '시험/발표 준비를 할 때…',
      en: 'When preparing for an exam/presentation…',
    },
    options: [
      { text: { ko: '마인드맵/도식으로 정리한다.', en: 'I make mind maps/diagrams.' }, value: 'V' },
      { text: { ko: '소리 내서 설명하거나 스터디로 말한다.', en: 'I explain out loud or discuss.' }, value: 'A' },
      { text: { ko: '요약 노트를 작성하고 반복해서 읽는다.', en: 'I write and reread summaries.' }, value: 'R' },
      { text: { ko: '문제를 직접 풀거나 연습해본다.', en: 'I practice with problems/drills.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-06',
    question: {
      ko: '복잡한 개념을 이해할 때…',
      en: 'To understand a complex concept…',
    },
    options: [
      { text: { ko: '흐름도/구조도를 보면 이해가 빠르다.', en: 'Flowcharts help me most.' }, value: 'V' },
      { text: { ko: '예시를 듣고 질문하며 이해한다.', en: 'Talking through it helps.' }, value: 'A' },
      { text: { ko: '정의와 근거를 글로 정리하면 명확해진다.', en: 'Writing definitions clarifies it.' }, value: 'R' },
      { text: { ko: '실제 사례에 적용해보면 감이 온다.', en: 'Applying it makes it click.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-07',
    question: {
      ko: '팀에서 정보를 공유할 때 선호는…',
      en: 'For sharing info in a team, I prefer…',
    },
    options: [
      { text: { ko: '한 장 요약 도표/인포그래픽', en: 'One-page visual summary' }, value: 'V' },
      { text: { ko: '짧은 브리핑/구두 설명', en: 'Quick verbal briefing' }, value: 'A' },
      { text: { ko: '문서/메모로 정리한 글', en: 'Written doc/notes' }, value: 'R' },
      { text: { ko: '데모/실제로 보여주기', en: 'Live demo' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-08',
    question: {
      ko: '새로운 레시피/요리를 배울 때…',
      en: 'When learning a new recipe…',
    },
    options: [
      { text: { ko: '사진/영상으로 단계 확인', en: 'Photos/videos' }, value: 'V' },
      { text: { ko: '누가 말로 설명해주는 걸 듣기', en: 'Listen to instructions' }, value: 'A' },
      { text: { ko: '레시피를 글로 읽기', en: 'Read recipe text' }, value: 'R' },
      { text: { ko: '직접 만들며 감으로 조절', en: 'Learn by cooking it' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-09',
    question: {
      ko: '책/자료를 볼 때 나는…',
      en: 'When using study materials, I…',
    },
    options: [
      { text: { ko: '표, 그림, 강조 표시가 많을수록 좋다.', en: 'Like visuals and highlights.' }, value: 'V' },
      { text: { ko: '오디오북/강의가 있으면 더 좋다.', en: 'Prefer audio alongside.' }, value: 'A' },
      { text: { ko: '글이 논리적으로 정리된 자료가 좋다.', en: 'Prefer well-structured text.' }, value: 'R' },
      { text: { ko: '연습문제/활동이 포함되어야 좋다.', en: 'Need exercises/activities.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-10',
    question: {
      ko: '어려운 내용을 기억할 때…',
      en: 'To memorize difficult content…',
    },
    options: [
      { text: { ko: '이미지/색/배치로 \'장면\'을 만든다.', en: 'I create visual cues.' }, value: 'V' },
      { text: { ko: '리듬/라임/구두 반복으로 외운다.', en: 'I use sound patterns.' }, value: 'A' },
      { text: { ko: '목록을 만들고 반복해서 읽는다.', en: 'I write lists and reread.' }, value: 'R' },
      { text: { ko: '플래시카드/몸 동작과 함께 외운다.', en: 'I use cards/movement.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-11',
    question: {
      ko: '프로젝트를 시작할 때 가장 먼저 하는 일은…',
      en: 'When starting a project, first I…',
    },
    options: [
      { text: { ko: '전체 구조를 그림으로 그린다.', en: 'Sketch the structure.' }, value: 'V' },
      { text: { ko: '누군가와 방향을 말로 맞춘다.', en: 'Talk it through.' }, value: 'A' },
      { text: { ko: '요구사항/목표를 문서로 정리한다.', en: 'Write requirements.' }, value: 'R' },
      { text: { ko: '작은 프로토타입을 바로 만들어본다.', en: 'Build a quick prototype.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-12',
    question: {
      ko: '실수나 오류를 고칠 때…',
      en: 'When fixing mistakes/bugs, I…',
    },
    options: [
      { text: { ko: '화면/로그를 눈으로 비교해 패턴을 찾는다.', en: 'Compare visually for patterns.' }, value: 'V' },
      { text: { ko: '누군가와 원인을 말로 설명하며 찾는다.', en: 'Explain verbally to find cause.' }, value: 'A' },
      { text: { ko: '체크리스트로 단계별 확인한다.', en: 'Follow a written checklist.' }, value: 'R' },
      { text: { ko: '여러 시도를 해보며 어떤 조합이 되는지 본다.', en: 'Experiment until it works.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-13',
    question: {
      ko: '내가 가장 집중이 잘 되는 학습 환경은…',
      en: 'I focus best when…',
    },
    options: [
      { text: { ko: '시각적으로 정돈된 공간/자료', en: 'Visually organized materials' }, value: 'V' },
      { text: { ko: '누군가와 대화/토론 가능', en: 'I can talk/discuss' }, value: 'A' },
      { text: { ko: '조용히 읽고 쓰기 좋은 환경', en: 'Quiet reading/writing space' }, value: 'R' },
      { text: { ko: '움직이거나 만지며 할 수 있는 환경', en: 'I can move/do hands-on' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-14',
    question: {
      ko: '새로운 규칙/정책을 이해할 때…',
      en: 'To understand a new rule/policy…',
    },
    options: [
      { text: { ko: '핵심을 도표로 요약해 보면 된다.', en: 'A diagram summary helps.' }, value: 'V' },
      { text: { ko: '누가 사례를 들어 설명해주면 좋다.', en: 'Hearing examples helps.' }, value: 'A' },
      { text: { ko: '문서 원문을 읽어야 확신이 든다.', en: 'I need the written source.' }, value: 'R' },
      { text: { ko: '실제 상황에 적용해보며 이해한다.', en: 'I understand by applying it.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-15',
    question: {
      ko: '단어/개념을 배울 때…',
      en: 'When learning terms/concepts…',
    },
    options: [
      { text: { ko: '그림/아이콘과 연결한다.', en: 'Connect to images/icons.' }, value: 'V' },
      { text: { ko: '발음/소리를 반복한다.', en: 'Repeat pronunciation/sounds.' }, value: 'A' },
      { text: { ko: '정의를 쓰고 문장으로 만들어본다.', en: 'Write definitions and sentences.' }, value: 'R' },
      { text: { ko: '예시 상황에서 사용해본다.', en: 'Use in real examples.' }, value: 'K' },
    ],
  },
  {
    id: 'VARK-16',
    question: {
      ko: '내가 \'잘 배웠다\'고 느끼는 순간은…',
      en: 'I feel I learned well when…',
    },
    options: [
      { text: { ko: '머릿속에 구조가 \'그림처럼\' 잡힌다.', en: 'I can "see" the structure.' }, value: 'V' },
      { text: { ko: '누군가에게 말로 설명할 수 있다.', en: 'I can explain it aloud.' }, value: 'A' },
      { text: { ko: '글로 정리했을 때 논리적으로 완성된다.', en: 'My notes read clearly.' }, value: 'R' },
      { text: { ko: '실제로 해내거나 만들어낼 수 있다.', en: 'I can do/build it.' }, value: 'K' },
    ],
  },
];

