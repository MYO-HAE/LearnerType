'use client';

import { useEffect } from 'react';
import Script from 'next/script';

interface AdSenseProps {
  adClient: string;
  adSlot?: string;
  style?: React.CSSProperties;
  format?: string;
  responsive?: boolean;
}

/**
 * AdSense component for displaying ads
 * Supports both Auto Ads (vignette/anchor) and manual ad units
 */
export default function AdSense({ 
  adClient, 
  adSlot, 
  style,
  format = 'auto',
  responsive = true 
}: AdSenseProps) {
  useEffect(() => {
    // Ensure AdSense script is loaded
    if (typeof window !== 'undefined' && (window as any).adsbygoogle) {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch (e) {
        console.error('AdSense error:', e);
      }
    }
  }, []);

  // If no adSlot, this is for Auto Ads (vignette/anchor) - just load the script
  if (!adSlot) {
    return (
      <Script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`}
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
    );
  }

  // Manual ad unit (for bottom banner)
  return (
    <>
      <Script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adClient}`}
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
          ...style,
        }}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </>
  );
}

