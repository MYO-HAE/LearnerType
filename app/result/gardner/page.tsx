'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/translations';
import { getGardnerResultData, GardnerIntelligenceType } from '@/lib/scoring';
import Link from 'next/link';

interface ResultData {
  resultTypes: GardnerIntelligenceType[];
  scores: { [key: string]: number };
  answers: (number | null)[];
}

const intelligenceLabels = {
  ko: {
    LOG: '논리·수학',
    LIN: '언어',
    SPA: '공간',
    MUS: '음악',
    KIN: '신체·운동',
    INTER: '대인관계',
    INTRA: '자기성찰',
  },
  en: {
    LOG: 'Logical-Mathematical',
    LIN: 'Linguistic',
    SPA: 'Spatial',
    MUS: 'Musical',
    KIN: 'Bodily-Kinesthetic',
    INTER: 'Interpersonal',
    INTRA: 'Intrapersonal',
  },
};

export default function GardnerResult() {
  const { locale } = useLocale();
  const router = useRouter();
  const [resultData, setResultData] = useState<ResultData | null>(null);
  const [resultContent, setResultContent] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('gardner_result');
      if (stored) {
        const data: ResultData = JSON.parse(stored);
        setResultData(data);
        const content = getGardnerResultData(data.resultTypes, locale);
        setResultContent(content);
      } else {
        router.push('/');
      }
    }
  }, [locale, router]);

  const handleShare = async () => {
    const primaryTitle = resultContent?.primary?.title || '';
    const shareText = locale === 'ko'
      ? `나의 강점 지능은 "${primaryTitle}"입니다! LearnType에서 확인해보세요.`
      : `My strength intelligence is "${primaryTitle}"! Check it out on LearnType.`;
    
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

    if (navigator.share) {
      try {
        await navigator.share({ title: 'LearnType Result', text: shareText, url: shareUrl });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        alert(locale === 'ko' ? '링크가 클립보드에 복사되었습니다!' : 'Link copied to clipboard!');
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    }
  };

  if (!resultData || !resultContent) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const labels = intelligenceLabels[locale];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {resultContent.primary.title}
        </h1>
        <p className="text-xl text-gray-600 mb-4">
          {resultContent.primary.summary}
        </p>
        {resultData.resultTypes.length > 1 && (
          <p className="text-lg text-gray-500">
            {locale === 'ko' ? '주요 강점: ' : 'Key Strengths: '}
            {resultData.resultTypes.slice(0, 3).map((type, idx) => (
              <span key={type}>
                {idx > 0 && ', '}
                {labels[type]}
              </span>
            ))}
          </p>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          {locale === 'ko' ? '특징' : 'Traits'}
        </h2>
        <ul className="space-y-3">
          {resultContent.primary.traits.map((trait: string, idx: number) => (
            <li key={idx} className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span className="text-gray-700">{trait}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          {locale === 'ko' ? '학습 팁' : 'Study Tips'}
        </h2>
        <ol className="space-y-3">
          {resultContent.primary.study_tips.map((tip: string, idx: number) => (
            <li key={idx} className="flex items-start">
              <span className="text-blue-600 mr-2 font-semibold">{idx + 1}.</span>
              <span className="text-gray-700">{tip}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          {locale === 'ko' ? '권장 학습 형식' : 'Recommended Formats'}
        </h2>
        <div className="flex flex-wrap gap-2">
          {resultContent.primary.recommended_formats.map((format: string, idx: number) => (
            <span
              key={idx}
              className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
            >
              {format}
            </span>
          ))}
        </div>
      </div>

      {resultContent.secondary && (
        <div className="bg-gray-50 rounded-lg p-6 md:p-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {locale === 'ko' ? '두 번째 강점' : 'Second Strength'}: {resultContent.secondary.title[locale]}
          </h2>
          <p className="text-gray-700 mb-3">{resultContent.secondary.summary[locale]}</p>
          <div className="flex flex-wrap gap-2">
            {resultContent.secondary.recommended_formats[locale].slice(0, 3).map((format: string, idx: number) => (
              <span
                key={idx}
                className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm"
              >
                {format}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
        <p className="text-sm text-gray-700">
          {t('intro.disclaimer', locale)}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleShare}
          className="px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
        >
          {locale === 'ko' ? '결과 공유하기' : 'Share Result'}
        </button>
        <Link
          href="/quiz/gardner"
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors font-medium text-center"
        >
          {t('common.tryAgain', locale)}
        </Link>
        <Link
          href="/"
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium text-center"
        >
          {t('common.tryAnotherModel', locale)}
        </Link>
      </div>
    </div>
  );
}

