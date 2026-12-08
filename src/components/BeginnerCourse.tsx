import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  Award,
  Lock,
  Sparkles,
  Smartphone,
  Laptop,
  Download,
  ExternalLink,
  Copy,
  Check,
  LineChart,
  CandlestickChart,
  Calculator,
  ShieldCheck,
  Target,
  TrendingUp,
  TrendingDown,
  Clock,
  Globe,
  Scale,
} from 'lucide-react';
import stoplossTakeprofitImg from '../assets/images/stoploss_takeprofit_diagram_1796385807695.jpg';
import mt5XmConnectImg from '../assets/images/mt5_xm_connect_guide_1796385809931.jpg';
import tradingviewChartImg from '../assets/images/tradingview_clean_chart_1796385810407.jpg';
import firstTradeTicketImg from '../assets/images/first_trade_mt5_ticket_1796385809758.jpg';
import forexSessionsExchangeImg from '../assets/images/forex_sessions_exchange_1796386638764.jpg';
import bidAskSpreadImg from '../assets/images/bid_ask_spread_diagram_1796386639350.jpg';
import lotsLeverageBlocksImg from '../assets/images/lots_leverage_blocks_1796386641740.jpg';
import candlestickAnatomyImg from '../assets/images/candlestick_anatomy_guide_1796386641185.jpg';
import marketStructureImg from '../assets/images/market_structure_bos_choch_1796386641724.jpg';
import tradingRoutineImg from '../assets/images/trading_routine_checklist_1796386640137.jpg';
import {
  ADVANCE_MODULE,
  COURSE_MODULES,
  QUIZ_PASS_THRESHOLD,
  TOTAL_LESSONS_COUNT,
  getBlockingQuizModule,
  isAllBeginnerQuizzesPassed,
} from '../data/curriculum';
import {
  MT5_OFFICIAL_DOWNLOADS,
  TRADINGVIEW_PARTNER_CONFIG,
  TRADINGVIEW_SHORTCUTS,
  XM_PARTNER_CONFIG,
} from '../data/platformGuides';
import { useAuth } from '../context/AuthContext';
import { LessonItem, NavTab } from '../types/academy';
import { CourseCertificate } from './CourseCertificate';
import {
  EASE_EXPO,
  ScaleProgressBar,
  ScrollReveal,
} from './MotionPrimitives';

interface BeginnerCourseProps {
  initialLessonId?: string;
  onNavigate?: (tab: NavTab) => void;
}

