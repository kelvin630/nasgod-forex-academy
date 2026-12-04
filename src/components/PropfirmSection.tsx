import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Award,
  LineChart,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import propfirmFundedBlueprintImg from '../assets/images/propfirm_funded_blueprint_1796387036117.jpg';
import { AdSenseSlot } from './AdSenseSlot';
import { ScrollReveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { LotSizeCalculatorCard } from './CalculatorSection';
import {
  XM_PARTNER_CONFIG,
  TRADINGVIEW_PARTNER_CONFIG,
} from '../data/platformGuides';

const E8_REFERRAL_URL = 'https://e8markets.com/d/FX_KELVIN';

interface PartnerReferralItem {
  id: string;
  title: string;
  category: 'Propfirm' | 'Broker' | 'Charting';
  codeOrRef: string;
  url: string;
  description: string;
  badge: string;
}

const ALL_PARTNER_ITEMS: PartnerReferralItem[] = [
  {
    id: 'e8-markets',
    title: 'E8 Markets Propfirm',
    category: 'Propfirm',
    codeOrRef: 'FX_KELVIN',
    url: E8_REFERRAL_URL,
    description: 'Official partner evaluation discount code and direct sign-up link for E8 One, E8 Track & E8 Classic challenges.',
    badge: 'OFFICIAL CODE',
  },
  {
    id: 'xm-broker',
    title: 'XM Global Broker',
    category: 'Broker',
    codeOrRef: 'RAFII27KY',
    url: XM_PARTNER_CONFIG.partnerLink,
    description: 'Register your XM trading account for institutional execution, MT5 compatibility, and tight spreads.',
    badge: 'PARTNER LINK',
  },
  {
    id: 'tradingview',
    title: 'TradingView Charting',
    category: 'Charting',
    codeOrRef: 'iamkelvinamissah',
    url: TRADINGVIEW_PARTNER_CONFIG.partnerLink,
    description: 'Upgrade your charting workspace and support NASGOD Academy using the official referral link.',
    badge: 'SPECIAL LINK',
  },
];

export function PropfirmSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, code: string) => {
    void navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Header */}
      <ScrollReveal className="pb-6 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#0077B6] mb-1">
            Official Partnerships · Propfirm, Broker &amp; Charting Referrals
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-tight">
            Propfirm &amp; Broker Referral Hub
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Access all verified partner codes and referral links for E8 Markets, XM Broker, and TradingView in one central location.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={E8_REFERRAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0077B6] hover:bg-[#006298] text-white text-xs font-semibold rounded-lg transition-colors"
          >
            <span>E8 Propfirm Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </ScrollReveal>

      {/* All Partner Cards Grid */}
      <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ALL_PARTNER_ITEMS.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <StaggerItem key={item.id}>
              <motion.div
                whileHover={{ y: -4 }}
                className="h-full bg-white border-2 border-slate-200 hover:border-[#0077B6] rounded-2xl p-6 shadow-sm flex flex-col justify-between transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#0077B6]/10 text-[#0077B6]">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {item.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-[#0A0A0A]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs font-mono font-bold text-[#0A0A0A]">
                    <span className="truncate max-w-[170px]">{item.codeOrRef}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.codeOrRef)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-300 rounded text-[11px] font-sans font-semibold text-[#0A0A0A] cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span className="text-emerald-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#0077B6]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-xs font-bold rounded-xl transition-colors no-underline"
                  >
                    <span>Open Partner Link</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </StaggerItem>
          );
        })}
      </StaggerGrid>

      {/* Normal Lot Size & Risk Calculator */}
      <ScrollReveal delay={0.08}>
        <LotSizeCalculatorCard
          title="Normal Lot Size & Risk Calculator"
          subtitle="Calculate exact Standard, Mini, and Micro lots for any account balance ($1k, $5k, $10k, $25k, $50k, $100k) with disciplined 1% risk management before entering any order on MT5."
          defaultBalance="10000"
          defaultRisk="1"
        />
      </ScrollReveal>

      {/* Comprehensive E8 Markets Review */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <ScrollReveal className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0A0A0A]">
                Comprehensive E8 Markets Review
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Evaluated on rules transparency, spreads, payout reliability &amp; dashboard UX
              </p>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-lg font-extrabold text-[#0077B6] tabular-nums">
              <Award className="w-5 h-5" />
              <span>4.8 / 5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <p className="text-xs font-bold text-[#0A0A0A] mb-1">Evaluation Rules</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                E8 One offers a clean 1-step challenge with customizable drawdown parameters, while E8 Track provides a lower-fee 3-step path for patient price action traders.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <p className="text-xs font-bold text-[#0A0A0A] mb-1">Drawdown Structure</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pay close attention to EOD trailing vs. static balance drawdown rules on E8 One. Never risk more than 1% per idea so normal pullbacks never breach daily limits.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <p className="text-xs font-bold text-[#0A0A0A] mb-1">Payout Speed</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                On-demand payout requests via Plane / Rise / Crypto once payout eligibility metrics are met, typically processed within 1–3 business days.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <p className="text-xs font-bold text-[#0A0A0A] mb-1">Spreads &amp; Execution</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Clean institutional liquidity on EUR/USD, GBP/USD, XAU/USD, and US100 during London &amp; New York sessions on cTrader, Match-Trader, and TradeLocker.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="text-sm font-bold text-[#0A0A0A] mb-2.5">Pros</h3>
              <ul className="space-y-2 text-xs text-slate-700">
                {[
                  'Highly customizable E8 Classic & E8 One evaluation rules',
                  'Clean trader analytics portal with real-time drawdown tracking',
                  'Fast payout turnaround and up to 80%–100% profit split scaling',
                  'No time limit to pass evaluations—trade only A+ setups',
                ].map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0077B6] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#0A0A0A] mb-2.5">Watch-Outs (Cons)</h3>
              <ul className="space-y-2 text-xs text-slate-700">
                {[
                  'E8 One uses trailing EOD drawdown—big open-profit givebacks hurt',
                  'Strict consistency or news-window rules apply on select funded tiers',
                  'Higher risk (>1.5%/trade) fails quickly during normal losing streaks',
                ].map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#0A0A0A] text-white rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#00A8E8]">
              <ShieldCheck className="w-4 h-4" />
              <span>NASGOD&apos;s Personal Tips for Passing E8 Markets</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              1. Trade 0.5% risk until you build a +2% profit cushion above starting balance, then move to 1.0%. 2. Focus exclusively on 1–2 instruments (such as XAU/USD or EUR/USD) during London/NY overlap. 3. Stop trading for the day after 1 winning 1:3 R:R trade or 2 consecutive losses.
            </p>
          </div>
        </ScrollReveal>

        {/* Right Sidebar with AdSense */}
        <ScrollReveal delay={0.1} className="lg:col-span-4 space-y-6">
          <AdSenseSlot
            slotId="7450953794"
            format="auto"
            label="fx_kelvin"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
