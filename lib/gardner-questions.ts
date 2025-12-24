import { LikertQuestion, GardnerIntelligence } from './questions';
import { getGardnerQuestions } from './questionsandresults';

// Use questions from questionsandresults.json
export const gardnerQuestions: LikertQuestion[] = getGardnerQuestions();

// Legacy questions (kept for reference, but not used)
export const gardnerQuestionsLegacy: LikertQuestion[] = [
  // Logical-Mathematical (LOG) - 3 items
  {
    id: 'MI-01',
    statement: {
      ko: '나는 패턴을 찾거나 규칙을 추론하는 걸 좋아한다.',
      en: 'I enjoy spotting patterns and inferring rules.',
    },
    intelligence: 'LOG',
  },
  {
    id: 'MI-02',
    statement: {
      ko: '숫자/데이터로 설명하면 더 빨리 이해된다.',
      en: 'I understand faster when something is explained with numbers or data.',
    },
    intelligence: 'LOG',
  },
  {
    id: 'MI-03',
    statement: {
      ko: '문제를 단계로 쪼개서 해결하는 편이다.',
      en: 'I tend to break problems into steps to solve them.',
    },
    intelligence: 'LOG',
  },
  // Linguistic (LIN) - 3 items
  {
    id: 'MI-04',
    statement: {
      ko: '글로 정리하면 생각이 명확해진다.',
      en: 'Writing things down makes my thinking clearer.',
    },
    intelligence: 'LIN',
  },
  {
    id: 'MI-05',
    statement: {
      ko: '단어 선택이나 표현을 다듬는 것을 즐긴다.',
      en: 'I enjoy choosing/refining words and expressions.',
    },
    intelligence: 'LIN',
  },
  {
    id: 'MI-06',
    statement: {
      ko: '읽거나 쓰는 활동에서 에너지를 얻는다.',
      en: 'Reading or writing activities energize me.',
    },
    intelligence: 'LIN',
  },
  // Spatial (SPA) - 3 items
  {
    id: 'MI-07',
    statement: {
      ko: '머릿속으로 배치/구조를 그리듯 상상할 수 있다.',
      en: 'I can imagine layouts/structures in my head.',
    },
    intelligence: 'SPA',
  },
  {
    id: 'MI-08',
    statement: {
      ko: '그림, 지도, 도식이 있으면 이해가 빨라진다.',
      en: 'Diagrams, maps, or visuals speed up my understanding.',
    },
    intelligence: 'SPA',
  },
  {
    id: 'MI-09',
    statement: {
      ko: '색/형태/공간 정보를 잘 기억하는 편이다.',
      en: 'I tend to remember color/shape/space details well.',
    },
    intelligence: 'SPA',
  },
  // Musical (MUS) - 3 items
  {
    id: 'MI-10',
    statement: {
      ko: '리듬이나 멜로디가 있으면 기억이 더 잘 된다.',
      en: 'Rhythm or melody helps me remember.',
    },
    intelligence: 'MUS',
  },
  {
    id: 'MI-11',
    statement: {
      ko: '소리의 높낮이/톤 변화에 민감한 편이다.',
      en: 'I\'m sensitive to changes in pitch/tone.',
    },
    intelligence: 'MUS',
  },
  {
    id: 'MI-12',
    statement: {
      ko: '반복되는 소리 패턴을 금방 알아차린다.',
      en: 'I quickly notice repeating sound patterns.',
    },
    intelligence: 'MUS',
  },
  // Bodily-Kinesthetic (KIN) - 3 items
  {
    id: 'MI-13',
    statement: {
      ko: '직접 해보며 배울 때 가장 빨리 는다.',
      en: 'I learn fastest by doing it myself.',
    },
    intelligence: 'KIN',
  },
  {
    id: 'MI-14',
    statement: {
      ko: '오래 앉아있기보다 움직이며 집중이 잘 된다.',
      en: 'I focus better when I can move rather than sit still.',
    },
    intelligence: 'KIN',
  },
  {
    id: 'MI-15',
    statement: {
      ko: '손으로 만지고 조작하는 활동이 학습에 도움이 된다.',
      en: 'Hands-on manipulation helps me learn.',
    },
    intelligence: 'KIN',
  },
  // Interpersonal (INTER) - 3 items
  {
    id: 'MI-16',
    statement: {
      ko: '사람들과 대화하며 생각이 정리된다.',
      en: 'Talking with people helps organize my thoughts.',
    },
    intelligence: 'INTER',
  },
  {
    id: 'MI-17',
    statement: {
      ko: '상대의 감정/의도를 비교적 잘 읽는 편이다.',
      en: 'I\'m fairly good at reading others\' emotions/intentions.',
    },
    intelligence: 'INTER',
  },
  {
    id: 'MI-18',
    statement: {
      ko: '혼자보다 팀/스터디에서 성과가 잘 난다.',
      en: 'I perform better in teams/study groups than alone.',
    },
    intelligence: 'INTER',
  },
  // Intrapersonal (INTRA) - 3 items
  {
    id: 'MI-19',
    statement: {
      ko: '내가 왜 이걸 어려워/재밌어하는지 스스로 설명할 수 있다.',
      en: 'I can explain to myself why something feels hard or interesting.',
    },
    intelligence: 'INTRA',
  },
  {
    id: 'MI-20',
    statement: {
      ko: '목표를 세우고 스스로 동기부여하는 편이다.',
      en: 'I\'m good at setting goals and self-motivating.',
    },
    intelligence: 'INTRA',
  },
  {
    id: 'MI-21',
    statement: {
      ko: '혼자만의 시간이 있어야 정리가 된다.',
      en: 'I need alone time to process and reset.',
    },
    intelligence: 'INTRA',
  },
];

