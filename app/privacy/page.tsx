'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/translations';

export default function PrivacyPage() {
  const { locale } = useLocale();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        {t('privacy.title', locale)}
      </h1>
      <p className="text-sm text-gray-500 mb-8">
        {t('privacy.lastUpdated', locale)}: {new Date().toLocaleDateString(locale === 'ko' ? 'ko-KR' : 'en-US')}
      </p>

      <div className="prose max-w-none">
        <p className="text-lg text-gray-700 mb-8">
          {t('privacy.intro', locale)}
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('privacy.dataCollection', locale)}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {t('privacy.dataCollectionText', locale)}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('privacy.cookies', locale)}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {t('privacy.cookiesText', locale)}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('privacy.thirdParty', locale)}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {t('privacy.thirdPartyText', locale)}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('privacy.contact', locale)}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {t('privacy.contactText', locale)}
          </p>
        </section>
      </div>
    </div>
  );
}

