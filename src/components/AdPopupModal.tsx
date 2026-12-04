import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';
import { AdSenseSlot } from './AdSenseSlot';
import { XM_PARTNER_CONFIG, TRADINGVIEW_PARTNER_CONFIG } from '../data/platformGuides';

const E8_REFERRAL_URL = 'https://e8markets.com/d/FX_KELVIN';

export function AdPopupModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [activePromoIndex, setActivePromoIndex] = useState(0);

  const promos = [
    {
      title: 'E8 Markets Propfirm Partner',
      subtitle: 'Use Code FX_KELVIN for Evaluation Discount',
      desc: 'Fund your trading career with E8 Markets. Up to $300k challenge accounts with clean drawdown rules.',
      url: E8_REFERRAL_URL,
      cta: 'Get E8 Discount ($FX_KELVIN)',
    },
    {
      title: 'XM Global Broker Partnership',
      subtitle: 'Partner Code: RAFII27KY',
      desc: 'Enjoy lightning-fast MT5 execution, tight spreads, and reliable execution during London & NY sessions.',
      url: XM_PARTNER_CONFIG.partnerLink,
      cta: 'Open XM Account',
    },
    {
      title: 'TradingView Professional Charting',
      subtitle: 'Clean Naked Price Action Workspace',
      desc: 'Setup your multi-timeframe charts and price alerts with the official NASGOD partner link.',
      url: TRADINGVIEW_PARTNER_CONFIG.partnerLink,
      cta: 'Open TradingView',
    },
  ];

  useEffect(() => {
    // 2 minutes interval: 2 * 60 * 1000 = 120,000 ms
    const intervalTimer = window.setInterval(() => {
      // Pick next promo cyclically
      setActivePromoIndex((prev) => (prev + 1) % promos.length);
      setIsOpen(true);
    }, 120000);

    return () => {
      window.clearInterval(intervalTimer);
    };
  }, [promos.length]);

  if (!isOpen) return null;

  const promo = promos[activePromoIndex];

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sponsored Partner Offer"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setIsOpen(false);
          }
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-lg bg-white border-2 border-[#0A0A0A] rounded-3xl shadow-2xl overflow-hidden flex flex-col text-[#0A0A0A]"
        >
          {/* Header */}
          <div className="px-6 py-4 bg-[#0A0A0A] text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00A8E8] animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00A8E8]">
                Sponsored Partner Offer
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close sponsor popup"
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0077B6]/10 text-[#0077B6] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{promo.subtitle}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-[#0A0A0A] tracking-tight">
                {promo.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {promo.desc}
              </p>
            </div>

            {/* AdSense Unit Integration */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col items-center justify-center">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-2">
                Advertisement
              </span>
              <AdSenseSlot slotId="7450953794" format="auto" label="fx_kelvin" />
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <a
                href={promo.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#0077B6] hover:bg-[#006298] text-white text-sm font-bold rounded-xl transition-colors shadow-md no-underline cursor-pointer"
              >
                <span>{promo.cta}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-full sm:w-auto px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Continue Reading
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verified NASGOD partner link · Supports free academy updates</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
