'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { Locale } from '@/lib/i18n';
import { t } from '@/lib/translations';
import { trackLanguageSet } from '@/lib/analytics';

export default function Header() {
  const { locale, setLocale } = useLocale();

  const toggleLocale = () => {
    const newLocale = locale === 'ko' ? 'en' : 'ko';
    setLocale(newLocale);
    trackLanguageSet(newLocale);
  };

  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-xl font-bold">LearnType</h1>
          <button
            onClick={toggleLocale}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
            aria-label={t('common.language', locale)}
          >
            {locale === 'ko' ? 'English' : '한국어'}
          </button>
        </div>
      </div>
    </header>
  );
}

