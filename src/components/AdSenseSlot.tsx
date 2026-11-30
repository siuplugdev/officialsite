import { useEffect, useRef } from 'react';

export const ADSENSE_CLIENT_ID = 'ca-pub-4286650309448548';
export const ADSENSE_IN_ARTICLE_SLOT = '4450699019';
export const ADSENSE_DISPLAY_SLOT = '7051590435';

interface AdSenseSlotProps {
  variant: 'in-article' | 'display';
  slotKey: string;
  className?: string;
}

export function AdSenseSlot({ variant, slotKey, className = '' }: AdSenseSlotProps) {
  const insRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    const el = insRef.current;
    if (!el) return;
    if (el.getAttribute('data-adsbygoogle-status') || el.dataset.adPushed === 'true') {
      return;
    }

    el.dataset.adPushed = 'true';
    try {
      const win = window as unknown as { adsbygoogle?: unknown[] };
      win.adsbygoogle = win.adsbygoogle || [];
      win.adsbygoogle.push({});
    } catch {
      // Ignore if script is blocked by browser extensions
    }
  }, [slotKey, variant]);

  if (variant === 'in-article') {
    return (
      <aside aria-label="Iklan dalam artikel" className={`overflow-hidden ${className}`}>
        <ins
          key={`in-article-${slotKey}`}
          ref={insRef}
          className="adsbygoogle"
          style={{ display: 'block', textAlign: 'center' }}
          data-ad-layout="in-article"
          data-ad-format="fluid"
          data-ad-client={ADSENSE_CLIENT_ID}
          data-ad-slot={ADSENSE_IN_ARTICLE_SLOT}
        />
      </aside>
    );
  }

  return (
    <aside aria-label="Iklan" className={`overflow-hidden ${className}`}>
      <ins
        key={`display-${slotKey}`}
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={ADSENSE_DISPLAY_SLOT}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
