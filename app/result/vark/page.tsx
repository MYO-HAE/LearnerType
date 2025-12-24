'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/translations';
import { getVarkResultData, VarkResultType } from '@/lib/scoring';
import { trackResultViewed, trackShareClicked } from '@/lib/analytics';
import Link from 'next/link';

interface ResultData {
  resultType: VarkResultType;
  scores: { V: number; A: number; R: number; K: number };
  answers: (string | null)[];
}

export default function VarkResult() {
  const { locale } = useLocale();
  const router = useRouter();
  const [resultData, setResultData] = useState<ResultData | null>(null);
  const [resultContent, setResultContent] = useState<any>(null);

  useEffect(() => {
    // Get result from sessionStorage
    if (typeof window !== 'undefined') {
      const stored = sessionStorage.getItem('vark_result');
      if (stored) {
        const data: ResultData = JSON.parse(stored);
        setResultData(data);
        const content = getVarkResultData(data.resultType, locale);
        setResultContent(content);
        trackResultViewed('vark');
      } else {
        // No result found, redirect to home
        router.push('/');
      }
    }
  }, [locale, router]);

  const handleShare = async () => {
    trackShareClicked('vark');
    
    const shareText = locale === 'ko'
      ? `나의 학습 스타일은 "${resultContent?.title}"입니다! LearnType에서 확인해보세요.`
      : `My learning style is "${resultContent?.title}"! Check it out on LearnType.`;
    
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'LearnType Result',
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        // User cancelled or error
        console.log('Share cancelled');
      }
    } else {
      // Fallback: copy to clipboard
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

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Result Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {resultContent.title}
        </h1>
        <p className="text-xl text-gray-600">
          {resultContent.summary}
        </p>
      </div>

      {/* Scores (optional, can be hidden or shown) */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          {locale === 'ko' ? '점수 분포' : 'Score Distribution'}
        </h2>
        <div className="grid grid-cols-4 gap-4">
          {(['V', 'A', 'R', 'K'] as const).map((modality) => (
            <div key={modality} className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">
                {resultData.scores[modality]}
              </div>
              <div className="text-sm text-gray-600">{modality}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Traits */}
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          {locale === 'ko' ? '특징' : 'Traits'}
        </h2>
        <ul className="space-y-3">
          {resultContent.traits.map((trait: string, idx: number) => (
            <li key={idx} className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span className="text-gray-700">{trait}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Study Tips */}
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          {locale === 'ko' ? '학습 팁' : 'Study Tips'}
        </h2>
        <ol className="space-y-3">
          {resultContent.study_tips.map((tip: string, idx: number) => (
            <li key={idx} className="flex items-start">
              <span className="text-blue-600 mr-2 font-semibold">{idx + 1}.</span>
              <span className="text-gray-700">{tip}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Recommended Formats */}
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          {locale === 'ko' ? '권장 학습 형식' : 'Recommended Formats'}
        </h2>
        <div className="flex flex-wrap gap-2">
          {resultContent.recommended_formats.map((format: string, idx: number) => (
            <span
              key={idx}
              className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
            >
              {format}
            </span>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
        <p className="text-sm text-gray-700">
          {t('intro.disclaimer', locale)}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleShare}
          className="px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
        >
          {locale === 'ko' ? '결과 공유하기' : 'Share Result'}
        </button>
        <Link
          href="/quiz/vark"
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

