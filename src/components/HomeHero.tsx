import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CandlestickChart,
  Download,
  GraduationCap,
  LineChart,
  ShieldCheck,
  Star,
} from 'lucide-react';
import heroTradingWorkspaceImg from '../assets/images/hero_trading_workspace_1796387034946.jpg';
import mt5XmConnectImg from '../assets/images/mt5_xm_connect_guide_1796385809931.jpg';
import tradingviewChartImg from '../assets/images/tradingview_clean_chart_1796385810407.jpg';
import { NavTab } from '../types/academy';
import { COURSE_MODULES, NASGOD_LOGO_URL, TOTAL_LESSONS_COUNT } from '../data/curriculum';
import { useAuth } from '../context/AuthContext';
import { AdSenseSlot } from './AdSenseSlot';
import {
  EASE_EXPO,
  ParallaxFloat,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

interface HomeHeroProps {
  onNavigate: (tab: NavTab) => void;
  onOpenPlatformGuide?: (focus: 'mt5-xm' | 'tradingview') => void;
}

export function HomeHero({ onNavigate, onOpenPlatformGuide }: HomeHeroProps) {
  const { profile } = useAuth();
  const completionPct = Math.round(
    (profile.completedLessons.length / TOTAL_LESSONS_COUNT) * 100
  );

  const workflowRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: workflowProgress } = useScroll({
    target: workflowRef,
    offset: ['start 85%', 'end 55%'],
  });
  const smoothLineScale = useSpring(workflowProgress, {
    stiffness: 180,
    damping: 28,
  });
  const parallaxBgShift = useTransform(workflowProgress, [0, 1], [16, -16]);

  const workflowSteps = [
    {
      step: '01',
      title: 'Read Clean Structure',
      detail:
        'Identify Higher Highs, Higher Lows, and genuine Breaks of Structure (BOS) without indicator lag.',
      tab: 'beginner-course' as NavTab,
    },
    {
      step: '02',
      title: 'Map Key Zones & Liquidity',
      detail:
        'Pinpoint institutional Supply, Demand, Order Blocks, and stop-hunt liquidity sweeps.',
      tab: 'ai-analyser' as NavTab,
    },
    {
      step: '03',
      title: 'Enforce 1% Position Sizing',
      detail:
        'Size Standard, Mini, and Micro lots to protect E8 Markets drawdown buffers on every idea.',
      tab: 'calculator' as NavTab,
    },
    {
      step: '04',
      title: 'Graduate & Unlock Advance',
      detail:
        'Earn your auto-generated Play Certificate and advance into live 1-on-1 mentorship.',
      tab: 'mentorship' as NavTab,
    },
  ];

  const proofMetrics = [
    {
      value: `${COURSE_MODULES.length} Modules · ${TOTAL_LESSONS_COUNT} Lessons`,
      label: 'Structured Visual Curriculum',
    },
    {
      value: '75%+ Quiz Gate',
      label: 'Compulsory Mastery Progression',
    },
    {
      value: '4.9 / 5.0 Rating',
      label: 'Verified Student Outcomes',
    },
    {
      value: '1.0% Max Risk',
      label: 'Prop-Safe Execution Standard',
    },
  ];

  return (
    <div className="bg-white">
      {/* Executive Split Hero Section */}
      <section className="editorial-hairline-grid border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: EASE_EXPO }}
                className="flex items-center gap-2.5 text-xs font-medium text-slate-600"
              >
                <img
                  src={NASGOD_LOGO_URL}
                  alt="NASGOD Forex Academy"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover border border-slate-200 bg-white"
                />
                <span>NASGOD Forex Academy</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#0077B6] font-semibold">
                  Pure Price Action & Index Execution
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: EASE_EXPO }}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#0A0A0A] leading-[1.06] text-balance"
              >
                Trade Clean Price Action. Leave Lagging Clutter Behind.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.1, ease: EASE_EXPO }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
              >
                Master Forex, Gold (XAU/USD), and NASDAQ (US100) with visual step-by-step lessons, AI chart structure analysis, precision lot calculators, and private 1-on-1 coaching with{' '}
                <strong className="text-[#0A0A0A]">NASGOD</strong>.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.46, delay: 0.16, ease: EASE_EXPO }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('beginner-course')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0077B6] hover:bg-[#006298] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <span>Start Free Beginner Course</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('ai-analyser')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-slate-300 bg-white hover:border-[#0A0A0A] text-[#0A0A0A] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <CandlestickChart className="w-4 h-4 text-[#0077B6]" />
                  <span>Analyze a Chart</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-[#0077B6] transition-colors cursor-pointer tabular-nums"
                >
                  <span>Dashboard ({completionPct}%)</span>
                </button>
              </motion.div>
            </div>

            {/* Right Editorial Institutional Desk Showcase */}
            <ParallaxFloat offset={10} className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.54, delay: 0.12, ease: EASE_EXPO }}
                className="relative h-full min-h-[380px] lg:min-h-[450px] rounded-2xl overflow-hidden bg-[#0A0A0A] border border-slate-200 flex flex-col justify-end shadow-lg shadow-slate-900/10"
              >
                <img
                  src={heroTradingWorkspaceImg}
                  alt="Institutional pure price action desk analyzing EUR/USD clean candlestick structure"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/75 to-black/20"
                />

                <div className="relative z-10 p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/15 pb-3">
                    <div>
                      <p className="text-[11px] font-mono text-[#00A8E8]">
                        NASGOD LEARNING ARCHITECTURE
                      </p>
                      <h2 className="text-lg font-bold text-white mt-0.5">
                        Pure Price Action Path
                      </h2>
                    </div>
                    <span className="text-xs font-mono text-slate-300 tabular-nums">
                      Rank: <strong className="text-white">{profile.rank}</strong>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      {
                        code: '01',
                        title: 'Free Academy',
                        meta: `${COURSE_MODULES.length} Modules · ${TOTAL_LESSONS_COUNT} Lessons`,
                        tab: 'beginner-course' as NavTab,
                      },
                      {
                        code: '02',
                        title: 'AI Analyser',
                        meta: 'BOS & Liquidity Reads',
                        tab: 'ai-analyser' as NavTab,
                      },
                      {
                        code: '03',
                        title: '1-on-1 Coaching',
                        meta: '$300 · Advance Path',
                        tab: 'mentorship' as NavTab,
                      },
                    ].map((track) => (
                      <button
                        key={track.code}
                        type="button"
                        onClick={() => onNavigate(track.tab)}
                        className="text-left p-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-xs border border-white/15 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#00A8E8]">
                          <span>{track.code}</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                        <p className="text-xs font-bold text-white mt-1">{track.title}</p>
                        <p className="text-[11px] text-slate-300 mt-0.5 truncate">{track.meta}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </ParallaxFloat>
          </div>
        </div>
      </section>

      {/* 4-Column Institutional Standards Strip */}
      <section className="bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {proofMetrics.map((metric) => (
              <div key={metric.label} className="py-5 px-2 sm:px-5 first:pl-0">
                <p className="font-mono text-base sm:text-lg font-extrabold text-[#0A0A0A] tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inline Ad Slot 1: Between Institutional Standards & Ecosystem Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <AdSenseSlot
          slotId="7450953794"
          format="horizontal"
          label="fx_kelvin"
        />
      </div>

      {/* Asymmetric Bento Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-8">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#0077B6] mb-1">
              Complete Trading Ecosystem
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] tracking-tight">
              Everything Inside NASGOD Forex Academy
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Structured lessons, AI technical structure breakdowns, position sizing tools, and live mentorship under one roof.
          </p>
        </ScrollReveal>

        {/* Row 1: Asymmetric 7 + 5 Marquee Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <ScrollReveal className="lg:col-span-7">
            <div className="h-full bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#0077B6]">
                    <BookOpen className="w-4 h-4" />
                    <span>01. Structured Free Academy</span>
                  </div>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {COURSE_MODULES.length} Modules · {TOTAL_LESSONS_COUNT} Lessons
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-[#0A0A0A]">
                  Visual Beginner-to-Execution Curriculum
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  Built with custom pictures, interactive calculators, and mandatory 75%+ quizzes so every concept clicks before you risk real capital.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                  {COURSE_MODULES.map((m) => (
                    <div
                      key={m.id}
                      className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2"
                    >
                      <span className="font-semibold text-[#0A0A0A] truncate">
                        {m.moduleNumber}. {m.title}
                      </span>
                      <span className="font-mono text-[11px] text-[#0077B6] shrink-0 tabular-nums">
                        {m.lessons.length}L
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  Includes MT5, XM Broker, TradingView & First Trade Setup
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('beginner-course')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0077B6] hover:bg-[#006298] text-white text-xs font-semibold rounded-lg transition-colors shrink-0 cursor-pointer"
                >
                  <span>Open Curriculum</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.06} className="lg:col-span-5">
            <div className="h-full bg-[#0A0A0A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#00A8E8]">
                    <CandlestickChart className="w-4 h-4" />
                    <span>02. AI Chart Analyser</span>
                  </div>
                  <span className="text-xs font-mono text-slate-400">
                    XAU/USD · US100 · FX
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white">
                  Instant Pure Price Action Breakdowns
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Upload any TradingView or MT5 chart screenshot to receive structured directional bias, BOS/CHoCH structure, liquidity sweep targets, and invalidation levels.
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs">
                  {[
                    'Market Structure (BOS)',
                    'Supply & Demand Zones',
                    'Liquidity Sweep Map',
                    'Clear SL Invalidation',
                  ].map((item) => (
                    <div
                      key={item}
                      className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-slate-200 font-medium"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-400">Supports M15, H1, H4 & D1</span>
                <button
                  type="button"
                  onClick={() => onNavigate('ai-analyser')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#0A0A0A] hover:bg-[#00A8E8] hover:text-white text-xs font-semibold rounded-lg transition-colors shrink-0 cursor-pointer"
                >
                  <span>Analyze Screenshot</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Row 2: 3 Specialist Execution & Mentorship Tracks */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              id: 'mentorship' as NavTab,
              num: '03',
              title: '1-on-1 Mentorship & Advance',
              desc: 'Unlock Module 6 institutional order-block lessons plus private live coaching with NASGOD with secured Selar payment.',
              meta: '$300 USD · Instant Advance Access',
              icon: GraduationCap,
              cta: 'View Coaching Plan',
            },
            {
              id: 'propfirm' as NavTab,
              num: '04',
              title: 'E8 Markets Propfirm Hub',
              desc: 'Official partner discount code FX_KELVIN, evaluation review, and normal Lot Size & Risk Calculator.',
              meta: 'Code: FX_KELVIN · E8 Review',
              icon: ShieldCheck,
              cta: 'Open Propfirm Guide',
            },
            {
              id: 'calculator' as NavTab,
              num: '05',
              title: 'Lot Size & Pips Calculators',
              desc: 'Calculate exact Standard, Mini, and Micro lots across Forex pairs, Gold (XAU/USD), and NASDAQ (US100) before execution.',
              meta: '1% Precision Risk Sizing',
              icon: Calculator,
              cta: 'Open Calculators',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(card.id)}
                  className="w-full h-full group text-left bg-white hover:bg-[#F8FAFC] border border-slate-200 hover:border-[#0077B6] rounded-2xl p-6 transition-colors flex flex-col justify-between gap-5 cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-lg bg-[#0A0A0A] group-hover:bg-[#0077B6] text-white flex items-center justify-center transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-xs text-slate-400">{card.num}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0A0A0A]">{card.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-500">{card.meta}</span>
                    <span className="font-semibold text-[#0077B6] inline-flex items-center gap-1">
                      <span>{card.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Inline Ad Slot 2: Between Specialist Cards & Student Reviews */}
        <AdSenseSlot
          slotId="7450953794"
          format="auto"
          label="fx_kelvin"
        />

        {/* Row 3: Full-Width Verified Student Outcomes Banner */}
        <ScrollReveal>
          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className="w-full text-left bg-[#F8FAFC] hover:bg-white border border-slate-200 hover:border-[#0077B6] rounded-2xl p-6 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors cursor-pointer"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#0077B6]/10 text-[#0077B6] flex items-center justify-center shrink-0">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#0077B6]">Verified Student Reviews</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-bold text-[#0A0A0A] tabular-nums">
                    4.9 / 5.0 Average Rating
                  </span>
                </div>
                <p className="text-base font-bold text-[#0A0A0A] mt-0.5">
                  See how traders apply NASGOD Price Action across Beginner Lessons, 1-on-1 Coaching, and E8 Markets
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A0A0A] text-white text-xs font-semibold rounded-lg shrink-0 self-start md:self-auto">
              <span>Read Student Reviews</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </ScrollReveal>
      </section>

      {/* Scroll-Linked Execution Workflow Strip */}
      <section
        ref={workflowRef}
        className="bg-[#F8FAFC] border-y border-slate-200 py-14 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <ScrollReveal>
              <p className="text-xs font-semibold text-[#0077B6] mb-1">
                From Zero to Funded Execution
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A]">
                How Traders Progress Inside NASGOD
              </h2>
            </ScrollReveal>
            <motion.p
              style={{ x: parallaxBgShift }}
              className="text-xs font-mono text-slate-500 hidden lg:block"
            >
              Structure → Liquidity → 1% Risk → Institutional Consistency
            </motion.p>
          </div>

          <div className="relative h-1 w-full bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#0077B6] to-[#00A8E8] origin-left rounded-full"
              style={{ scaleX: smoothLineScale }}
            />
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {workflowSteps.map((item) => (
              <StaggerItem key={item.step}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.tab)}
                  className="w-full h-full text-left bg-white border border-slate-200 hover:border-[#0077B6] rounded-2xl p-5 space-y-2.5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold text-[#0077B6]">
                      STEP {item.step}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <h3 className="text-base font-bold text-[#0A0A0A]">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </button>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Inline Ad Slot 3: Between Workflow Strip & Platform Setup Spotlight */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <AdSenseSlot
          slotId="7450953794"
          format="horizontal"
          label="fx_kelvin"
        />
      </div>

      {/* Platform & Broker Setup Spotlight with Visual Previews */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0077B6] mb-1">
                Step-by-Step Platform Setup Guides
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A]">
                Set Up MetaTrader 5, XM Broker & TradingView
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenPlatformGuide
                  ? onOpenPlatformGuide('mt5-xm')
                  : onNavigate('platform-setup')
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-xs font-semibold rounded-lg transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>Open Full Setup Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <ScrollReveal>
              <div className="h-full bg-[#F8FAFC] border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between">
                <div className="h-52 overflow-hidden border-b border-slate-200 bg-white">
                  <img
                    src={mt5XmConnectImg}
                    alt="MetaTrader 5 mobile and desktop execution setup connected to XM Broker server"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#0077B6]">
                      <Download className="w-4 h-4" />
                      <span>Execution Terminal</span>
                    </div>
                    <h3 className="text-xl font-extrabold text-[#0A0A0A]">
                      Download MT5 & Connect XM Broker
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Install the official MetaQuotes MetaTrader 5 app on Android, iOS, Windows, or macOS, register your XM trading account, and connect your exact XMGlobal-MT5 server.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPlatformGuide
                        ? onOpenPlatformGuide('mt5-xm')
                        : onNavigate('platform-setup')
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0077B6] hover:bg-[#006298] text-white text-xs font-semibold rounded-lg transition-colors w-fit cursor-pointer"
                  >
                    <span>View MT5 & XM Setup Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="h-full bg-[#0A0A0A] text-white rounded-2xl overflow-hidden flex flex-col justify-between border border-slate-800">
                <div className="h-52 overflow-hidden border-b border-white/10">
                  <img
                    src={tradingviewChartImg}
                    alt="Clean TradingView workspace displaying pure price action candlesticks and 1:3 target boxes"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#00A8E8]">
                      <LineChart className="w-4 h-4" />
                      <span>Charting Workspace</span>
                    </div>
                    <h3 className="text-xl font-extrabold text-white">
                      How to Use TradingView (Clean Price Action)
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Build a focused XAU/USD, US100, and Forex watchlist, strip out lagging indicators, mark BOS & Supply/Demand zones, set alerts, and measure 1:3 R:R setups.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPlatformGuide
                        ? onOpenPlatformGuide('tradingview')
                        : onNavigate('platform-setup')
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#0A0A0A] hover:bg-[#00A8E8] hover:text-white text-xs font-semibold rounded-lg transition-colors w-fit cursor-pointer"
                  >
                    <span>View TradingView Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}