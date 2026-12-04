import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Laptop,
  LineChart,
  Link2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  CandlestickChart,
  Calculator,
} from 'lucide-react';
import mt5XmConnectImg from '../assets/images/mt5_xm_connect_guide_1796385809931.jpg';
import tradingviewChartImg from '../assets/images/tradingview_clean_chart_1796385810407.jpg';
import {
  MT5_OFFICIAL_DOWNLOADS,
  TRADINGVIEW_PARTNER_CONFIG,
  TRADINGVIEW_SHORTCUTS,
  TRADINGVIEW_WORKFLOW_STEPS,
  XM_PARTNER_CONFIG,
  XM_TO_MT5_STEPS,
} from '../data/platformGuides';
import { NavTab } from '../types/academy';
import {
  EASE_EXPO,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

interface PlatformSetupSectionProps {
  initialFocus?: 'mt5-xm' | 'tradingview';
  onNavigate?: (tab: NavTab) => void;
  embedded?: boolean;
}

export function PlatformSetupSection({
  initialFocus = 'mt5-xm',
  onNavigate,
  embedded = false,
}: PlatformSetupSectionProps) {
  const [guideTab, setGuideTab] = useState<'mt5-xm' | 'tradingview'>(initialFocus);
  const [deviceFilter, setDeviceFilter] = useState<'mobile' | 'desktop'>('mobile');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    setGuideTab(initialFocus);
  }, [initialFocus]);

  const hasXmCode = XM_PARTNER_CONFIG.partnerCode.trim().length > 0;
  const hasXmLink = XM_PARTNER_CONFIG.partnerLink.trim().length > 0;
  const xmUrl = hasXmLink
    ? XM_PARTNER_CONFIG.partnerLink
    : XM_PARTNER_CONFIG.officialFallbackUrl;

  const hasTvLink = TRADINGVIEW_PARTNER_CONFIG.partnerLink.trim().length > 0;
  const tvUrl = hasTvLink
    ? TRADINGVIEW_PARTNER_CONFIG.partnerLink
    : TRADINGVIEW_PARTNER_CONFIG.officialFallbackUrl;

  const filteredDownloads = MT5_OFFICIAL_DOWNLOADS.filter(
    (d) => d.group === deviceFilter
  );

  const handleCopyXmCode = () => {
    if (!hasXmCode) return;
    void navigator.clipboard.writeText(XM_PARTNER_CONFIG.partnerCode);
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section
      className={
        embedded
          ? 'space-y-8'
          : 'max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10'
      }
    >
      {/* Header + Sub-Tab Switcher */}
      <ScrollReveal className="pb-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <p className="text-xs font-semibold text-[#0077B6] mb-1">
            Execution &amp; Charting Setup · Beginner Ready
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-tight">
            {guideTab === 'mt5-xm'
              ? 'Download MT5 & Connect XM Broker'
              : 'How to Use TradingView for Pure Price Action'}
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            {guideTab === 'mt5-xm'
              ? 'Step-by-step instructions to install official MetaTrader 5 (MT5) on mobile or desktop and link your XM trading account cleanly.'
              : 'Configure clean naked candlestick charts, top-down timeframes, zones, and alerts on TradingView—zero indicator clutter.'}
          </p>
        </div>

        {/* Interactive Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8FAFC] border border-slate-200 rounded-xl w-fit">
          {[
            { id: 'mt5-xm' as const, label: '1. MT5 & XM Broker', icon: Smartphone },
            { id: 'tradingview' as const, label: '2. How to Use TradingView', icon: LineChart },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = guideTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGuideTab(tab.id)}
                className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                  active ? 'text-white' : 'text-slate-600 hover:text-[#0A0A0A]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="platform-guide-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 bg-[#0A0A0A] rounded-lg"
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      <AnimatePresence mode="wait">
        {guideTab === 'mt5-xm' ? (
          <motion.div
            key="guide-mt5-xm"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
            className="space-y-10"
          >
            {/* Part A: Official MetaTrader 5 Download (No Partner Link on MT5) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0077B6] mb-1">
                    <Download className="w-4 h-4" />
                    <span>Step 1 · Official MetaQuotes Platform</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A0A0A]">
                    How to Download MetaTrader 5 (MT5)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    MT5 is free software published directly by MetaQuotes Software Corp. Always install from official stores.
                  </p>
                </div>

                {/* Mobile / Desktop Toggle */}
                <div className="flex p-1 bg-[#F8FAFC] border border-slate-200 rounded-lg self-start md:self-auto">
                  {[
                    { id: 'mobile' as const, label: 'Mobile (iOS / Android)', icon: Smartphone },
                    { id: 'desktop' as const, label: 'Desktop (Win / Mac)', icon: Laptop },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    const active = deviceFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDeviceFilter(opt.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
                          active
                            ? 'bg-[#0077B6] text-white'
                            : 'text-slate-600 hover:text-[#0A0A0A]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden">
                <img
                  src={mt5XmConnectImg}
                  alt="MetaTrader 5 mobile and desktop apps connecting securely to XM Broker server"
                  referrerPolicy="no-referrer"
                  className="w-full h-52 sm:h-64 object-cover"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredDownloads.map((platform) => (
                  <motion.div
                    key={platform.id}
                    whileHover={{ y: -3 }}
                    className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-mono font-semibold text-[#0077B6]">
                        Publisher: {platform.publisher}
                      </p>
                      <h3 className="text-base font-bold text-[#0A0A0A]">
                        {platform.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {platform.notes}
                      </p>
                    </div>
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-xs font-semibold rounded-lg transition-colors w-fit"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Official MT5</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </motion.div>
                ))}
              </div>

              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 text-xs text-slate-600 leading-relaxed">
                <strong className="text-[#0A0A0A]">First-Launch Tip:</strong> When you open MT5 for the first time, it may auto-open a generic &ldquo;MetaQuotes-Demo&rdquo; account. You do not need to trade on that—follow Part B below to connect your XM Broker server instead.
              </div>
            </div>

            {/* Part B: XM Broker Partnership Card & Connection Steps */}
            <ScrollReveal className="bg-[#0A0A0A] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-semibold text-[#00A8E8]">
                    Recommended Broker · MT5 Compatible
                  </span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="font-mono font-bold text-white">
                    {hasXmCode
                      ? `PARTNER CODE: ${XM_PARTNER_CONFIG.partnerCode}`
                      : 'NASGOD XM PARTNER LINK & CODE'}
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold text-white">
                  {hasXmCode
                    ? `Open XM Broker Account with Code ${XM_PARTNER_CONFIG.partnerCode}`
                    : 'XM Broker Account & Partnership Access'}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {hasXmCode || hasXmLink
                    ? 'Register your XM trading account using the official NASGOD partnership details below, choose MT5 during sign-up, and connect your server directly inside MetaTrader 5.'
                    : 'NASGOD XM partnership code and direct registration link will be added here shortly. Follow the 4 connection steps below to set up XM on MetaTrader 5 cleanly.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {hasXmCode ? (
                  <button
                    type="button"
                    onClick={handleCopyXmCode}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#0077B6] hover:bg-[#00A8E8] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied {XM_PARTNER_CONFIG.partnerCode}!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Partner Code ({XM_PARTNER_CONFIG.partnerCode})</span>
                      </>
                    )}
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 rounded-lg text-xs font-mono text-[#00A8E8]">
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Partner Code Slot Ready</span>
                  </span>
                )}

                <a
                  href={xmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#0A0A0A] hover:bg-[#00A8E8] hover:text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  <span>{hasXmLink ? 'Open XM Partner Account' : 'Visit XM Official Site'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </ScrollReveal>

            {/* 4-Step XM -> MT5 Connection Guide */}
            <div className="space-y-5">
              <ScrollReveal>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A0A0A]">
                  Step 2: How to Connect Your XM Broker Account to MT5
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Follow these 4 steps carefully so your server name and trading password match without login errors.
                </p>
              </ScrollReveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {XM_TO_MT5_STEPS.map((item) => (
                  <StaggerItem key={item.step}>
                    <motion.div
                      whileHover={{ y: -3 }}
                      className="h-full bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5"
                    >
                      <span className="font-mono text-xs font-extrabold text-[#0077B6]">
                        STEP {item.step}
                      </span>
                      <h3 className="text-base font-bold text-[#0A0A0A]">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerGrid>

              {/* NASGOD Troubleshooting & Execution Checklist */}
              <ScrollReveal className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0077B6]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Important XM + MT5 Checklist (Avoid Common Beginner Mistakes)</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-700">
                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                    <p className="font-bold text-[#0A0A0A]">1. Exact Server Match</p>
                    <p className="leading-relaxed">
                      <code className="font-mono text-[#0077B6]">XMGlobal-MT5</code> and{' '}
                      <code className="font-mono text-[#0077B6]">XMGlobal-MT5 3</code> are different servers. Always select the exact server number shown in your XM Members Area.
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                    <p className="font-bold text-[#0A0A0A]">2. Trading vs. Portal Password</p>
                    <p className="leading-relaxed">
                      MT5 requires your numeric <strong>MT5 Login ID</strong> and <strong>Trading Password</strong>—not your email address or website login password.
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                    <p className="font-bold text-[#0A0A0A]">3. Chart on TradingView, Execute on MT5</p>
                    <p className="leading-relaxed">
                      Analyze clean structure on TradingView, size your 1% risk on the NASGOD Calculator, then place your exact Stop Loss &amp; Take Profit in MT5.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="guide-tradingview"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
            className="space-y-10"
          >
            {/* TradingView Launch & Partner Card */}
            <div className="bg-[#0A0A0A] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-semibold text-[#00A8E8]">
                    Pure Price Action Charting Workspace
                  </span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="font-mono text-white">
                    {hasTvLink ? 'OFFICIAL NASGOD LINK' : 'TRADINGVIEW SETUP GUIDE'}
                  </span>
                </div>
                <h2 className="text-2xl font-extrabold text-white">
                  Master TradingView Without Clutter
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {hasTvLink
                    ? 'Open TradingView using the official NASGOD partner link below and follow the 6-step Pure Price Action layout guide.'
                    : 'NASGOD TradingView partner link will be attached here shortly. Launch TradingView below and configure your clean multi-timeframe charting workspace in under 5 minutes.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {!hasTvLink && (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 rounded-lg text-xs font-mono text-[#00A8E8]">
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Partner Link Slot Ready</span>
                  </span>
                )}
                <a
                  href={tvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0077B6] hover:bg-[#00A8E8] text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  <LineChart className="w-4 h-4" />
                  <span>{hasTvLink ? 'Open TradingView Partner Link' : 'Launch TradingView'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <img
                src={tradingviewChartImg}
                alt="TradingView clean naked candlestick chart setup with Support, Resistance, and 1:3 R:R target box"
                referrerPolicy="no-referrer"
                className="w-full h-56 sm:h-72 object-cover"
              />
            </div>

            {/* 6-Step TradingView Pure Price Action Workflow */}
            <div className="space-y-5">
              <ScrollReveal>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A0A0A]">
                  6-Step NASGOD TradingView Setup
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Everything you need to mark institutional levels, manage watchlist pairs, and spot setups clearly.
                </p>
              </ScrollReveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {TRADINGVIEW_WORKFLOW_STEPS.map((item) => (
                  <StaggerItem key={item.step}>
                    <motion.div
                      whileHover={{ y: -3 }}
                      className="h-full bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5"
                    >
                      <span className="font-mono text-xs font-extrabold text-[#0077B6]">
                        STEP {item.step}
                      </span>
                      <h3 className="text-base font-bold text-[#0A0A0A]">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            {/* Keyboard Shortcuts + Next Action Strip */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <ScrollReveal className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0077B6]">
                  <Sparkles className="w-4 h-4" />
                  <span>Essential TradingView Shortcuts</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {TRADINGVIEW_SHORTCUTS.map((sc) => (
                    <div
                      key={sc.keyCombo}
                      className="py-2.5 flex items-center justify-between gap-4 text-xs"
                    >
                      <span className="text-slate-700 font-medium">{sc.action}</span>
                      <kbd className="px-2.5 py-1 bg-[#F8FAFC] border border-slate-200 rounded-md font-mono font-bold text-[#0A0A0A] shrink-0">
                        {sc.keyCombo}
                      </kbd>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.08} className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0077B6]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Put Your TradingView Chart to Work</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Once your chart is clean, take a screenshot of XAU/USD, US100, or EUR/USD and inspect its market structure inside AIchart Analyser—or calculate your exact 1% MT5 lot size before placing an order.
                </p>
                {onNavigate && (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('ai-analyser')}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#0077B6] hover:bg-[#006298] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      <CandlestickChart className="w-3.5 h-3.5" />
                      <span>Open AIchart Analyser</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('calculator')}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#0A0A0A] hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>Lot Size Calculator</span>
                    </button>
                  </div>
                )}
              </ScrollReveal>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
