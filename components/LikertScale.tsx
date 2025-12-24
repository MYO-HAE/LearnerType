'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { getLikertLabels } from '@/lib/questionsandresults';

interface LikertScaleProps {
  value: number | null;
  onChange: (value: number) => void;
  statement: { ko: string; en: string };
}

export default function LikertScale({ value, onChange, statement }: LikertScaleProps) {
  const { locale } = useLocale();
  const { min, max, labels } = getLikertLabels(locale);

  return (
    <div className="space-y-4">
      <h3 className="text-lg md:text-xl font-semibold text-gray-900">
        {statement[locale]}
      </h3>
      
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
        {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((num) => {
          const isSelected = value === num;
          return (
            <button
              key={num}
              onClick={() => onChange(num)}
              className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                isSelected
                  ? 'border-blue-600 bg-blue-50 text-blue-900 font-semibold'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="text-2xl font-bold mb-1">{num}</div>
              <div className="text-xs sm:text-sm">{labels[num]}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

