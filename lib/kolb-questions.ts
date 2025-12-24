import { Question, KolbDimension } from './questions';
import { getKolbQuestions } from './questionsandresults';

// Use questions from questionsandresults.json
export const kolbQuestions: Question[] = getKolbQuestions();

// Legacy questions (kept for reference, but not used)
export const kolbQuestionsLegacy: Question[] = [
  {
    id: 'KOLB-01',
    question: {
      ko: '새로운 기술을 배울 때 나는 보통…',
      en: 'When learning a new skill, I usually…',
    },
    options: [
      { text: { ko: '일단 해보며 감을 잡는다.', en: 'Jump in and try.' }, value: 'AE' as KolbDimension },
      { text: { ko: '먼저 관찰하고 흐름을 파악한다.', en: 'Observe first.' }, value: 'RO' as KolbDimension },
      { text: { ko: '원리/개념을 이해한 뒤 시작한다.', en: 'Learn the theory first.' }, value: 'AC' as KolbDimension },
      { text: { ko: '내 경험과 연결해 \'느낌\'을 잡는다.', en: 'Connect it to my experience.' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-02',
    question: {
      ko: '문제가 생기면 나는…',
      en: 'When a problem appears, I…',
    },
    options: [
      { text: { ko: '여러 해결책을 빠르게 시도한다.', en: 'Test solutions quickly.' }, value: 'AE' as KolbDimension },
      { text: { ko: '일단 상황을 정리하며 돌아본다.', en: 'Step back and reflect.' }, value: 'RO' as KolbDimension },
      { text: { ko: '원인-결과를 논리적으로 분석한다.', en: 'Analyze logically.' }, value: 'AC' as KolbDimension },
      { text: { ko: '당사자의 입장/현장 감각을 먼저 느낀다.', en: 'Focus on the lived experience.' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-03',
    question: {
      ko: '내가 가장 좋아하는 학습은…',
      en: 'My favorite learning is…',
    },
    options: [
      { text: { ko: '실험/프로젝트로 배우기', en: 'Projects and experiments' }, value: 'AE' as KolbDimension },
      { text: { ko: '사례를 보고 의미를 생각하기', en: 'Watching and interpreting cases' }, value: 'RO' as KolbDimension },
      { text: { ko: '모델/프레임워크로 정리하기', en: 'Frameworks and models' }, value: 'AC' as KolbDimension },
      { text: { ko: '체험/현장 사례에서 배우기', en: 'Real experiences' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-04',
    question: {
      ko: '팀에서 아이디어를 발전시킬 때…',
      en: 'When developing ideas in a team…',
    },
    options: [
      { text: { ko: '프로토타입을 빨리 만들어본다.', en: 'Build a prototype.' }, value: 'AE' as KolbDimension },
      { text: { ko: '여러 관점을 듣고 천천히 정리한다.', en: 'Gather perspectives and reflect.' }, value: 'RO' as KolbDimension },
      { text: { ko: '가설과 논리를 먼저 세운다.', en: 'Form hypotheses and logic.' }, value: 'AC' as KolbDimension },
      { text: { ko: '사용자/현장 이야기를 먼저 듣는다.', en: 'Start with user experience stories.' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-05',
    question: {
      ko: '강의를 들을 때 나는…',
      en: 'In a lecture, I…',
    },
    options: [
      { text: { ko: '바로 적용할 수 있는 방법을 찾는다.', en: 'Look for how-to steps.' }, value: 'AE' as KolbDimension },
      { text: { ko: '듣고 나서 메모를 정리하며 곱씹는다.', en: 'Reflect and organize notes after.' }, value: 'RO' as KolbDimension },
      { text: { ko: '개념의 정의와 구조가 중요하다.', en: 'Care about definitions and structure.' }, value: 'AC' as KolbDimension },
      { text: { ko: '강의 내용이 내 경험과 연결되면 잘 이해한다.', en: 'Understand when it connects to my experience.' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-06',
    question: {
      ko: '새 정보가 들어오면…',
      en: 'When new information arrives…',
    },
    options: [
      { text: { ko: '작게라도 실행해보며 확인한다.', en: 'Validate by doing.' }, value: 'AE' as KolbDimension },
      { text: { ko: '시간을 두고 의미를 생각한다.', en: 'Sit with it and reflect.' }, value: 'RO' as KolbDimension },
      { text: { ko: '기존 지식 체계에 논리적으로 넣는다.', en: 'Fit into a conceptual model.' }, value: 'AC' as KolbDimension },
      { text: { ko: '\"내가 겪었던 것\"과 연결해 이해한다.', en: 'Link to lived moments.' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-07',
    question: {
      ko: '나는 보통 결정할 때…',
      en: 'When deciding, I usually…',
    },
    options: [
      { text: { ko: '먼저 실행하고 조정한다.', en: 'Act, then adjust.' }, value: 'AE' as KolbDimension },
      { text: { ko: '장단점을 곱씹고 관찰한다.', en: 'Weigh and reflect.' }, value: 'RO' as KolbDimension },
      { text: { ko: '데이터/논리로 결론을 낸다.', en: 'Decide with logic/data.' }, value: 'AC' as KolbDimension },
      { text: { ko: '직관과 경험적 감각을 신뢰한다.', en: 'Trust intuition/experience.' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-08',
    question: {
      ko: '새로운 아이디어를 평가할 때…',
      en: 'When evaluating a new idea…',
    },
    options: [
      { text: { ko: '작은 테스트를 돌려본다.', en: 'Run a small test.' }, value: 'AE' as KolbDimension },
      { text: { ko: '다양한 사례를 비교해본다.', en: 'Compare multiple examples.' }, value: 'RO' as KolbDimension },
      { text: { ko: '이론적으로 일관성이 있는지 본다.', en: 'Check theoretical consistency.' }, value: 'AC' as KolbDimension },
      { text: { ko: '실제로 느껴지는 가치가 있는지 본다.', en: 'Sense real-world value.' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-09',
    question: {
      ko: '나는 학습 후에…',
      en: 'After learning, I…',
    },
    options: [
      { text: { ko: '즉시 실전에 적용한다.', en: 'Apply immediately.' }, value: 'AE' as KolbDimension },
      { text: { ko: '복기하며 다음을 계획한다.', en: 'Review and plan.' }, value: 'RO' as KolbDimension },
      { text: { ko: '개념을 정리해 내 언어로 만든다.', en: 'Reframe the concept in my own model.' }, value: 'AC' as KolbDimension },
      { text: { ko: '경험을 기록하며 배운 점을 느낀다.', en: 'Note what I felt/experienced.' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-10',
    question: {
      ko: '내가 가장 피로한 학습 방식은…',
      en: 'I feel most drained by learning that is…',
    },
    options: [
      { text: { ko: '생각만 하고 실행이 없는 것', en: 'All talk, no action' }, value: 'AE' as KolbDimension },
      { text: { ko: '너무 빠르게 진행되어 성찰이 없는 것', en: 'Too fast, no reflection' }, value: 'RO' as KolbDimension },
      { text: { ko: '근거 없이 감으로만 하는 것', en: 'Pure intuition without structure' }, value: 'AC' as KolbDimension },
      { text: { ko: '경험과 연결이 전혀 없는 추상만 있는 것', en: 'Abstract with no real connection' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-11',
    question: {
      ko: '나는 질문을 할 때…',
      en: 'When I ask questions, I tend to ask…',
    },
    options: [
      { text: { ko: '\"그럼 지금 뭘 하면 되죠?\"', en: '"What should I do next?"' }, value: 'AE' as KolbDimension },
      { text: { ko: '\"왜 이런 일이 일어났죠?\"', en: '"Why did this happen?"' }, value: 'RO' as KolbDimension },
      { text: { ko: '\"원리는 무엇이고 전제는?\"', en: '"What\'s the principle/assumption?"' }, value: 'AC' as KolbDimension },
      { text: { ko: '\"현장에서 어떤 느낌/반응이었나요?\"', en: '"What was it like in practice?"' }, value: 'CE' as KolbDimension },
    ],
  },
  {
    id: 'KOLB-12',
    question: {
      ko: '나에게 \'이해했다\'는 의미는…',
      en: '"I understand" means…',
    },
    options: [
      { text: { ko: '실제로 해낼 수 있다.', en: 'I can do it.' }, value: 'AE' as KolbDimension },
      { text: { ko: '되돌아보며 의미를 설명할 수 있다.', en: 'I can reflect on its meaning.' }, value: 'RO' as KolbDimension },
      { text: { ko: '개념적으로 설명하고 구조화할 수 있다.', en: 'I can explain it conceptually.' }, value: 'AC' as KolbDimension },
      { text: { ko: '내 경험으로 납득이 된다.', en: 'It resonates with my experience.' }, value: 'CE' as KolbDimension },
    ],
  },
];