function LessonDiagram({
  visualType,
  onNavigate,
}: {
  visualType: LessonItem['visualType'];
  onNavigate?: (tab: NavTab) => void;
}) {
  const [mt5Group, setMt5Group] = useState<'mobile' | 'desktop'>('mobile');
  const [copiedPartner, setCopiedPartner] = useState(false);
  const [tradeSide, setTradeSide] = useState<'buy' | 'sell'>('buy');
  const [spreadSession, setSpreadSession] = useState<'london' | 'rollover'>('london');
  const [pipPair, setPipPair] = useState<'eurusd' | 'usdjpy' | 'xauusd' | 'us100'>('eurusd');
  const [lotPipMove, setLotPipMove] = useState<10 | 30 | 50>(30);
  const [preTradeChecks, setPreTradeChecks] = useState<Record<string, boolean>>({
    demo: false,
    lot: false,
    sl: false,
    tp: false,
  });

  if (visualType === 'none') return null;

  if (visualType === 'stop-loss-take-profit') {
    const isBuy = tradeSide === 'buy';
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#0077B6]">
              Visual Picture & Interactive Diagram: Stop Loss (SL) & Take Profit (TP)
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Switch between Buy and Sell below to see where Stop Loss and Take Profit sit around your Entry.
            </p>
          </div>
          <div className="inline-flex p-1 bg-white border border-slate-200 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setTradeSide('buy')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md flex items-center gap-1.5 cursor-pointer transition-colors ${
                isBuy ? 'bg-[#0077B6] text-white' : 'text-slate-600 hover:text-[#0A0A0A]'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>BUY Trade</span>
            </button>
            <button
              type="button"
              onClick={() => setTradeSide('sell')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md flex items-center gap-1.5 cursor-pointer transition-colors ${
                !isBuy ? 'bg-[#0A0A0A] text-white' : 'text-slate-600 hover:text-[#0A0A0A]'
              }`}
            >
              <TrendingDown className="w-3.5 h-3.5" />
              <span>SELL Trade</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <div className="md:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
            <img
              src={stoplossTakeprofitImg}
              alt="Stop Loss and Take Profit visual chart diagram showing Entry, Stop Loss Shield below, and Take Profit target above"
              referrerPolicy="no-referrer"
              className="w-full h-48 sm:h-56 object-cover"
            />
            <p className="px-4 py-2.5 text-[11px] text-slate-600 border-t border-slate-100 bg-white">
              Picture Guide: Entry sits in the middle; the <strong className="text-red-600">Stop Loss Shield</strong> caps loss and the <strong className="text-[#0077B6]">Take Profit Target</strong> locks in gains automatically.
            </p>
          </div>

          <div className="md:col-span-5 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-2.5">
            <p className="text-xs font-bold text-[#0A0A0A]">
              {isBuy ? 'BUY Setup (Expecting Price UP ↑)' : 'SELL Setup (Expecting Price DOWN ↓)'}
            </p>

            {/* Top Level Box */}
            <div
              className={`rounded-lg p-3 border ${
                isBuy
                  ? 'bg-[#0077B6]/10 border-[#0077B6]/40 text-[#0077B6]'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1.5">
                  {isBuy ? <Target className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                  {isBuy ? 'Take Profit (TP) · ABOVE Entry' : 'Stop Loss (SL) · ABOVE Entry'}
                </span>
                <span className="font-mono">{isBuy ? '1.1140' : '1.1080'}</span>
              </div>
              <p className="text-[11px] opacity-85 mt-0.5">
                {isBuy ? '+90 pips (+3% Target)' : '-30 pips (-1% Max Risk)'}
              </p>
            </div>

            {/* Entry Middle Box */}
            <div className="rounded-lg p-3 border border-slate-300 bg-[#0A0A0A] text-white flex items-center justify-between text-xs font-bold">
              <span>Entry Price (Market Order)</span>
              <span className="font-mono text-[#00A8E8]">1.1050</span>
            </div>

            {/* Bottom Level Box */}
            <div
              className={`rounded-lg p-3 border ${
                isBuy
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : 'bg-[#0077B6]/10 border-[#0077B6]/40 text-[#0077B6]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1.5">
                  {isBuy ? <ShieldCheck className="w-3.5 h-3.5" /> : <Target className="w-3.5 h-3.5" />}
                  {isBuy ? 'Stop Loss (SL) · BELOW Entry' : 'Take Profit (TP) · BELOW Entry'}
                </span>
                <span className="font-mono">{isBuy ? '1.1020' : '1.0960'}</span>
              </div>
              <p className="text-[11px] opacity-85 mt-0.5">
                {isBuy ? '-30 pips (-1% Max Risk)' : '+90 pips (+3% Target)'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'first-trade') {
    const isBuy = tradeSide === 'buy';
    const checklistItems = [
      { key: 'demo', label: '1. Practicing on XM Demo Account first' },
      { key: 'lot', label: '2. Calculated safe Lot Size (e.g. 0.01 Micro Lot)' },
      { key: 'sl', label: '3. Typed Stop Loss (SL) to cap risk at 1%' },
      { key: 'tp', label: '4. Typed Take Profit (TP) at clean 1:3 target' },
    ];

    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#0077B6]">
              Picture Guide & Interactive MT5 First-Trade Ticket
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              See exactly what your MT5 New Order screen looks like before tapping Buy or Sell.
            </p>
          </div>
          <div className="inline-flex p-1 bg-white border border-slate-200 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setTradeSide('buy')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                isBuy ? 'bg-[#0077B6] text-white' : 'text-slate-600 hover:text-[#0A0A0A]'
              }`}
            >
              Sample BUY Order
            </button>
            <button
              type="button"
              onClick={() => setTradeSide('sell')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                !isBuy ? 'bg-[#0A0A0A] text-white' : 'text-slate-600 hover:text-[#0A0A0A]'
              }`}
            >
              Sample SELL Order
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <div className="md:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
            <img
              src={firstTradeTicketImg}
              alt="MetaTrader 5 New Order ticket showing Lot Size 0.01, Stop Loss shield, Take Profit target, and Sell/Buy buttons"
              referrerPolicy="no-referrer"
              className="w-full h-56 sm:h-64 object-cover"
            />
            <p className="px-4 py-2.5 text-[11px] text-slate-600 border-t border-slate-100">
              Visual Order Ticket: Enter <strong>Lot Size</strong> at the top, <strong>SL & TP</strong> in the middle, then tap <strong>Buy</strong> or <strong>Sell</strong>.
            </p>
          </div>

          <div className="md:col-span-6 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-extrabold text-[#0A0A0A]">
                MT5 New Order Preview · EUR/USD
              </span>
              <span className="text-[11px] font-mono font-bold text-[#0077B6]">
                Market Execution
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-2.5">
                <p className="text-[10px] text-slate-500">Lot Size</p>
                <p className="font-mono font-bold text-[#0A0A0A] mt-0.5">0.01 (Micro)</p>
              </div>
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-2.5">
                <p className="text-[10px] text-slate-500">Current Entry</p>
                <p className="font-mono font-bold text-[#0A0A0A] mt-0.5">1.1050</p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-2.5">
                <p className="text-[10px] text-red-700 font-semibold">Stop Loss (SL)</p>
                <p className="font-mono font-bold text-red-700 mt-0.5">
                  {isBuy ? '1.1020 (-$3.00)' : '1.1080 (-$3.00)'}
                </p>
              </div>
              <div className="bg-[#0077B6]/10 border border-[#0077B6]/30 rounded-lg p-2.5">
                <p className="text-[10px] text-[#0077B6] font-semibold">Take Profit (TP)</p>
                <p className="font-mono font-bold text-[#0077B6] mt-0.5">
                  {isBuy ? '1.1140 (+$9.00)' : '1.0960 (+$9.00)'}
                </p>
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <p className="text-[11px] font-bold text-[#0A0A0A]">
                Tap to Check Off Before Pressing Execute:
              </p>
              {checklistItems.map((item) => {
                const checked = Boolean(preTradeChecks[item.key]);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      setPreTradeChecks((prev) => ({
                        ...prev,
                        [item.key]: !checked,
                      }))
                    }
                    className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-left text-[11px] transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#0077B6]/10 border-[#0077B6]/40 text-[#0077B6] font-semibold'
                        : 'bg-[#F8FAFC] border-slate-200 text-slate-600'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        checked ? 'text-[#0077B6]' : 'text-slate-300'
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('calculator')}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Calculate Exact Lot Size Before Entering</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'mt5-download') {
    const platforms = MT5_OFFICIAL_DOWNLOADS.filter((d) => d.group === mt5Group);
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={mt5XmConnectImg}
            alt="MetaTrader 5 mobile and desktop terminal linked securely to broker server"
            referrerPolicy="no-referrer"
            className="w-full h-44 sm:h-56 object-cover"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#0077B6]">
              Official MetaQuotes Download Terminal
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Direct official MT5 downloads only (strictly no partnership links on MT5).
            </p>
          </div>
          <div className="inline-flex p-1 bg-white border border-slate-200 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setMt5Group('mobile')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md flex items-center gap-1.5 cursor-pointer transition-colors ${
                mt5Group === 'mobile'
                  ? 'bg-[#0A0A0A] text-white'
                  : 'text-slate-600 hover:text-[#0A0A0A]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile</span>
            </button>
            <button
              type="button"
              onClick={() => setMt5Group('desktop')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md flex items-center gap-1.5 cursor-pointer transition-colors ${
                mt5Group === 'desktop'
                  ? 'bg-[#0A0A0A] text-white'
                  : 'text-slate-600 hover:text-[#0A0A0A]'
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {platforms.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <p className="text-xs font-bold text-[#0A0A0A]">{item.name}</p>
                <p className="text-[11px] text-[#0077B6] font-mono mt-0.5">{item.publisher}</p>
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">{item.notes}</p>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#0077B6] hover:bg-[#006298] text-white text-xs font-semibold rounded-lg transition-colors w-full sm:w-fit"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Official MT5</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visualType === 'xm-connect') {
    const xmUrl = XM_PARTNER_CONFIG.partnerLink || XM_PARTNER_CONFIG.officialFallbackUrl;
    const hasCode = Boolean(XM_PARTNER_CONFIG.partnerCode);
    const hasLink = Boolean(XM_PARTNER_CONFIG.partnerLink);

    const handleCopy = () => {
      if (!hasCode) return;
      navigator.clipboard?.writeText(XM_PARTNER_CONFIG.partnerCode);
      setCopiedPartner(true);
      setTimeout(() => setCopiedPartner(false), 1800);
    };

    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={mt5XmConnectImg}
            alt="Connecting XM Broker server credentials inside MetaTrader 5 mobile and desktop apps"
            referrerPolicy="no-referrer"
            className="w-full h-44 sm:h-52 object-cover"
          />
        </div>

        <p className="text-xs font-semibold text-[#0077B6]">
          Interactive Reference: 3 Exact Credentials Needed Inside MT5
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white border border-slate-200 rounded-xl p-3.5">
            <p className="text-[11px] text-slate-500">1. Broker Server</p>
            <p className="text-sm font-mono font-bold text-[#0A0A0A] mt-1">
              XMGlobal-MT5 / MT5 3
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Match exact server number</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-3.5">
            <p className="text-[11px] text-slate-500">2. Numeric Login ID</p>
            <p className="text-sm font-mono font-bold text-[#0077B6] mt-1">e.g. 81490231</p>
            <p className="text-[11px] text-slate-500 mt-1">From XM Members Area</p>
          </div>
          <div className="bg-[#0A0A0A] text-white rounded-xl p-3.5">
            <p className="text-[11px] text-slate-400">3. Trading Password</p>
            <p className="text-sm font-mono font-bold text-[#00A8E8] mt-1">MT5 Account Pass</p>
            <p className="text-[11px] text-slate-400 mt-1">Not your XM website email pass</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-bold text-[#0A0A0A]">
              NASGOD XM Broker Partnership Slot
            </p>
            {hasCode ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#0077B6]">
                  Partner Code: {XM_PARTNER_CONFIG.partnerCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-[#F8FAFC] border border-slate-200 rounded hover:border-[#0077B6] cursor-pointer"
                >
                  {copiedPartner ? (
                    <>
                      <Check className="w-3 h-3 text-[#0077B6]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <p className="text-[11px] text-slate-500">
                NASGOD XM Partner Code & Link will be added here soon.
              </p>
            )}
          </div>
          <a
            href={xmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#0077B6] hover:bg-[#006298] text-white text-xs font-semibold rounded-lg transition-colors shrink-0"
          >
            <span>{hasLink ? 'Open XM via NASGOD Link' : 'Visit Official XM Website'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  if (visualType === 'tradingview-setup') {
    const tvUrl =
      TRADINGVIEW_PARTNER_CONFIG.partnerLink ||
      TRADINGVIEW_PARTNER_CONFIG.officialFallbackUrl;
    const hasTvLink = Boolean(TRADINGVIEW_PARTNER_CONFIG.partnerLink);

    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={tradingviewChartImg}
            alt="Clean TradingView monitor showing naked Japanese candlesticks, horizontal support and resistance zones, and 1:3 R:R target box"
            referrerPolicy="no-referrer"
            className="w-full h-48 sm:h-60 object-cover"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#0077B6]">
              TradingView Pure Price Action Quick Reference
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {hasTvLink
                ? 'Launch TradingView using the NASGOD partner link below.'
                : 'NASGOD TradingView partner link will be added here soon.'}
            </p>
          </div>
          <a
            href={tvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-xs font-semibold rounded-lg transition-colors shrink-0"
          >
            <LineChart className="w-3.5 h-3.5" />
            <span>{hasTvLink ? 'Open TradingView (Partner)' : 'Open TradingView'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {TRADINGVIEW_SHORTCUTS.map((sc) => (
            <div
              key={sc.keyCombo}
              className="bg-white border border-slate-200 rounded-lg px-3 py-2.5 flex items-center justify-between gap-2"
            >
              <span className="text-[11px] text-slate-600 leading-snug">{sc.action}</span>
              <kbd className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#0A0A0A] text-white rounded shrink-0">
                {sc.keyCombo}
              </kbd>
            </div>
          ))}
        </div>

        {onNavigate && (
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('ai-analyser')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0077B6] hover:bg-[#006298] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <CandlestickChart className="w-3.5 h-3.5" />
              <span>Test Screenshot in AIchart Analyser</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-300 hover:border-[#0077B6] text-[#0A0A0A] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Calculate Lot Size</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  if (visualType === 'currency-exchange') {
    const sessions = [
      { city: 'Sydney', hours: '22:00 – 07:00 GMT', note: 'Quiet Pacific open' },
      { city: 'Tokyo (Asian)', hours: '00:00 – 09:00 GMT', note: 'JPY pairs & range build' },
      { city: 'London', hours: '07:00 – 16:00 GMT', note: 'High liquidity & sweeps' },
      { city: 'New York', hours: '13:00 – 22:00 GMT', note: 'Peak overlap (13:00–16:00)' },
    ];
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <p className="text-xs font-semibold text-[#0077B6] flex items-center gap-1.5">
          <Globe className="w-4 h-4 shrink-0" />
          <span>Visual Picture & Diagram: 24/5 Global Forex Market Sessions</span>
        </p>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={forexSessionsExchangeImg}
            alt="Global 24/5 Forex currency exchange map highlighting Sydney, Tokyo, London, and New York sessions"
            referrerPolicy="no-referrer"
            className="w-full h-48 sm:h-60 object-cover"
          />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {sessions.map((s) => (
            <div key={s.city} className="bg-white border border-slate-200 rounded-xl p-3.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A0A0A]">
                <Clock className="w-3.5 h-3.5 text-[#0077B6]" />
                <span>{s.city}</span>
              </div>
              <p className="text-[11px] font-mono text-[#0077B6] mt-1">{s.hours}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visualType === 'base-quote') {
    const isBuy = tradeSide === 'buy';
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs font-semibold text-[#0077B6]">
            Visual Guide: Base vs. Quote Currency (Interactive Buy / Sell)
          </p>
          <div className="inline-flex p-1 bg-white border border-slate-200 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setTradeSide('buy')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                isBuy ? 'bg-[#0077B6] text-white' : 'text-slate-600'
              }`}
            >
              Clicking BUY
            </button>
            <button
              type="button"
              onClick={() => setTradeSide('sell')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                !isBuy ? 'bg-[#0A0A0A] text-white' : 'text-slate-600'
              }`}
            >
              Clicking SELL
            </button>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={forexSessionsExchangeImg}
            alt="EUR and USD currency exchange diagram showing Base and Quote pair relationship"
            referrerPolicy="no-referrer"
            className="w-full h-44 sm:h-52 object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center text-center">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Base Currency (Item)</p>
            <p className="text-2xl font-extrabold font-mono text-[#0A0A0A] mt-1">1 EUR</p>
            <p className="text-[11px] text-[#0077B6] mt-1 font-medium">
              {isBuy ? 'You BUY Euro (Expect ↑)' : 'You SELL Euro (Expect ↓)'}
            </p>
          </div>
          <div className="text-sm font-mono font-bold text-[#0077B6]">= 1.1050 →</div>
          <div className="bg-[#0A0A0A] text-white rounded-xl p-4">
            <p className="text-xs text-slate-400">Quote Currency (Price Tag)</p>
            <p className="text-2xl font-extrabold font-mono mt-1">$1.1050 USD</p>
            <p className="text-[11px] text-[#00A8E8] mt-1 font-medium">
              {isBuy ? 'Paying USD per 1 Euro' : 'Receiving USD per 1 Euro'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'bid-ask-spread') {
    const isLondon = spreadSession === 'london';
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#0077B6]">
              Picture & Interactive Diagram: Bid, Ask & Spread Cost
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Compare spreads during peak London/NY volume vs. quiet 5 PM rollover.
            </p>
          </div>
          <div className="inline-flex p-1 bg-white border border-slate-200 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setSpreadSession('london')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                isLondon ? 'bg-[#0077B6] text-white' : 'text-slate-600'
              }`}
            >
              London / NY Peak
            </button>
            <button
              type="button"
              onClick={() => setSpreadSession('rollover')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                !isLondon ? 'bg-[#0A0A0A] text-white' : 'text-slate-600'
              }`}
            >
              5 PM Rollover
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          <div className="md:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <img
              src={bidAskSpreadImg}
              alt="Bid price below Ask price with Spread gap highlighted on EUR/USD quote"
              referrerPolicy="no-referrer"
              className="w-full h-48 sm:h-56 object-cover"
            />
          </div>
          <div className="md:col-span-5 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3">
            <div className="p-3 rounded-lg bg-[#0077B6]/10 border border-[#0077B6]/30 flex items-center justify-between">
              <span className="text-xs font-bold text-[#0077B6]">ASK (Buy Price)</span>
              <span className="font-mono font-extrabold text-[#0A0A0A]">
                {isLondon ? '1.12308' : '1.12345'}
              </span>
            </div>
            <div className="text-center py-1">
              <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-[#0A0A0A] text-white">
                Spread = {isLondon ? '0.8 Pips (Razor Thin ✓)' : '4.5 Pips (Wide · Avoid!)'}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-slate-100 border border-slate-300 flex items-center justify-between">
              <span className="text-xs font-bold text-[#0A0A0A]">BID (Sell Price)</span>
              <span className="font-mono font-extrabold text-[#0A0A0A]">1.12300</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {isLondon
                ? 'High institutional liquidity keeps trading costs tiny during London & New York sessions.'
                : 'Low liquidity at 5 PM EST widens spreads dramatically—never place tight stops here.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'pip-ruler') {
    const pairs = {
      eurusd: {
        label: 'EUR/USD',
        before: '1.105',
        pipDigit: '4',
        after: '2',
        rule: '4th decimal digit (0.0001) = 1 Pip',
        example: '1.1050 → 1.1075 = +25 Pips',
      },
      usdjpy: {
        label: 'USD/JPY',
        before: '150.2',
        pipDigit: '8',
        after: '5',
        rule: '2nd decimal digit (0.01) = 1 Pip',
        example: '150.00 → 150.30 = +30 Pips',
      },
      xauusd: {
        label: 'XAU/USD (Gold)',
        before: '2650.',
        pipDigit: '4',
        after: '0',
        rule: '1st decimal ($0.10) = 1 Pip ($1.00 = 10 Pips)',
        example: '2650.00 → 2655.00 = +50 Pips',
      },
      us100: {
        label: 'US100 (NASDAQ)',
        before: '2054',
        pipDigit: '8',
        after: '.0',
        rule: 'Whole integer digit (1.0) = 1 Index Point',
        example: '20,500 → 20,560 = +60 Points',
      },
    };
    const active = pairs[pipPair];

    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs font-semibold text-[#0077B6]">
            Interactive Pip Ruler: Click Any Instrument to Spot the Pip Digit
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(pairs) as Array<keyof typeof pairs>).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setPipPair(key)}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md cursor-pointer transition-colors ${
                  pipPair === key
                    ? 'bg-[#0A0A0A] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-[#0077B6]'
                }`}
              >
                {pairs[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 text-center space-y-3">
          <p className="text-xs font-semibold text-slate-500">{active.label}</p>
          <p className="text-3xl sm:text-4xl font-mono font-extrabold text-[#0A0A0A] tracking-wider">
            {active.before}
            <span className="bg-[#0077B6] text-white px-2 py-0.5 rounded mx-0.5">
              {active.pipDigit}
            </span>
            <span className="text-slate-400 text-xl sm:text-2xl">{active.after}</span>
          </p>
          <p className="text-xs font-bold text-[#0077B6]">{active.rule}</p>
          <p className="text-xs font-mono text-slate-600 bg-[#F8FAFC] inline-block px-3 py-1.5 rounded-lg border border-slate-200">
            Example Move: {active.example}
          </p>
        </div>
      </div>
    );
  }

  if (visualType === 'lot-sizes') {
    const tiers = [
      { name: 'Micro Lot', lot: '0.01', units: '1,000 Units', perPip: 0.1, analogy: '1 Water Bottle' },
      { name: 'Mini Lot', lot: '0.10', units: '10,000 Units', perPip: 1.0, analogy: '10-Bottle Carton' },
      { name: 'Standard Lot', lot: '1.00', units: '100,000 Units', perPip: 10.0, analogy: 'Full Wholesale Pallet' },
    ];
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs font-semibold text-[#0077B6]">
            Picture & Interactive Diagram: Micro vs. Mini vs. Standard Lots
          </p>
          <div className="inline-flex p-1 bg-white border border-slate-200 rounded-lg self-start">
            {([10, 30, 50] as const).map((pips) => (
              <button
                key={pips}
                type="button"
                onClick={() => setLotPipMove(pips)}
                className={`px-3 py-1 text-xs font-mono font-semibold rounded-md cursor-pointer transition-colors ${
                  lotPipMove === pips ? 'bg-[#0077B6] text-white' : 'text-slate-600'
                }`}
              >
                {pips} Pips
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={lotsLeverageBlocksImg}
            alt="Isometric comparison of 0.01 Micro Lot, 0.10 Mini Lot, and 1.00 Standard Lot blocks beside leverage balance"
            referrerPolicy="no-referrer"
            className="w-full h-48 sm:h-56 object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {tiers.map((t) => {
            const profitOrLoss = (t.perPip * lotPipMove).toFixed(2);
            return (
              <div
                key={t.lot}
                className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-2"
              >
                <div>
                  <p className="text-[11px] font-semibold text-[#0077B6]">{t.analogy}</p>
                  <p className="text-base font-extrabold text-[#0A0A0A] mt-0.5">
                    {t.lot} {t.name}
                  </p>
                  <p className="text-[11px] text-slate-500">{t.units} · ${t.perPip.toFixed(2)}/pip</p>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-[10px] text-slate-500">{lotPipMove}-Pip Move Value:</p>
                  <p className="text-lg font-mono font-extrabold text-[#0A0A0A]">
                    ±${profitOrLoss} USD
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (visualType === 'leverage-margin') {
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <p className="text-xs font-semibold text-[#0077B6]">
          Picture & Visual Guide: Leverage vs. Safe 1% Risk Discipline
        </p>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={lotsLeverageBlocksImg}
            alt="Balance scale illustrating margin leverage controlled by disciplined lot sizing"
            referrerPolicy="no-referrer"
            className="w-full h-48 sm:h-56 object-cover"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0A0A0A]">
              <Scale className="w-4 h-4 text-[#0077B6]" />
              <span>1:100 Leverage Buying Power</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              With 1:100 leverage, a <strong className="text-[#0A0A0A]">$1,000</strong> deposit provides margin for up to{' '}
              <strong className="text-[#0077B6]">$100,000</strong> total trade value—just like a 10% real estate down payment.
            </p>
          </div>
          <div className="bg-[#0A0A0A] text-white rounded-xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#00A8E8]">
              <ShieldCheck className="w-4 h-4" />
              <span>Why 1% Risk Still Keeps You Safe</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              High leverage is harmless when you pair a calculated Lot Size with a strict Stop Loss—capping your actual loss at{' '}
              <strong className="text-white">$10 (1%)</strong> on a $1,000 account.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'candlestick') {
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <p className="text-xs font-semibold text-[#0077B6]">
          Picture & Interactive Diagram: Candlestick Anatomy & Rejection Wicks
        </p>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={candlestickAnatomyImg}
            alt="Annotated Bullish and Bearish candlesticks showing Upper Wick, Solid Body, Open, Close, and Lower Rejection Wick"
            referrerPolicy="no-referrer"
            className="w-full h-48 sm:h-60 object-cover"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div className="flex items-center justify-center gap-10 bg-white border border-slate-200 rounded-xl p-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: EASE_EXPO }}
              className="flex flex-col items-center"
            >
              <span className="text-[11px] font-mono text-slate-500 mb-1">High</span>
              <div className="w-0.5 h-5 bg-[#0077B6]" />
              <div className="w-8 h-16 bg-[#0077B6] rounded-xs" />
              <div className="w-0.5 h-8 bg-[#0077B6]" />
              <span className="text-[11px] font-mono text-slate-500 mt-1">Bullish Close</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_EXPO }}
              className="flex flex-col items-center"
            >
              <span className="text-[11px] font-mono text-slate-500 mb-1">High</span>
              <div className="w-0.5 h-8 bg-[#0A0A0A]" />
              <div className="w-8 h-16 bg-[#0A0A0A] rounded-xs" />
              <div className="w-0.5 h-5 bg-[#0A0A0A]" />
              <span className="text-[11px] font-mono text-slate-500 mt-1">Bearish Close</span>
            </motion.div>
          </div>
          <div className="text-xs text-slate-600 space-y-2 leading-relaxed">
            <p>
              <strong className="text-[#0A0A0A]">Solid Body:</strong> Shows net victory between Open and Close price.
            </p>
            <p>
              <strong className="text-[#0A0A0A]">Long Rejection Wick:</strong> Shows price swept liquidity and snapped back aggressively.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'support-resistance') {
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <p className="text-xs font-semibold text-[#0077B6]">
          Visual Guide: Floor (Support), Ceiling (Resistance) & Role Reversal
        </p>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={tradingviewChartImg}
            alt="Support and Resistance horizontal zones drawn cleanly on a naked candlestick chart"
            referrerPolicy="no-referrer"
            className="w-full h-44 sm:h-52 object-cover"
          />
        </div>
        <svg viewBox="0 0 560 180" className="w-full h-40 bg-white border border-slate-200 rounded-xl">
          <rect x="20" y="25" width="520" height="22" fill="#0A0A0A" fillOpacity="0.06" />
          <text x="30" y="40" fontSize="11" fill="#0A0A0A" fontWeight="700">
            Resistance Zone (Ceiling) → Flips to Support on Retest
          </text>
          <rect x="20" y="135" width="520" height="22" fill="#0077B6" fillOpacity="0.12" />
          <text x="30" y="150" fontSize="11" fill="#0077B6" fontWeight="700">
            Support Zone (Floor)
          </text>
          <motion.polyline
            fill="none"
            stroke="#0077B6"
            strokeWidth="3"
            strokeLinejoin="round"
            points="40,136 110,48 180,136 250,48 310,136 390,15 440,36 520,10"
            initial={{ pathLength: 0, opacity: 0.4 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: EASE_EXPO }}
          />
          <motion.circle
            cx="390"
            cy="15"
            r="4"
            fill="#0077B6"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.3 }}
          />
          <text x="398" y="20" fontSize="10" fill="#0077B6" fontWeight="700">
            BOS
          </text>
        </svg>
      </div>
    );
  }

  if (visualType === 'market-structure') {
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <p className="text-xs font-semibold text-[#0077B6]">
          Picture & Animated Diagram: Staircase Uptrend (HH/HL), BOS & CHoCH Reversal
        </p>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={marketStructureImg}
            alt="Educational price action chart showing Higher Highs, Higher Lows, Break of Structure BOS, and bearish CHoCH reversal"
            referrerPolicy="no-referrer"
            className="w-full h-48 sm:h-60 object-cover"
          />
        </div>
        <svg viewBox="0 0 560 175" className="w-full h-40 bg-white border border-slate-200 rounded-xl">
          <line x1="150" y1="68" x2="320" y2="68" stroke="#0077B6" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x="235" y="61" fontSize="10" fill="#0077B6" fontWeight="700">BOS ↑</text>
          <line x1="255" y1="102" x2="435" y2="102" stroke="#DC2626" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x="395" y="96" fontSize="10" fill="#DC2626" fontWeight="700">CHoCH ↓</text>
          <motion.polyline
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="3"
            strokeLinejoin="round"
            points="35,145 100,98 145,120 205,68 255,102 325,35 395,132 450,95 520,152"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE_EXPO }}
          />
          <text x="92" y="90" fontSize="10" fill="#0077B6" fontWeight="700">HH1</text>
          <text x="136" y="136" fontSize="10" fill="#0A0A0A" fontWeight="700">HL1</text>
          <text x="196" y="59" fontSize="10" fill="#0077B6" fontWeight="700">HH2</text>
          <text x="246" y="118" fontSize="10" fill="#0A0A0A" fontWeight="700">HL2</text>
          <text x="316" y="27" fontSize="10" fill="#0077B6" fontWeight="700">HH3</text>
          <text x="385" y="148" fontSize="10" fill="#DC2626" fontWeight="700">LL1</text>
        </svg>
      </div>
    );
  }

  if (visualType === 'risk-survival') {
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <p className="text-xs font-semibold text-[#0077B6]">
          Picture & Visual Math: Why 1% Risk Survives Losing Streaks
        </p>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={tradingRoutineImg}
            alt="Disciplined trader desk showing 1% risk shield and structured trading checklist"
            referrerPolicy="no-referrer"
            className="w-full h-44 sm:h-52 object-cover"
          />
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
          <p className="text-xs font-bold text-[#0A0A0A]">
            What Happens After 5 Losing Trades in a Row ($10,000 Account):
          </p>
          <div className="space-y-2.5">
            <div>
              <div className="flex justify-between text-[11px] font-semibold mb-1">
                <span className="text-[#0077B6]">1% Risk Rule ($100/trade)</span>
                <span className="font-mono text-[#0077B6]">$9,510 Left (95.1% Safe ✓)</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 0.95 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EASE_EXPO }}
                  className="origin-left h-full w-full bg-[#0077B6] rounded-full"
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] font-semibold mb-1">
                <span className="text-red-600">Gambling 20% Per Trade</span>
                <span className="font-mono text-red-600">$3,277 Left (-67% Wrecked ✗)</span>
              </div>
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 0.33 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.1, ease: EASE_EXPO }}
                  className="origin-left h-full w-full bg-red-600 rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'pre-session-routine') {
    const routineSteps = [
      { step: '01', title: 'Red-Folder News Check', desc: 'Avoid unexpected CPI / NFP / FOMC spikes.' },
      { step: '02', title: 'Top-Down D1 → H4 → M15', desc: 'Mark major Supply, Demand, and BOS bias.' },
      { step: '03', title: 'Calculate 1% Lot Size', desc: 'Size SL pips inside NASGOD Calculator.' },
      { step: '04', title: 'Set Price Alerts & Wait', desc: 'Zero FOMO. No setup = No trade.' },
    ];
    return (
      <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
        <p className="text-xs font-semibold text-[#0077B6]">
          Picture & Workflow Diagram: The 4-Step NASGOD Pre-Session Routine
        </p>
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <img
            src={tradingRoutineImg}
            alt="Trader desk pre-session routine tablet with 4 steps, news calendar, 1% shield, and price alert bell"
            referrerPolicy="no-referrer"
            className="w-full h-48 sm:h-56 object-cover"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {routineSteps.map((r) => (
            <div key={r.step} className="bg-white border border-slate-200 rounded-xl p-3.5">
              <span className="font-mono text-xs font-extrabold text-[#0077B6]">STEP {r.step}</span>
              <p className="text-xs font-bold text-[#0A0A0A] mt-1">{r.title}</p>
              <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('calculator')}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Practice Step 3 in Lot Size Calculator</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-4">
      <p className="text-xs font-semibold text-[#0077B6]">
        Visual Diagram: Asymmetric 1:3 Risk-to-Reward Payoff (40% Win Rate = Profit!)
      </p>
      <div className="space-y-3 bg-white border border-slate-200 rounded-xl p-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-600 w-24 shrink-0">Risk (SL):</span>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
            className="origin-left h-6 w-24 bg-red-600 rounded flex items-center justify-center text-[11px] font-mono text-white font-bold"
          >
            -1%
          </motion.div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-600 w-24 shrink-0">Reward (TP):</span>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_EXPO }}
            className="origin-left h-6 w-72 max-w-full bg-[#0077B6] rounded flex items-center justify-center text-[11px] font-mono text-white font-bold"
          >
            +3% — 1:3 R:R
          </motion.div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 text-center text-xs">
        <div className="bg-white border border-slate-200 rounded-xl p-3">
          <p className="text-[11px] text-slate-500">6 Losses × -$100</p>
          <p className="font-mono font-extrabold text-red-600 mt-0.5">-$600</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3">
          <p className="text-[11px] text-slate-500">4 Wins × +$300</p>
          <p className="font-mono font-extrabold text-[#0077B6] mt-0.5">+$1,200</p>
        </div>
        <div className="bg-[#0A0A0A] text-white rounded-xl p-3">
          <p className="text-[11px] text-slate-400">Net 10-Trade Profit</p>
          <p className="font-mono font-extrabold text-[#00A8E8] mt-0.5">+$600 (+6%)</p>
        </div>
      </div>
    </div>
  );
}

export function BeginnerCourse({ initialLessonId, onNavigate }: BeginnerCourseProps) {
  const { profile, bookings, completeLesson, recordQuizScore, firebaseUser, setAuthModalOpen } = useAuth();

  const allModules = [...COURSE_MODULES, ADVANCE_MODULE];
  const beginnerLessonIds = new Set(
    COURSE_MODULES.flatMap((m) => m.lessons.map((l) => l.id))
  );
  const allLessons = allModules.flatMap((m) => m.lessons);

  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLessonId || allLessons[0].id
  );
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    'module-1': true,
    'module-2': true,
    'module-3': true,
    'module-4': true,
    'module-5': true,
    [ADVANCE_MODULE.id]: true,
  });
  const [viewMode, setViewMode] = useState<'lesson' | 'quiz'>('lesson');
  const [quizModuleId, setQuizModuleId] = useState<string>('module-1');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    if (initialLessonId) {
      setSelectedLessonId(initialLessonId);
      setViewMode('lesson');
    }
  }, [initialLessonId]);

  const currentLessonIndex = allLessons.findIndex((l) => l.id === selectedLessonId);
  const activeLesson = allLessons[currentLessonIndex] || allLessons[0];
  const activeModule =
    allModules.find((m) => m.moduleNumber === activeLesson.moduleNumber) ||
    COURSE_MODULES[0];

  const quizModule =
    allModules.find((m) => m.id === quizModuleId) || COURSE_MODULES[0];

  const hasAdvanceAccess = bookings.length > 0;
  const completedBeginnerCount = profile.completedLessons.filter((id) =>
    beginnerLessonIds.has(id)
  ).length;
  const completionPct = Math.min(
    100,
    Math.round((completedBeginnerCount / TOTAL_LESSONS_COUNT) * 100)
  );
  const allQuizzesPassed = isAllBeginnerQuizzesPassed(profile.quizScores);
  const firstPendingQuizModule =
    COURSE_MODULES.find(
      (m) => (profile.quizScores[m.id] ?? 0) < QUIZ_PASS_THRESHOLD
    ) || null;
  const isBeginnerCompleted =
    completedBeginnerCount >= TOTAL_LESSONS_COUNT && allQuizzesPassed;

  const isLessonDone = profile.completedLessons.includes(activeLesson.id);
  const currentViewedModule = viewMode === 'lesson' ? activeModule : quizModule;

  const isModuleLockedForGuest = !firebaseUser && Number(currentViewedModule?.moduleNumber ?? 1) > 1;
  if (isModuleLockedForGuest) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-[#0A0A0A] text-white rounded-3xl p-8 sm:p-10 border border-slate-800 text-center space-y-5 shadow-xl">
          <span className="inline-block px-3 py-1 rounded-full bg-[#0077B6]/20 border border-[#0077B6]/40 text-[#00A8E8] text-xs font-bold uppercase tracking-wider">
            Free Account Required for Module 2+
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Sign Up Free to Continue Beyond Module 1
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Module 1 is open to everyone. Create a free student account or sign in to unlock Module 2 and all remaining lessons, quizzes, and progress tracking.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="w-full sm:w-auto px-6 py-3 bg-[#0077B6] hover:bg-[#006298] text-white text-sm font-bold rounded-xl transition-colors cursor-pointer"
            >
              Sign Up / Sign In Free
            </button>
          </div>
        </div>
      </section>
    );
  }

  const isSelectedLocked = Boolean(currentViewedModule.isAdvance) && !hasAdvanceAccess;
  const blockingQuizModule = getBlockingQuizModule(
    currentViewedModule.moduleNumber,
    profile.quizScores
  );

  const handleMarkLessonComplete = async () => {
    const wasLastBeginnerLesson =
      !isLessonDone &&
      beginnerLessonIds.has(activeLesson.id) &&
      completedBeginnerCount + 1 >= TOTAL_LESSONS_COUNT;
    await completeLesson(activeLesson.id, activeLesson.xpReward);
    if (wasLastBeginnerLesson) {
      setTimeout(() => {
        document
          .getElementById('play-certificate')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  const handleOpenQuiz = (modId: string) => {
    setQuizModuleId(modId);
    setViewMode('quiz');
    setAnswers({});
    setQuizSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitQuiz = async () => {
    const totalQ = quizModule.quiz.length;
    const correctCount = quizModule.quiz.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const pct = Math.round((correctCount / totalQ) * 100);
    setQuizSubmitted(true);
    await recordQuizScore(quizModule.id, pct, 100);
  };

  const quizCorrectCount = quizModule.quiz.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const quizPct = Math.round((quizCorrectCount / quizModule.quiz.length) * 100);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Top Course Banner */}
      <ScrollReveal className="mb-8 pb-6 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#0077B6] mb-1">
            Structured Pure Price Action Curriculum · Free Academy
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-tight">
            NASGOD Beginner Forex Course
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Zero Wall Street jargon. Every lesson pairs plain-English principles with visual diagrams, real-world pictures, and compulsory mastery quizzes.
          </p>
        </div>

        <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 min-w-[235px]">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-[#0A0A0A]">Beginner Course</span>
            <span className="font-mono font-bold text-[#0077B6] tabular-nums">
              {completionPct}% ({completedBeginnerCount}/{TOTAL_LESSONS_COUNT})
            </span>
          </div>
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <ScaleProgressBar pct={completionPct} />
          </div>
          {isBeginnerCompleted && (
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById('play-certificate')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0077B6] hover:underline cursor-pointer"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Play Certificate Ready · View Below</span>
            </button>
          )}
        </div>
      </ScrollReveal>

      {/* Compulsory Quiz Notice Strip */}
      <div className="mb-6 bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-[#0A0A0A] font-medium">
          <ShieldCheck className="w-4 h-4 text-[#0077B6] shrink-0" />
          <span>
            <strong className="font-bold">Compulsory Quiz Progression:</strong> Pass each Module Quiz with{' '}
            <strong className="font-mono text-[#0077B6]">{QUIZ_PASS_THRESHOLD}%+</strong> to unlock the next module—no skipping ahead.
          </span>
        </div>
        {firstPendingQuizModule && (
          <button
            type="button"
            onClick={() => handleOpenQuiz(firstPendingQuizModule.id)}
            className="text-xs font-bold text-[#0077B6] hover:underline cursor-pointer self-start sm:self-auto shrink-0"
          >
            Next Quiz: Module {firstPendingQuizModule.moduleNumber} →
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Collapsible Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            {allModules.map((mod) => {
              const isOpen = expandedModules[mod.id] ?? true;
              const quizScore = profile.quizScores[mod.id];
              const isPassedQuiz =
                typeof quizScore === 'number' && quizScore >= QUIZ_PASS_THRESHOLD;
              const modBlockingQuiz = getBlockingQuizModule(
                mod.moduleNumber,
                profile.quizScores
              );
              const isAdvanceLocked = Boolean(mod.isAdvance) && !hasAdvanceAccess;
              const isQuizLockedMod = Boolean(modBlockingQuiz);
              const isLockedMod = isAdvanceLocked || isQuizLockedMod;
              return (
                <div key={mod.id} className="border-b border-slate-200 last:border-b-0">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedModules((prev) => ({
                        ...prev,
                        [mod.id]: !isOpen,
                      }))
                    }
                    className={`w-full px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      mod.isAdvance ? 'bg-[#0A0A0A]/5 hover:bg-[#0A0A0A]/10' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[11px] font-bold text-[#0077B6]">
                          Module {mod.moduleNumber}
                          {mod.isAdvance ? ' · Advance Paid' : ''}
                        </p>
                        {mod.isAdvance && (
                          <span className="text-[10px] font-mono font-bold text-[#0A0A0A]">
                            {isAdvanceLocked ? '' : '· Unlocked'}
                          </span>
                        )}
                        {!isAdvanceLocked && isQuizLockedMod && modBlockingQuiz && (
                          <span className="text-[10px] font-mono font-semibold text-slate-500">
                            · Pass Mod {modBlockingQuiz.moduleNumber} Quiz
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-bold text-[#0A0A0A] mt-0.5 truncate">
                        {mod.title}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {isLockedMod && <Lock className="w-3.5 h-3.5 text-slate-500" />}
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-3 pb-3 space-y-1">
                      {mod.lessons.map((lesson) => {
                        const done = profile.completedLessons.includes(lesson.id);
                        const active =
                          viewMode === 'lesson' && activeLesson.id === lesson.id;
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => {
                              setSelectedLessonId(lesson.id);
                              setViewMode('lesson');
                            }}
                            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0A0A0A] text-white font-semibold'
                                : isLockedMod
                                  ? 'text-slate-400 hover:bg-[#F8FAFC]'
                                  : 'text-slate-700 hover:bg-[#F8FAFC]'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {isLockedMod ? (
                                <Lock
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    active ? 'text-[#00A8E8]' : 'text-slate-400'
                                  }`}
                                />
                              ) : (
                                <CheckCircle2
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    done
                                      ? active
                                        ? 'text-[#00A8E8]'
                                        : 'text-[#0077B6]'
                                      : active
                                        ? 'text-slate-400'
                                        : 'text-slate-300'
                                  }`}
                                />
                              )}
                              <span className="truncate">{lesson.title}</span>
                            </div>
                            <span className="font-mono text-[10px] opacity-75 shrink-0">
                              {isAdvanceLocked
                                ? 'Included'
                                : isQuizLockedMod
                                  ? 'Locked'
                                  : `${lesson.estimatedMinutes}m`}
                            </span>
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => handleOpenQuiz(mod.id)}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-xs font-semibold transition-colors cursor-pointer mt-1 ${
                          viewMode === 'quiz' && quizModuleId === mod.id
                            ? 'bg-[#0077B6] text-white'
                            : isLockedMod
                              ? 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                              : 'bg-[#F8FAFC] text-[#0077B6] hover:bg-[#0077B6]/10'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {isLockedMod ? (
                            <Lock className="w-3.5 h-3.5" />
                          ) : isPassedQuiz ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <HelpCircle className="w-3.5 h-3.5" />
                          )}
                          <span>Module {mod.moduleNumber} Quiz</span>
                        </span>
                        <span className="font-mono text-[11px] tabular-nums">
                          {isAdvanceLocked
                            ? 'Paid'
                            : isQuizLockedMod
                              ? 'Locked'
                              : typeof quizScore === 'number'
                                ? isPassedQuiz
                                  ? `${quizScore}% Passed`
                                  : `${quizScore}% (<75%)`
                                : `Required · ${mod.quiz.length} Qs`}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </aside>

        {/* Right Lesson, Paywall, or Quiz Workspace */}
        <div className="lg:col-span-8 space-y-8">
          <AnimatePresence mode="wait">
          {isSelectedLocked ? (
            <motion.div
              key={`locked-${activeLesson.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_EXPO }}
              className="bg-[#0A0A0A] text-white border border-[#0A0A0A] rounded-2xl p-6 sm:p-10 space-y-6"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#00A8E8]">
                <Lock className="w-4 h-4" />
                <span>Advance Market Analysis & Lessons · Module 6</span>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Unlock Advance Market Analysis & Institutional Lessons
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  The Beginner Course (Modules 1–5) is 100% free and awards your Play Certificate upon completion. To unlock Module 6 institutional lessons, advanced multi-timeframe analysis, and live 1-on-1 coaching with NASGOD, complete your one-time <strong className="text-white"> USD</strong> enrollment.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                {ADVANCE_MODULE.lessons.map((advLesson) => (
                  <div
                    key={advLesson.id}
                    className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-1.5"
                  >
                    <p className="font-mono text-[11px] font-bold text-[#00A8E8]">
                      Lesson 6.{advLesson.lessonNumber}
                    </p>
                    <p className="font-bold text-white leading-snug">{advLesson.title}</p>
                    <p className="text-slate-400 leading-relaxed">{advLesson.summary}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate?.('mentorship')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0077B6] hover:bg-[#00A8E8] text-white text-sm font-bold rounded-lg transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Unlock Advance Market Analysis & Lessons</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLessonId(COURSE_MODULES[0].lessons[0].id);
                    setViewMode('lesson');
                  }}
                  className="px-4 py-3.5 border border-white/20 hover:bg-white/10 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Back to Free Beginner Lessons
                </button>
              </div>
            </motion.div>
          ) : blockingQuizModule ? (
            <motion.div
              key={`quiz-gate-${currentViewedModule.id}-${blockingQuizModule.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_EXPO }}
              className="bg-white border-2 border-[#0A0A0A] rounded-2xl p-6 sm:p-10 space-y-6"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#0077B6]">
                <Lock className="w-4 h-4" />
                <span>Compulsory Quiz Required · Module {currentViewedModule.moduleNumber} Locked</span>
              </div>

              <div className="space-y-2.5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] tracking-tight">
                  Pass Module {blockingQuizModule.moduleNumber} Quiz First to Unlock Module {currentViewedModule.moduleNumber}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  To make sure every foundational rule (like pips, risk, and Stop Loss / Take Profit) is mastered before moving forward, quizzes are compulsory. Score at least{' '}
                  <strong className="text-[#0A0A0A]">{QUIZ_PASS_THRESHOLD}%</strong> on the{' '}
                  <strong className="text-[#0077B6]">
                    Module {blockingQuizModule.moduleNumber}: {blockingQuizModule.title}
                  </strong>{' '}
                  Quiz to unlock the next module.
                </p>
              </div>

              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div>
                  <p className="text-slate-500">Blocking Requirement</p>
                  <p className="font-bold text-[#0A0A0A] mt-0.5">
                    Module {blockingQuizModule.moduleNumber} Quiz ({blockingQuizModule.quiz.length} Questions)
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-slate-500">Your Best Score</p>
                  <p className="font-mono font-bold text-[#0077B6] mt-0.5">
                    {typeof profile.quizScores[blockingQuizModule.id] === 'number'
                      ? `${profile.quizScores[blockingQuizModule.id]}% (Need ${QUIZ_PASS_THRESHOLD}%+)`
                      : `Not taken yet (Need ${QUIZ_PASS_THRESHOLD}%+)`}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleOpenQuiz(blockingQuizModule.id)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0077B6] hover:bg-[#006298] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Take Module {blockingQuizModule.moduleNumber} Quiz Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLessonId(blockingQuizModule.lessons[0].id);
                    setViewMode('lesson');
                  }}
                  className="px-4 py-3 border border-slate-300 hover:border-[#0077B6] text-[#0A0A0A] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Review Module {blockingQuizModule.moduleNumber} Lessons
                </button>
              </div>
            </motion.div>
          ) : viewMode === 'lesson' ? (
            <motion.article
              key={`lesson-${activeLesson.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_EXPO }}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
                    <span className="font-semibold text-[#0077B6]">
                      Module {activeLesson.moduleNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Lesson {activeLesson.lessonNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeLesson.estimatedMinutes} min read</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">+{activeLesson.xpReward} XP</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] leading-tight">
                    {activeLesson.title}
                  </h2>
                </div>
                {isLessonDone && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0077B6]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Completed</span>
                  </span>
                )}
              </div>

              <p className="text-base font-medium text-slate-700 leading-relaxed">
                {activeLesson.summary}
              </p>

              {/* Real-World Analogy Box */}
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0077B6]">
                  <Lightbulb className="w-4 h-4" />
                  <span>Real-World Example</span>
                </div>
                <p className="text-sm text-[#0A0A0A] leading-relaxed">
                  {activeLesson.realWorldAnalogy}
                </p>
              </div>

              {/* Interactive SVG Diagram & Platform Setup Widgets */}
              <LessonDiagram visualType={activeLesson.visualType} onNavigate={onNavigate} />

              {/* Core Prose */}
              <div className="space-y-4">
                {activeLesson.content.map((para, idx) => (
                  <p key={idx} className="text-[15px] text-slate-700 leading-[1.75]">
                    {para}
                  </p>
                ))}
              </div>

              {/* Key Takeaways */}
              <div className="bg-[#0A0A0A] text-white rounded-xl p-5 space-y-2.5">
                <p className="text-xs font-bold text-[#00A8E8]">Key Takeaways</p>
                <ul className="space-y-2">
                  {activeLesson.keyTakeaways.map((tip, i) => (
                    <li key={i} className="text-sm text-slate-200 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Footer */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentLessonIndex <= 0}
                    onClick={() =>
                      setSelectedLessonId(allLessons[currentLessonIndex - 1].id)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 rounded-lg text-xs font-semibold text-[#0A0A0A] hover:bg-[#F8FAFC] disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  {(() => {
                    const nextLesson =
                      currentLessonIndex < allLessons.length - 1
                        ? allLessons[currentLessonIndex + 1]
                        : null;
                    const nextBlockedByQuiz = nextLesson
                      ? getBlockingQuizModule(nextLesson.moduleNumber, profile.quizScores)
                      : null;

                    if (!nextLesson) {
                      return (
                        <button
                          type="button"
                          onClick={() => handleOpenQuiz(activeModule.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#0077B6] rounded-lg text-xs font-semibold text-[#0077B6] hover:bg-[#0077B6]/5 cursor-pointer"
                        >
                          <span>Take Module Quiz</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      );
                    }

                    if (nextBlockedByQuiz) {
                      return (
                        <button
                          type="button"
                          onClick={() => handleOpenQuiz(nextBlockedByQuiz.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0A0A0A] hover:bg-[#0077B6] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Lock className="w-3.5 h-3.5 text-[#00A8E8]" />
                          <span>
                            Pass Module {nextBlockedByQuiz.moduleNumber} Quiz to Unlock Module {nextLesson.moduleNumber}
                          </span>
                        </button>
                      );
                    }

                    return (
                      <button
                        type="button"
                        onClick={() => setSelectedLessonId(nextLesson.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 rounded-lg text-xs font-semibold text-[#0A0A0A] hover:bg-[#F8FAFC] cursor-pointer"
                      >
                        <span>
                          {nextLesson.moduleNumber > activeLesson.moduleNumber
                            ? `Next: Module ${nextLesson.moduleNumber}`
                            : 'Next Lesson'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    );
                  })()}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleOpenQuiz(activeModule.id)}
                    className="px-4 py-2.5 border border-slate-300 hover:border-[#0077B6] text-xs font-semibold text-[#0A0A0A] rounded-lg transition-colors cursor-pointer"
                  >
                    Module {activeModule.moduleNumber} Quiz
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleMarkLessonComplete()}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      isLessonDone
                        ? 'bg-[#0077B6]/10 text-[#0077B6] border border-[#0077B6]/30'
                        : 'bg-[#0077B6] hover:bg-[#006298] text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {isLessonDone
                        ? 'Lesson Completed'
                        : `Mark Lesson Complete (+${activeLesson.xpReward} XP)`}
                    </span>
                  </button>
                </div>
              </div>
            </motion.article>
          ) : (
            /* Interactive Module Quiz View */
            <motion.div
              key={`quiz-${quizModule.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_EXPO }}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                <div>
                  <p className="text-xs font-semibold text-[#0077B6] mb-1">
                    Compulsory Knowledge Check · Module {quizModule.moduleNumber} ({QUIZ_PASS_THRESHOLD}%+ Required to Advance)
                  </p>
                  <h2 className="text-2xl font-extrabold text-[#0A0A0A]">
                    {quizModule.title} Quiz
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setViewMode('lesson')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0A0A0A] cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Back to Lesson</span>
                </button>
              </div>

              {quizSubmitted && (() => {
                const passedAttempt = quizPct >= QUIZ_PASS_THRESHOLD;
                const bestScore = Math.max(profile.quizScores[quizModule.id] ?? 0, quizPct);
                const isModulePassed = bestScore >= QUIZ_PASS_THRESHOLD;
                const nextModAfterQuiz = allModules.find(
                  (m) => m.moduleNumber === quizModule.moduleNumber + 1
                );

                return (
                  <div
                    className={`rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      passedAttempt
                        ? 'bg-[#0A0A0A] text-white'
                        : 'bg-red-50 border border-red-200 text-[#0A0A0A]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Award
                        className={`w-8 h-8 shrink-0 ${
                          passedAttempt ? 'text-[#00A8E8]' : 'text-red-600'
                        }`}
                      />
                      <div>
                        <p
                          className={`text-xs font-semibold ${
                            passedAttempt ? 'text-[#00A8E8]' : 'text-red-700'
                          }`}
                        >
                          {passedAttempt
                            ? nextModAfterQuiz
                              ? `Module ${quizModule.moduleNumber} Passed — Module ${nextModAfterQuiz.moduleNumber} Unlocked!`
                              : `Module ${quizModule.moduleNumber} Quiz Passed!`
                            : `Score Below ${QUIZ_PASS_THRESHOLD}% — Retake Quiz to Unlock Next Module`}
                        </p>
                        <p className="text-xl font-extrabold font-mono tabular-nums mt-0.5">
                          {quizPct}% ({quizCorrectCount} / {quizModule.quiz.length} Correct)
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-center">
                      {isModulePassed && nextModAfterQuiz && (!nextModAfterQuiz.isAdvance || hasAdvanceAccess) && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedLessonId(nextModAfterQuiz.lessons[0].id);
                            setViewMode('lesson');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0077B6] hover:bg-[#00A8E8] text-white text-xs font-semibold rounded-lg cursor-pointer"
                        >
                          <span>Continue to Module {nextModAfterQuiz.moduleNumber}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setAnswers({});
                          setQuizSubmitted(false);
                        }}
                        className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                          passedAttempt
                            ? 'border border-white/25 text-white hover:bg-white/10'
                            : 'bg-[#0A0A0A] hover:bg-[#0077B6] text-white'
                        }`}
                      >
                        Retake Quiz
                      </button>
                    </div>
                  </div>
                );
              })()}

              <div className="space-y-6">
                {quizModule.quiz.map((q, qIdx) => {
                  const chosen = answers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="p-5 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3"
                    >
                      <p className="text-sm font-bold text-[#0A0A0A]">
                        {qIdx + 1}. {q.question}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          const isCorrectOption = q.correctIndex === optIdx;
                          let styleClass =
                            'bg-white border-slate-200 text-[#0A0A0A] hover:border-[#0077B6]';

                          if (quizSubmitted) {
                            if (isCorrectOption) {
                              styleClass =
                                'bg-[#0077B6]/10 border-[#0077B6] text-[#0077B6] font-semibold';
                            } else if (isSelected && !isCorrectOption) {
                              styleClass =
                                'bg-red-50 border-red-300 text-red-700';
                            }
                          } else if (isSelected) {
                            styleClass =
                              'bg-[#0A0A0A] border-[#0A0A0A] text-white font-semibold';
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() =>
                                setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className={`w-full text-left px-4 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer disabled:cursor-default ${styleClass}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && (
                        <p className="text-xs text-slate-600 pt-1">
                          <strong className="text-[#0A0A0A]">Explanation:</strong>{' '}
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {!quizSubmitted && (
                <button
                  type="button"
                  disabled={Object.keys(answers).length < quizModule.quiz.length}
                  onClick={() => void handleSubmitQuiz()}
                  className="w-full py-3 bg-[#0077B6] hover:bg-[#006298] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  Submit Module {quizModule.moduleNumber} Quiz (+100 XP)
                </button>
              )}
            </motion.div>
          )}
          </AnimatePresence>

          {/* Auto-Generated Play Certificate on completing Beginner Course & Passing All Compulsory Quizzes */}
          {isBeginnerCompleted ? (
            <ScrollReveal>
              <div id="play-certificate" className="space-y-4 pt-2">
                <div className="bg-[#0077B6]/10 border border-[#0077B6]/30 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Award className="w-5 h-5 text-[#0077B6] shrink-0" />
                    <p className="text-sm font-bold text-[#0A0A0A]">
                      Beginner Course Complete — Your Play Certificate has been automatically generated!
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#0077B6]">
                    {TOTAL_LESSONS_COUNT}/{TOTAL_LESSONS_COUNT} Lessons · All Quizzes Passed
                  </span>
                </div>

                <CourseCertificate
                  profile={profile}
                  hasAdvanceAccess={hasAdvanceAccess}
                  onNavigate={onNavigate}
                />
              </div>
            </ScrollReveal>
          ) : (
            completedBeginnerCount >= TOTAL_LESSONS_COUNT &&
            firstPendingQuizModule && (
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Lock className="w-5 h-5 text-[#0077B6] shrink-0" />
                  <p className="text-xs sm:text-sm font-semibold text-[#0A0A0A]">
                    All lessons read! Pass Module {firstPendingQuizModule.moduleNumber} Quiz ({QUIZ_PASS_THRESHOLD}%+) to unlock your Play Certificate.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenQuiz(firstPendingQuizModule.id)}
                  className="px-4 py-2 bg-[#0077B6] hover:bg-[#006298] text-white text-xs font-semibold rounded-lg transition-colors shrink-0 cursor-pointer"
                >
                  Take Module {firstPendingQuizModule.moduleNumber} Quiz
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}