import { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Video,
  CalendarClock,
  ShieldCheck,
  Lock,
  ArrowRight,
  ExternalLink,
  Smartphone,
  CreditCard,
  MessageCircle,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import mentorshipCoachingDeskImg from '../assets/images/mentorship_coaching_desk_1796387036415.jpg';
import { NASGOD_LOGO_URL } from '../data/curriculum';
import { ScrollReveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import {
  SelarCheckoutModal,
  SELAR_MENTORSHIP_URL,
} from './SelarCheckoutModal';

export function PaidMentorship() {
  const [selarModalOpen, setSelarModalOpen] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Hero Showcase */}
      <ScrollReveal className="bg-[#0A0A0A] text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src={NASGOD_LOGO_URL}
              alt="NASGOD"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover bg-white border border-white/20"
            />
            <span className="text-xs font-semibold text-[#00A8E8]">
              Private Live Mentorship · Direct with NASGOD
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-balance">
            NASGOD Advance Market Analysis, Lessons &amp; 1-on-1 Forex Class
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            Master the financial markets with personalized, one-on-one coaching designed to take you from a complete beginner to a confident and disciplined institutional price action trader. Tailored directly to your pace with live Zoom &amp; Google Meet sessions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex items-start gap-2.5">
              <Video className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Advance Lessons Unlocked</p>
                <p className="text-slate-400 mt-0.5">Instant Module 6 Order Blocks, FVG &amp; D1→M15</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex items-start gap-2.5">
              <CalendarClock className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Live 1-on-1 Coaching</p>
                <p className="text-slate-400 mt-0.5">Live chart markups &amp; liquidity sweeps</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#00A8E8] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Propfirm Readiness</p>
                <p className="text-slate-400 mt-0.5">E8 Markets evaluation risk blueprint</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Card */}
        <div className="lg:col-span-4 bg-white text-[#0A0A0A] rounded-2xl overflow-hidden flex flex-col shadow-xl">
          <div className="h-40 overflow-hidden border-b border-slate-200">
            <img
              src={mentorshipCoachingDeskImg}
              alt="Private 1-on-1 Forex mentorship chart review session with NASGOD"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#0077B6]">Advance Access + 1-on-1 Tuition</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-extrabold font-mono tabular-nums text-[#0A0A0A]">$300</span>
                <span className="text-xs text-slate-500 font-semibold">USD One-Time</span>
              </div>
            </div>

            <ul className="space-y-2 text-xs text-slate-700 border-t border-slate-200 pt-3">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0077B6] shrink-0" />
                <span>100% personalized 1-on-1 online coaching</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0077B6] shrink-0" />
                <span>Live interactive sessions via Zoom or Google Meet</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0077B6] shrink-0" />
                <span>Unlocks Module 6 Advance Market Analysis &amp; Lessons</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0077B6] shrink-0" />
                <span>Trading templates, charts, and strategy guides</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0077B6] shrink-0" />
                <span>Direct Telegram &amp; WhatsApp priority Q&amp;A support</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0077B6] shrink-0" />
                <span>Secured payment via Selar (MoMo, Card, Bank Transfer)</span>
              </li>
            </ul>

            <div className="space-y-2 pt-2 border-t border-slate-100">
              <a
                href={SELAR_MENTORSHIP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#0077B6] hover:bg-[#006298] text-white text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer no-underline"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Proceed to Secured Payment ($300)</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <p className="text-[11px] text-center text-slate-500">
                Opens secure Selar checkout in a new external browser tab.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Curriculum & What You'll Learn */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <ScrollReveal className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0077B6] mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Full Institutional Program</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#0A0A0A]">
                What You&apos;ll Learn in 1-on-1 Mentorship
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Every session is structured around live price delivery—never theoretical textbooks.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {[
                {
                  title: 'Forex Market Fundamentals',
                  desc: 'How the interbank market moves, broker pricing, spread dynamics, and session liquidity flow.',
                },
                {
                  title: 'Pure Candlestick & Price Action',
                  desc: 'High-probability candlestick reading, wick rejections, and displacement momentum closes.',
                },
                {
                  title: 'Institutional Market Structure',
                  desc: 'Break of Structure (BOS), Change of Character (CHoCH), Order Blocks, and Fair Value Gaps (FVG).',
                },
                {
                  title: 'Liquidity Pools & Stop Hunts',
                  desc: 'Equal highs/lows sweeps, Asian session range manipulation, and London Open Judas swings.',
                },
                {
                  title: 'Exact Entry, SL & TP Formulation',
                  desc: 'Disciplined Stop Loss placement behind invalidation structure and minimum 1:3 Take Profit targets.',
                },
                {
                  title: 'Trading Psychology & Risk Management',
                  desc: 'Strict 1% maximum capital exposure per trade, emotional mastery, and surviving drawdown calmly.',
                },
                {
                  title: 'Developing a Profitable Trading Plan',
                  desc: 'A checklist-driven pre-market routine, trade journaling, and statistical edge measurement.',
                },
                {
                  title: 'E8 Markets Propfirm Blueprint',
                  desc: 'Passing 1-step and 2-step funded account evaluations safely without triggering trailing drawdown limits.',
                },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-1.5">
                  <p className="font-bold text-[#0A0A0A] text-sm">{item.title}</p>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* 3-Step Enrollment Workflow */}
          <ScrollReveal delay={0.08} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-extrabold text-[#0A0A0A]">
              How the 1-on-1 Enrollment Works
            </h2>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StaggerItem>
                <div className="h-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-2">
                  <span className="font-mono text-xs font-bold text-[#0077B6]">STEP 01</span>
                  <h3 className="text-sm font-bold text-[#0A0A0A]">Open Payment Window</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Click the button to open the secured Selar checkout window directly inside NASGOD Academy without leaving the site.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="h-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-2">
                  <span className="font-mono text-xs font-bold text-[#0077B6]">STEP 02</span>
                  <h3 className="text-sm font-bold text-[#0A0A0A]">Complete Payment</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Choose your preferred payment method on Selar (Mobile Money, Visa, Mastercard, or Bank Transfer) and confirm.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="h-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-2">
                  <span className="font-mono text-xs font-bold text-[#0077B6]">STEP 03</span>
                  <h3 className="text-sm font-bold text-[#0A0A0A]">Schedule 1-on-1 Sessions</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Selar immediately delivers your receipt, and NASGOD contacts you personally on Telegram or WhatsApp within 24 hours to schedule your live classes.
                  </p>
                </div>
              </StaggerItem>
            </StaggerGrid>
          </ScrollReveal>
        </div>

        {/* Right Sidebar: Quick Actions & Trust */}
        <div className="lg:col-span-4 space-y-6">
          <ScrollReveal delay={0.1} className="bg-[#0A0A0A] text-white rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#00A8E8]">
              <Lock className="w-4 h-4" />
              <span>Official Selar Secured Payment</span>
            </div>

            <h3 className="text-lg font-bold">Ready to Elevate Your Trading?</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Payments are processed through Selar, Africa&apos;s trusted merchant checkout portal, supporting all local and international methods with 256-bit SSL encryption.
            </p>

            <div className="pt-2 space-y-2.5">
              <a
                href={SELAR_MENTORSHIP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#0077B6] hover:bg-[#00A8E8] text-white text-xs font-bold rounded-lg transition-colors no-underline"
              >
                <span>Open Selar Payment Window ($300)</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={SELAR_MENTORSHIP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-lg transition-colors no-underline"
              >
                <span>Open Directly in New Tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <Smartphone className="w-3.5 h-3.5 text-[#00A8E8]" />
                MoMo (GHS / KES)
              </span>
              <span className="flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5 text-[#00A8E8]" />
                Cards
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Bank Transfer
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
              <HelpCircle className="w-4 h-4 text-[#0077B6]" />
              <h3>Questions Before Enrolling?</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              If you have any questions about class scheduling, time zones, or payment methods, reach out directly to NASGOD on Telegram or WhatsApp.
            </p>
            <div className="space-y-2">
              <a
                href="https://t.me/iamkelvinamissah"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#0077B6] hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Telegram: @iamkelvinamissah</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <div>
                <a
                  href="https://wa.me/233000000000?text=Hello%20Kelvin,%20I%20am%20interested%20in%20NASGOD%20Mentorship"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp: @fx_kelvinn</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* The In-App Selar Modal Window */}
      <SelarCheckoutModal
        isOpen={selarModalOpen}
        onClose={() => setSelarModalOpen(false)}
        checkoutUrl={SELAR_MENTORSHIP_URL}
      />
    </section>
  );
}
