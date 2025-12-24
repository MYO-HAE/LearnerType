'use client';

import { useState, useEffect } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/translations';
import { LikertQuestion } from '@/lib/questions';
import LikertScale from './LikertScale';

interface LikertQuizRunnerProps {
  questions: LikertQuestion[];
  onComplete: (answers: (number | null)[]) => void;
  instructionText: { ko: string; en: string };
}

export default function LikertQuizRunner({ questions, onComplete, instructionText }: LikertQuizRunnerProps) {
  const { locale } = useLocale();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [startTime] = useState(Date.now());

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const isLastQuestion = currentIndex === questions.length - 1;
  const allAnswered = answers.every(a => a !== null);

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = value;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete(answers);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('quiz_progress', JSON.stringify({
        answers,
        currentIndex,
        startTime,
      }));
    }
  }, [answers, currentIndex, startTime]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">
            {currentIndex + 1} / {questions.length}
          </span>
          <span className="text-sm text-gray-500">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Instruction */}
      <div className="mb-6 text-center">
        <p className="text-sm text-gray-600 italic">
          {instructionText[locale]}
        </p>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
        <LikertScale
          value={currentAnswer}
          onChange={handleAnswer}
          statement={currentQuestion.statement}
        />
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between gap-4 mb-8">
        <button
          onClick={handleBack}
          disabled={currentIndex === 0}
          className={`px-6 py-3 rounded-md font-medium transition-colors ${
            currentIndex === 0
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {t('common.back', locale)}
        </button>

        {isLastQuestion ? (
          <button
            onClick={handleNext}
            disabled={!allAnswered}
            className={`px-6 py-3 rounded-md font-medium transition-colors ${
              allAnswered
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {t('common.seeResults', locale)}
          </button>
        ) : (
          <button
            onClick={handleNext}
            disabled={currentAnswer === null}
            className={`px-6 py-3 rounded-md font-medium transition-colors ${
              currentAnswer !== null
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {t('common.next', locale)}
          </button>
        )}
      </div>
    </div>
  );
}

