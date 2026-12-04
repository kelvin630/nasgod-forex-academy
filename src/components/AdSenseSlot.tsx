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
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current) return;
    pushedRef.current = true;
    try {
      if (typeof window !== 'undefined') {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch {
      // AdSense script blocked or inactive in local preview
    }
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
      <div className="min-h-[90px] w-full overflow-hidden rounded-lg bg-white">
        {/* fx_kelvin */}
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-2595996674961078"
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
