'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/translations';
import ModelCard from '@/components/ModelCard';

export default function Home() {
  const { locale } = useLocale();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {t('home.title', locale)}
        </h1>
        <p className="text-xl text-gray-600">
          {t('home.subtitle', locale)}
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          {t('home.selectModel', locale)}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ModelCard model="vark" />
        <ModelCard model="kolb" />
        <ModelCard model="gardner" />
      </div>
    </div>
  );
}
