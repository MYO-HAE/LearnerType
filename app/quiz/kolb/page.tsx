'use client';

import { useRouter } from 'next/navigation';
import { useLocale } from '@/contexts/LocaleContext';
import QuizRunner from '@/components/QuizRunner';
import { kolbQuestions } from '@/lib/kolb-questions';
import { calculateKolbScores, determineKolbResult } from '@/lib/scoring';
import { KolbDimension, VarkModality } from '@/lib/questions';
import AdBanner from '@/components/AdBanner';
import { getUIString } from '@/lib/questionsandresults';

export default function KolbQuiz() {
  const { locale } = useLocale();
  const router = useRouter();

  const instructionText = {
    ko: getUIString('quiz.choose_one', 'ko'),
    en: getUIString('quiz.choose_one', 'en'),
  };

  const handleComplete = (answers: (KolbDimension | VarkModality | null)[]) => {
    const kolbAnswers = answers.filter((a): a is KolbDimension | null => 
      a === null || ['CE', 'RO', 'AC', 'AE'].includes(a)
    ) as (KolbDimension | null)[];
    const scores = calculateKolbScores(kolbAnswers);
    const resultType = determineKolbResult(scores);
    
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('kolb_result', JSON.stringify({
        resultType,
        scores,
        answers,
      }));
    }
    
    router.push('/result/kolb');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <QuizRunner
        questions={kolbQuestions}
        onComplete={handleComplete}
        instructionText={instructionText}
      />
      <AdBanner />
    </div>
  );
}
