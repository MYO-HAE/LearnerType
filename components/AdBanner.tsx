'use client';

import { useEffect } from 'react';

interface AdBannerProps {
  adClient?: string;
  adSlot?: string;
}

/**
 * Bottom banner ad component for quiz pages
 * Uses AdSense anchor ads (configured via Auto Ads) or manual ad unit
 * Layout-safe: adds padding to prevent overlap with navigation buttons
 */
export default function AdBanner({ adClient, adSlot }: AdBannerProps) {
  useEffect(() => {
    // Push ad to AdSense queue if script is loaded
    if (typeof window !== 'undefined' && (window as any).adsbygoogle && adSlot) {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch (e) {
        console.error('AdSense error:', e);
      }
    }
  }, [adSlot]);

  // If using Auto Ads (anchor), no manual ad unit needed
  // Auto Ads will automatically place anchor ads at bottom
  // This component just reserves space and provides container if needed
  if (!adSlot) {
    // Reserve space for Auto Ads anchor (typically 50-100px height)
    // Fixed height prevents CLS (Cumulative Layout Shift)
    return (
      <div 
        className="w-full" 
        style={{ minHeight: '100px', paddingBottom: '80px' }}
        aria-label="Advertisement"
      >
        {/* Auto Ads will inject anchor ad here */}
      </div>
    );
  }

  // Manual ad unit (if not using Auto Ads)
  return (
    <div className="w-full pb-4 pt-8 flex justify-center" aria-label="Advertisement">
      <ins
        className="adsbygoogle block"
        style={{ display: 'block', minHeight: '100px' }}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format="horizontal"
        data-full-width-responsive="true"
      />
    </div>
  );
}

