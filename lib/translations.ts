import { Locale } from './i18n';

export const translations = {
  ko: {
    common: {
      start: '시작하기',
      next: '다음',
      back: '이전',
      seeResults: '결과 보기',
      tryAnotherModel: '다른 모델 해보기',
      tryAgain: '다시 해보기',
      share: '공유하기',
      language: '언어',
      korean: '한국어',
      english: '영어',
    },
    home: {
      title: 'LearnType',
      subtitle: '당신의 학습 스타일을 발견하세요',
      selectModel: '모델 선택',
    },
    models: {
      vark: {
        name: 'VARK',
        description: '시각, 청각, 읽기/쓰기, 체감 중 선호하는 학습 방식을 알아보세요',
        timeEstimate: '~2-3분',
      },
      kolb: {
        name: 'Kolb',
        description: '경험적 학습 과정에서의 학습 스타일을 파악하세요',
        timeEstimate: '~3분',
      },
      gardner: {
        name: 'Gardner',
        description: '다중 지능 이론을 통해 강점을 발견하세요',
        timeEstimate: '~4-5분',
      },
    },
    intro: {
      whatItMeasures: '측정 내용',
      timeEstimate: '예상 소요 시간',
      disclaimer: '이 결과는 자기 이해를 돕기 위한 참고용입니다. 진단 목적이 아닙니다.',
      startQuiz: '퀴즈 시작하기',
    },
    footer: {
      privacy: '개인정보처리방침',
      terms: '이용약관',
      contact: '문의하기',
    },
    privacy: {
      title: '개인정보처리방침',
      lastUpdated: '최종 업데이트',
      intro: 'LearnType은 사용자의 개인정보를 소중히 다룹니다.',
      dataCollection: '수집하는 정보',
      dataCollectionText: '본 서비스는 퀴즈 응답을 브라우저의 로컬 스토리지에 저장하며, 서버로 전송하지 않습니다. Google Analytics를 통해 익명의 사용 통계를 수집할 수 있습니다.',
      cookies: '쿠키',
      cookiesText: '본 서비스는 언어 설정을 저장하기 위해 로컬 스토리지를 사용합니다. Google AdSense는 광고 제공을 위해 쿠키를 사용할 수 있습니다.',
      thirdParty: '제3자 서비스',
      thirdPartyText: 'Google Analytics 및 Google AdSense를 사용하며, 이들의 개인정보처리방침이 적용됩니다.',
      contact: '문의',
      contactText: '문의사항이 있으시면 연락해 주세요.',
    },
    terms: {
      title: '이용약관',
      lastUpdated: '최종 업데이트',
      intro: 'LearnType 서비스를 이용해 주셔서 감사합니다.',
      acceptance: '약관 동의',
      acceptanceText: '본 서비스를 이용함으로써 본 약관에 동의하는 것으로 간주됩니다.',
      service: '서비스 내용',
      serviceText: 'LearnType은 학습 스타일 퀴즈를 제공하는 교육용 웹 애플리케이션입니다.',
      disclaimer: '면책 조항',
      disclaimerText: '본 서비스의 결과는 교육 및 자기 이해 목적으로만 제공되며, 의학적 또는 심리학적 진단을 대체하지 않습니다.',
      changes: '약관 변경',
      changesText: '본 약관은 사전 고지 없이 변경될 수 있습니다.',
    },
    contact: {
      title: '문의하기',
      intro: '문의사항이나 피드백을 보내주세요.',
      email: '이메일',
      response: '응답 시간',
      responseText: '일반적으로 2-3일 이내에 답변드립니다.',
    },
    seo: {
      vark: {
        title: 'VARK 학습 스타일 퀴즈 - 시각, 청각, 읽기/쓰기, 체감 학습 방식',
        description: 'VARK 모델을 통해 당신의 선호하는 학습 방식을 발견하세요. 시각, 청각, 읽기/쓰기, 체감 중 어떤 방식이 가장 효과적인지 알아보세요.',
        heading: 'VARK 학습 스타일 퀴즈',
        intro: 'VARK 모델은 학습자가 정보를 처리하는 방식을 네 가지 감각 양식으로 분류합니다.',
        takeQuiz: '퀴즈 시작하기',
      },
      kolb: {
        title: 'Kolb 학습 스타일 퀴즈 - 경험적 학습 사이클',
        description: 'Kolb의 경험적 학습 이론을 통해 당신의 학습 스타일을 파악하세요. Diverger, Assimilator, Converger, Accommodator 중 어디에 속하는지 알아보세요.',
        heading: 'Kolb 학습 스타일 퀴즈',
        intro: 'Kolb 모델은 학습자가 경험을 어떻게 처리하고 변환하는지에 따라 학습 스타일을 분류합니다.',
        takeQuiz: '퀴즈 시작하기',
      },
      gardner: {
        title: 'Gardner 다중 지능 퀴즈 - 7가지 지능 유형',
        description: 'Gardner의 다중 지능 이론을 통해 당신의 강점을 발견하세요. 논리-수학, 언어, 공간, 음악, 신체-운동, 대인관계, 자기이해 지능을 측정합니다.',
        heading: 'Gardner 다중 지능 퀴즈',
        intro: 'Gardner의 다중 지능 이론은 인간의 지능을 여러 독립적인 영역으로 나눕니다.',
        takeQuiz: '퀴즈 시작하기',
      },
    },
  },
  en: {
    common: {
      start: 'Start',
      next: 'Next',
      back: 'Back',
      seeResults: 'See results',
      tryAnotherModel: 'Try another model',
      tryAgain: 'Try again',
      share: 'Share',
      language: 'Language',
      korean: 'Korean',
      english: 'English',
    },
    home: {
      title: 'LearnType',
      subtitle: 'Discover your learning style',
      selectModel: 'Select a model',
    },
    models: {
      vark: {
        name: 'VARK',
        description: 'Discover your preferred learning style: Visual, Auditory, Reading/Writing, or Kinesthetic',
        timeEstimate: '~2-3 min',
      },
      kolb: {
        name: 'Kolb',
        description: 'Understand your learning style through experiential learning cycles',
        timeEstimate: '~3 min',
      },
      gardner: {
        name: 'Gardner',
        description: 'Discover your strengths through Multiple Intelligences theory',
        timeEstimate: '~4-5 min',
      },
    },
    intro: {
      whatItMeasures: 'What it measures',
      timeEstimate: 'Time estimate',
      disclaimer: 'This result is for self-reflection and learning guidance, not a diagnosis.',
      startQuiz: 'Start quiz',
    },
    footer: {
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      contact: 'Contact',
    },
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last Updated',
      intro: 'LearnType values your privacy.',
      dataCollection: 'Information We Collect',
      dataCollectionText: 'This service stores quiz responses in your browser\'s local storage and does not transmit them to any server. We may collect anonymous usage statistics through Google Analytics.',
      cookies: 'Cookies',
      cookiesText: 'This service uses local storage to save your language preference. Google AdSense may use cookies to serve ads.',
      thirdParty: 'Third-Party Services',
      thirdPartyText: 'We use Google Analytics and Google AdSense, and their privacy policies apply.',
      contact: 'Contact',
      contactText: 'If you have questions, please contact us.',
    },
    terms: {
      title: 'Terms of Service',
      lastUpdated: 'Last Updated',
      intro: 'Thank you for using LearnType.',
      acceptance: 'Agreement to Terms',
      acceptanceText: 'By using this service, you agree to these terms.',
      service: 'Service Description',
      serviceText: 'LearnType is an educational web application that provides learning style quizzes.',
      disclaimer: 'Disclaimer',
      disclaimerText: 'Results from this service are for educational and self-understanding purposes only and do not replace medical or psychological diagnosis.',
      changes: 'Changes to Terms',
      changesText: 'These terms may be changed without prior notice.',
    },
    contact: {
      title: 'Contact Us',
      intro: 'Send us your questions or feedback.',
      email: 'Email',
      response: 'Response Time',
      responseText: 'We typically respond within 2-3 business days.',
    },
    seo: {
      vark: {
        title: 'VARK Learning Style Quiz - Visual, Auditory, Reading/Writing, Kinesthetic',
        description: 'Discover your preferred learning style with the VARK model. Find out whether you learn best through Visual, Auditory, Reading/Writing, or Kinesthetic methods.',
        heading: 'VARK Learning Style Quiz',
        intro: 'The VARK model categorizes how learners process information into four sensory modalities.',
        takeQuiz: 'Take the Quiz',
      },
      kolb: {
        title: 'Kolb Learning Style Quiz - Experiential Learning Cycle',
        description: 'Understand your learning style through Kolb\'s experiential learning theory. Discover if you are a Diverger, Assimilator, Converger, or Accommodator.',
        heading: 'Kolb Learning Style Quiz',
        intro: 'The Kolb model categorizes learning styles based on how learners process and transform experiences.',
        takeQuiz: 'Take the Quiz',
      },
      gardner: {
        title: 'Gardner Multiple Intelligences Quiz - 7 Intelligence Types',
        description: 'Discover your strengths through Gardner\'s Multiple Intelligences theory. Measure your Logical-Mathematical, Linguistic, Spatial, Musical, Bodily-Kinesthetic, Interpersonal, and Intrapersonal intelligences.',
        heading: 'Gardner Multiple Intelligences Quiz',
        intro: 'Gardner\'s Multiple Intelligences theory divides human intelligence into several independent domains.',
        takeQuiz: 'Take the Quiz',
      },
    },
  },
} as const;

export function t(key: string, locale: Locale = 'ko'): string {
  const keys = key.split('.');
  let value: any = translations[locale];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return typeof value === 'string' ? value : key;
}

