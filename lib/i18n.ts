export type Locale = 'ko' | 'en';

export const defaultLocale: Locale = 'ko';
export const supportedLocales: Locale[] = ['ko', 'en'];

export function detectLocale(): Locale {
  if (typeof window === 'undefined') return defaultLocale;
  
  // Check localStorage first
  const stored = localStorage.getItem('locale') as Locale | null;
  if (stored && supportedLocales.includes(stored)) {
    return stored;
  }
  
  // Check browser locale
  const browserLang = navigator.language.split('-')[0];
  if (browserLang === 'ko' || browserLang === 'en') {
    return browserLang as Locale;
  }
  
  return defaultLocale;
}

export function setLocale(locale: Locale) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('locale', locale);
  }
}

