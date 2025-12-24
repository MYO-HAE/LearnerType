'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/translations';

export default function ContactPage() {
  const { locale } = useLocale();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        {t('contact.title', locale)}
      </h1>
      
      <div className="prose max-w-none">
        <p className="text-lg text-gray-700 mb-8">
          {t('contact.intro', locale)}
        </p>

        <section className="mb-8 bg-white rounded-lg shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('contact.email', locale)}
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            {locale === 'ko' 
              ? '문의사항이 있으시면 다음 이메일로 연락해 주세요:'
              : 'Please contact us at the following email:'}
          </p>
          <a 
            href="mailto:contact@learnertype.com" 
            className="text-blue-600 hover:text-blue-800 underline text-lg"
          >
            contact@learnertype.com
          </a>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('contact.response', locale)}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {t('contact.responseText', locale)}
          </p>
        </section>
      </div>
    </div>
  );
}

