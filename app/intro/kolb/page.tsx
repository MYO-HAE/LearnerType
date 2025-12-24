'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/translations';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const introContent = {
  ko: {
    title: 'Kolb 학습 스타일',
    whatItMeasures: 'Kolb는 경험적 학습 과정에서의 선호도를 측정합니다. 구체적 경험(CE), 반성적 관찰(RO), 추상적 개념화(AC), 능동적 실험(AE) 네 가지 차원을 통해 학습 스타일을 파악합니다.',
    description: '각 문항에서 가장 가까운 1개를 선택하는 방식으로 진행됩니다. 총 12문항이며 약 3분 정도 소요됩니다.',
  },
  en: {
    title: 'Kolb Learning Style',
    whatItMeasures: 'Kolb measures your preferences in the experiential learning cycle: Concrete Experience (CE), Reflective Observation (RO), Abstract Conceptualization (AC), and Active Experimentation (AE).',
    description: 'You will choose one option per question that fits you best. There are 12 questions total, taking approximately 3 minutes.',
  },
};

export default function KolbIntro() {
  const { locale } = useLocale();
  const router = useRouter();
  const content = introContent[locale];

  const handleStart = () => {
    router.push('/quiz/kolb');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{content.title}</h1>
        
        <div className="space-y-6 mb-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {t('intro.whatItMeasures', locale)}
            </h2>
            <p className="text-gray-600">{content.whatItMeasures}</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {t('intro.timeEstimate', locale)}
            </h2>
            <p className="text-gray-600">{t('models.kolb.timeEstimate', locale)}</p>
          </div>

          <div>
            <p className="text-gray-600">{content.description}</p>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <p className="text-sm text-gray-700">{t('intro.disclaimer', locale)}</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href="/"
            className="px-6 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
          >
            {t('common.back', locale)}
          </Link>
          <button
            onClick={handleStart}
            className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
          >
            {t('intro.startQuiz', locale)}
          </button>
        </div>
      </div>
    </div>
  );
}

