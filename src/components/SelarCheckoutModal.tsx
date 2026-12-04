import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Lock,
  ExternalLink,
  X,
  ShieldCheck,
  RefreshCw,
  CreditCard,
  Smartphone,
  CheckCircle2,
} from 'lucide-react';

interface SelarCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  checkoutUrl?: string;
}

export const SELAR_MENTORSHIP_URL = 'https://selar.com/fx_kelvinmentorship';

export function SelarCheckoutModal({
  isOpen,
  onClose,
  checkoutUrl = SELAR_MENTORSHIP_URL,
}: SelarCheckoutModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIframeLoaded(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleOpenExternal = () => {
    window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Selar Secured Payment Window"
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl h-[92vh] max-h-[860px] bg-[#0A0A0A] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-white"
          >
            {/* Window Titlebar */}
            <div className="px-4 py-3 bg-[#111111] border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                </div>

                <div className="flex items-center gap-2 min-w-0 px-3 py-1 bg-black/50 border border-white/10 rounded-lg text-xs">
                  <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-mono text-slate-300 truncate max-w-[200px] sm:max-w-md">
                    {checkoutUrl}
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold uppercase shrink-0">
                    <ShieldCheck className="w-3 h-3" />
                    SSL Secured
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleOpenExternal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  title="Open Selar in a new browser tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open in New Tab</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close window and return to academy"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* In-Window Information Bar */}
            <div className="px-4 py-2.5 bg-[#171717] border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-300 shrink-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white">1-on-1 Mentorship &amp; Advance Lessons</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="font-mono font-bold text-[#00A8E8]">$300 USD</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-400 hidden md:inline">Instant enrollment confirmation by Selar</span>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Smartphone className="w-3 h-3 text-[#00A8E8]" />
                  MoMo
                </span>
                <span className="inline-flex items-center gap-1">
                  <CreditCard className="w-3 h-3 text-[#00A8E8]" />
                  Cards
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Bank Transfer
                </span>
              </div>
            </div>

            {/* Embedded Selar Frame Container */}
            <div className="flex-1 relative bg-white overflow-hidden flex flex-col">
              {!iframeLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-[#0A0A0A] text-white z-10 text-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-[#0077B6] animate-spin" />
                  <div>
                    <p className="text-sm font-bold">Connecting to Selar Secured Gateway...</p>
                    <p className="text-xs text-slate-400 mt-1">
                      Loading checkout window for Kelvin Amissah (NASGOD)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenExternal}
                    className="mt-3 px-4 py-2 bg-[#0077B6] hover:bg-[#00A8E8] text-white text-xs font-bold rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Selar Secure Checkout in New Tab</span>
                  </button>
                </div>
              )}

              <iframe
                src={checkoutUrl}
                title="Selar 1-on-1 Forex Trading Mentorship Checkout"
                onLoad={() => setIframeLoaded(true)}
                onError={() => setIframeLoaded(true)}
                className="w-full h-full border-0 bg-white"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-top-navigation-by-user-activation"
              />
            </div>

            {/* Window Footer with Instant Fallback */}
            <div className="px-4 py-2.5 bg-[#111111] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400 shrink-0">
              <p>
                Browsing inside NASGOD Academy without leaving the website.
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleOpenExternal}
                  className="text-[#00A8E8] hover:underline font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>If your bank restricts in-frame PINs, click here to open Selar directly</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-xs font-semibold cursor-pointer"
                >
                  Return to Academy
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
