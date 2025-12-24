'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/translations';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const introContent = {
  ko: {
    title: 'Gardner 다중 지능',
    whatItMeasures: 'Gardner 다중 지능 이론은 7가지 지능 영역(논리·수학, 언어, 공간, 음악, 신체·운동, 대인관계, 자기성찰)에서의 강점을 측정합니다.',
    description: '각 문장에 대해 나와의 일치 정도를 1-5점 척도로 평가합니다. 총 21문항이며 약 4-5분 정도 소요됩니다.',
  },
  en: {
    title: 'Gardner Multiple Intelligences',
    whatItMeasures: 'Gardner Multiple Intelligences theory measures your strengths across 7 intelligence areas: Logical-Mathematical, Linguistic, Spatial, Musical, Bodily-Kinesthetic, Interpersonal, and Intrapersonal.',
    description: 'You will rate how true each statement is for you on a 1-5 scale. There are 21 questions total, taking approximately 4-5 minutes.',
  },
};

export default function GardnerIntro() {
  const { locale } = useLocale();
  const router = useRouter();
  const content = introContent[locale];

  const handleStart = () => {
    router.push('/quiz/gardner');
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
            <p className="text-gray-600">{t('models.gardner.timeEstimate', locale)}</p>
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

