'use client';

import { useRouter } from 'next/navigation';
import { useLocale } from '@/contexts/LocaleContext';
import LikertQuizRunner from '@/components/LikertQuizRunner';
import { gardnerQuestions } from '@/lib/gardner-questions';
import { calculateGardnerScores, determineGardnerResult } from '@/lib/scoring';
import { GardnerIntelligence } from '@/lib/questions';
import AdBanner from '@/components/AdBanner';
import { getUIString } from '@/lib/questionsandresults';

export default function GardnerQuiz() {
  const { locale } = useLocale();
  const router = useRouter();

  const instructionText = {
    ko: getUIString('quiz.likert_prompt', 'ko'),
    en: getUIString('quiz.likert_prompt', 'en'),
  };

  const handleComplete = (answers: (number | null)[]) => {
    const intelligences = gardnerQuestions.map(q => q.intelligence);
    const scores = calculateGardnerScores(answers, intelligences);
    const resultTypes = determineGardnerResult(scores);
    
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('gardner_result', JSON.stringify({
        resultTypes,
        scores,
        answers,
      }));
    }
    
    router.push('/result/gardner');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <LikertQuizRunner
        questions={gardnerQuestions}
        onComplete={handleComplete}
        instructionText={instructionText}
      />
      <AdBanner />
    </div>
  );
}
