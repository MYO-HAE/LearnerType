'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/translations';
import Link from 'next/link';

export default function Footer() {
  const { locale } = useLocale();

  return (
    <footer className="w-full border-t border-gray-200 bg-gray-50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-600 text-center md:text-left">
            <p>© 2024 LearnType. {t('intro.disclaimer', locale)}</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 text-sm">
            <Link 
              href="/privacy" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              {t('footer.privacy', locale)}
            </Link>
            <Link 
              href="/terms" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              {t('footer.terms', locale)}
            </Link>
            <Link 
              href="/contact" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              {t('footer.contact', locale)}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

