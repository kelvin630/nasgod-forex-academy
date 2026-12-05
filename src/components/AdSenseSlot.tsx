import { useEffect, useRef } from 'react';

interface AdSenseSlotProps {
  slotId?: string;
  format?: 'auto' | 'horizontal' | 'rectangle' | 'vertical';
  label?: string;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSenseSlot({
  slotId = '7450953794',
  format = 'auto',
  label = 'fx_kelvin',
  className = '',
}: AdSenseSlotProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current) return;

    const tryPushAd = () => {
      const el = containerRef.current;
      if (!el || pushedRef.current) return false;

      if (el.offsetWidth === 0 || el.offsetParent === null) {
        return false;
      }

      pushedRef.current = true;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // AdSense script blocked or still initializing
      }
      return true;
    };

    if (tryPushAd()) return;

    const timer = window.setTimeout(tryPushAd, 350);
    window.addEventListener('resize', tryPushAd);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', tryPushAd);
    };
  }, [slotId]);

  return (
    <aside
      aria-label="Advertisement"
      className={`bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 text-center ${className}`}
    >
      <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium mb-2">
        <span>Advertisement</span>
        <span className="font-mono">{label}</span>
      </div>
      <div
        ref={containerRef}
        className="min-h-[90px] w-full overflow-hidden rounded-lg bg-white"
      >
        {/* fx_kelvin */}
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%' }}
          data-ad-client="ca-pub-2595996674961078"
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}