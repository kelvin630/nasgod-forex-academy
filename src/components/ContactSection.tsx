import { motion } from 'motion/react';
import { MessageCircle, ExternalLink, ShieldCheck, Headphones, Sparkles, Clock } from 'lucide-react';
import { ScrollReveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

export function ContactSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Hero Banner */}
      <ScrollReveal className="bg-[#0A0A0A] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#0077B6]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0077B6]/20 border border-[#0077B6]/40 text-[#00A8E8] text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direct Institutional Support</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
            Get in Touch with NASGOD
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Have questions about the Beginner Course, 1-on-1 Mentorship enrollment, E8 Propfirm strategies, or chart markups? Connect directly with Kelvin Amissah (NASGOD) through our official channels.
          </p>
        </div>
      </ScrollReveal>

      {/* Contact Channels Grid */}
      <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* WhatsApp Channel */}
        <StaggerItem>
          <motion.div
            whileHover={{ y: -4 }}
            className="h-full bg-white border-2 border-slate-200 hover:border-emerald-500 rounded-3xl p-8 space-y-6 shadow-sm transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                <MessageCircle className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest font-mono">
                  Instant Response
                </span>
                <h3 className="text-2xl font-extrabold text-[#0A0A0A] mt-1">
                  WhatsApp Direct
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Fastest way to get personalized answers regarding mentorship enrollment, payment verification, and schedule bookings.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-sm font-mono font-bold text-[#0A0A0A]">
                <span>@fx_kelvinn</span>
                <span className="text-xs text-emerald-600 font-sans font-semibold">Active Now</span>
              </div>
            </div>

            <a
              href="https://wa.me/233000000000?text=Hello%20Kelvin,%20I%20am%20reaching%20out%20from%20NASGOD%20Forex%20Academy."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl transition-colors shadow-md cursor-pointer no-underline"
            >
              <span>Chat on WhatsApp</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </StaggerItem>

        {/* Telegram Channel */}
        <StaggerItem>
          <motion.div
            whileHover={{ y: -4 }}
            className="h-full bg-white border-2 border-slate-200 hover:border-[#0077B6] rounded-3xl p-8 space-y-6 shadow-sm transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0077B6]/10 border border-[#0077B6]/20 flex items-center justify-center text-[#0077B6]">
                <MessageCircle className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#0077B6] uppercase tracking-widest font-mono">
                  Community &amp; Direct
                </span>
                <h3 className="text-2xl font-extrabold text-[#0A0A0A] mt-1">
                  Telegram Channel
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Join our trading community, view daily chart markups, liquidity breakdown analyses, and send direct messages.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-sm font-mono font-bold text-[#0A0A0A]">
                <span>@iamkelvinamissah</span>
                <span className="text-xs text-[#0077B6] font-sans font-semibold">Official Handle</span>
              </div>
            </div>

            <a
              href="https://t.me/iamkelvinamissah"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#0077B6] hover:bg-[#006298] text-white text-sm font-bold rounded-xl transition-colors shadow-md cursor-pointer no-underline"
            >
              <span>Open Telegram</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </StaggerItem>
      </StaggerGrid>

      {/* Academy Support Info */}
      <ScrollReveal className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0077B6] shrink-0 shadow-sm">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-[#0A0A0A] text-sm">Response Time</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Mentorship inquiries and payment confirmations are addressed within 24 hours.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0077B6] shrink-0 shadow-sm">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-[#0A0A0A] text-sm">Secured Verification</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Official mentorship payments are processed via Selar with instant digital receipt delivery.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0077B6] shrink-0 shadow-sm">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-[#0A0A0A] text-sm">Live 1-on-1 Support</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Zoom &amp; Google Meet sessions scheduled directly with Kelvin Amissah.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
