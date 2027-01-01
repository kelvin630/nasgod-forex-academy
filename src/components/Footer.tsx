import { NASGOD_LOGO_URL } from '../data/curriculum';
import { NavTab } from '../types/academy';
import { ScrollReveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface FooterProps {
  onNavigate: (tab: NavTab) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (tab: NavTab) => {
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          <StaggerItem className="md:col-span-4 space-y-3.5">
            <div className="flex items-center gap-3">
              <img
                src={NASGOD_LOGO_URL}
                alt="NASGOD Forex Academy Logo"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover bg-white border border-white/20"
              />
              <div>
                <p className="font-display font-extrabold text-lg text-white tracking-tight">
                  NASGOD Forex Academy
                </p>
                <p className="text-xs text-slate-400">Pure Price Action &amp; Index Execution</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Structured Forex, Gold (XAU/USD), and NASDAQ (US100) trading education grounded in clean market structure, 1% risk discipline, and practical platform setup.
            </p>
          </StaggerItem>

          <StaggerItem className="md:col-span-2 space-y-3">
            <p className="text-xs font-bold text-white">Academy</p>
            <div className="flex flex-col gap-2 text-xs text-slate-400">
              <button type="button" onClick={() => go('beginner-course')} className="text-left hover:text-[#00A8E8] transition-colors cursor-pointer">
                Beginner Course
              </button>
              <button type="button" onClick={() => go('platform-setup')} className="text-left hover:text-[#00A8E8] transition-colors cursor-pointer">
                MT5, XM &amp; TradingView
              </button>
              <button type="button" onClick={() => go('mentorship')} className="text-left hover:text-[#00A8E8] transition-colors cursor-pointer">
                1-on-1 Mentorship
              </button>
              <button type="button" onClick={() => go('dashboard')} className="text-left hover:text-[#00A8E8] transition-colors cursor-pointer">
                Student Dashboard
              </button>
            </div>
          </StaggerItem>

          <StaggerItem className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold text-white">Tools &amp; Evaluations</p>
            <div className="flex flex-col gap-2 text-xs text-slate-400">
              <button type="button" onClick={() => go('ai-analyser')} className="text-left hover:text-[#00A8E8] transition-colors cursor-pointer">
                AI Chart Analyser
              </button>
              <button type="button" onClick={() => go('calculator')} className="text-left hover:text-[#00A8E8] transition-colors cursor-pointer">
                Lot Size &amp; Pips Calculators
              </button>
              <button type="button" onClick={() => go('propfirm')} className="text-left hover:text-[#00A8E8] transition-colors cursor-pointer">
                E8 Markets Propfirm Guide
              </button>
              <button type="button" onClick={() => go('reviews')} className="text-left hover:text-[#00A8E8] transition-colors cursor-pointer">
                Verified Student Reviews
              </button>
            </div>
          </StaggerItem>

          <StaggerItem className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold text-white">Risk Disclosure</p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Trading Forex and leveraged indices involves substantial risk of loss and is not suitable for every investor. All courses, calculators, and AI chart analyses are strictly educational and do not constitute financial advice.
            </p>
          </StaggerItem>
        </StaggerGrid>

        <ScrollReveal delay={0.1} distance={12} className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} NASGOD Forex Academy. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-slate-300 hover:text-[#00A8E8] transition-colors font-medium cursor-pointer"
          >
            Back to top ↑
          </button>
        </ScrollReveal>
      </div>
    
        <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} NASGOD Forex Academy. Educational & informational use only.</span>
          <div className="flex flex-wrap gap-4">
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'privacy';
                window.dispatchEvent(new HashChangeEvent('hashchange'));
              }}
              className="hover:text-white underline underline-offset-4"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'terms';
                window.dispatchEvent(new HashChangeEvent('hashchange'));
              }}
              className="hover:text-white underline underline-offset-4"
            >
              Terms of Service
            </a>
            <a
              href="#disclaimer"
              onClick={(e) => {
                e.preventDefault();
                window.location.hash = 'disclaimer';
                window.dispatchEvent(new HashChangeEvent('hashchange'));
              }}
              className="hover:text-white underline underline-offset-4"
            >
              Risk Disclaimer
            </a>
          </div>
        </div>
          <div className="mt-6 pt-4 border-t border-slate-800/40 flex flex-wrap items-center justify-center gap-6 text-sm">
        <a href="/articles/" className="hover:text-[#00A8E8] transition-colors">
          Trading Guides
        </a>
        <a href="/about.html" className="hover:text-[#00A8E8] transition-colors">
          About NASGOD
        </a>
      </div>
    </footer>
  );
}
