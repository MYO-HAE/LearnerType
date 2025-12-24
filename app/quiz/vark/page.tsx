'use client';

import { useRouter } from 'next/navigation';
import { useLocale } from '@/contexts/LocaleContext';
import QuizRunner from '@/components/QuizRunner';
import { varkQuestions, VarkModality, KolbDimension } from '@/lib/questions';
import { calculateVarkScores, determineVarkResult } from '@/lib/scoring';
import { trackQuizStarted, trackQuizCompleted } from '@/lib/analytics';
import { useEffect, useState } from 'react';
import AdBanner from '@/components/AdBanner';
import { getUIString } from '@/lib/questionsandresults';

export default function VarkQuiz() {
  const { locale } = useLocale();
  const router = useRouter();
  const [startTime] = useState(Date.now());

  useEffect(() => {
    trackQuizStarted('vark');
  }, []);

  const instructionText = {
    ko: getUIString('quiz.choose_one', 'ko'),
    en: getUIString('quiz.choose_one', 'en'),
  };

  const handleComplete = (answers: (VarkModality | KolbDimension | null)[]) => {
    const varkAnswers = answers.filter((a): a is VarkModality | null => 
      a === null || ['V', 'A', 'R', 'K'].includes(a)
    ) as (VarkModality | null)[];
    // Calculate scores
    const scores = calculateVarkScores(varkAnswers);
    const resultType = determineVarkResult(scores);
    
    // Store result in sessionStorage for results page
    if (typeof window !== 'undefined') {
      const duration = Date.now() - startTime;
      const deviceType = /Mobile|Android|iPhone|iPad/.test(navigator.userAgent) ? 'mobile' : 'desktop';
      
      trackQuizCompleted('vark', duration, deviceType);
      
      sessionStorage.setItem('vark_result', JSON.stringify({
        resultType,
        scores,
        answers,
      }));
    }
    
    // Navigate to results page (this will trigger page load for vignette ad)
    router.push('/result/vark');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <QuizRunner
        questions={varkQuestions}
        onComplete={handleComplete}
        instructionText={instructionText}
      />
      <AdBanner />
    </div>
  );
}
