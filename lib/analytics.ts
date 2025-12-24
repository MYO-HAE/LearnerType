// Google Analytics 4 event tracking

declare global {
  interface Window {
    gtag?: (command: string, targetId: string, config?: any) => void;
  }
}

export function trackEvent(eventName: string, parameters?: Record<string, any>) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, parameters);
  }
}

export function trackLanguageSet(locale: string) {
  trackEvent('language_set', { locale });
}

export function trackModelSelected(model: 'vark' | 'kolb' | 'gardner') {
  trackEvent('model_selected', { model });
}

export function trackQuizStarted(model: 'vark' | 'kolb' | 'gardner') {
  trackEvent('quiz_started', { model });
}

export function trackQuizCompleted(
  model: 'vark' | 'kolb' | 'gardner',
  duration: number,
  deviceType: string
) {
  trackEvent('quiz_completed', {
    model,
    duration_seconds: Math.round(duration / 1000),
    device_type: deviceType,
  });
}

export function trackResultViewed(model: 'vark' | 'kolb' | 'gardner') {
  trackEvent('result_viewed', { model });
}

export function trackShareClicked(model: 'vark' | 'kolb' | 'gardner') {
  trackEvent('share_clicked', { model });
}

export function trackTryAnotherModel() {
  trackEvent('try_another_model_clicked');
}

