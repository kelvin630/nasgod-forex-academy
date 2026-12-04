import { motion } from 'motion/react';
import { Award, Download, Lock, Printer, Sparkles } from 'lucide-react';
import { COURSE_MODULES, NASGOD_LOGO_URL, TOTAL_LESSONS_COUNT } from '../data/curriculum';
import { NavTab, UserProfile } from '../types/academy';

interface CourseCertificateProps {
  profile: UserProfile;
  hasAdvanceAccess: boolean;
  onNavigate?: (tab: NavTab) => void;
}

export function CourseCertificate({
  profile,
  hasAdvanceAccess,
  onNavigate,
}: CourseCertificateProps) {
  const quizScores = Object.values(profile.quizScores);
  const avgQuiz =
    quizScores.length > 0
      ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
      : 100;

  const certCode = `CERT-NASGOD-${new Date().getFullYear()}-${profile.uid
    .replace(/[^a-zA-Z0-9]/g, '')
    .slice(0, 6)
    .toUpperCase()
    .padEnd(6, 'X')}`;

  const issueDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 960;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background & Double Border
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 1400, 960);

    ctx.strokeStyle = '#0A0A0A';
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, 1328, 888);

    ctx.strokeStyle = '#0077B6';
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, 1288, 848);

    // Top Ribbon
    ctx.fillStyle = '#0A0A0A';
    ctx.fillRect(56, 56, 1288, 120);

    ctx.fillStyle = '#00A8E8';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('NASGOD FOREX ACADEMY · PLAY & COMPLETION CERTIFICATE', 700, 108);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('FOUNDATION CURRICULUM ACHIEVEMENT', 700, 148);

    // Body Copy
    ctx.fillStyle = '#64748B';
    ctx.font = '600 22px sans-serif';
    ctx.fillText('THIS CERTIFICATE IS PROUDLY PRESENTED TO', 700, 275);

    ctx.fillStyle = '#0A0A0A';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText(profile.name, 700, 365);

    // Accent divider under name
    ctx.fillStyle = '#0077B6';
    ctx.fillRect(460, 392, 480, 4);

    ctx.fillStyle = '#334155';
    ctx.font = '24px sans-serif';
    ctx.fillText(
      `For completing all ${COURSE_MODULES.length} Modules & ${TOTAL_LESSONS_COUNT} Lessons of the Beginner Forex & Pure Price Action Course`,
      700,
      460
    );
    ctx.fillText(
      `Earned ${profile.xpPoints} XP · Quiz Average ${avgQuiz}% · Rank: ${profile.rank}`,
      700,
      505
    );

    // Practice / Play Certificate Note
    ctx.fillStyle = '#0077B6';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(
      'PRACTICE PLAY CERTIFICATE — NOT A REGULATED BROKER LICENSE',
      700,
      580
    );

    // Footer Signature & Metadata
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0A0A0A';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('NASGOD', 140, 770);
    ctx.fillStyle = '#64748B';
    ctx.font = '18px sans-serif';
    ctx.fillText('Founder & Lead Price Action Mentor', 140, 802);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#0A0A0A';
    ctx.font = 'bold 22px monospace';
    ctx.fillText(certCode, 1260, 770);
    ctx.fillStyle = '#64748B';
    ctx.font = '18px sans-serif';
    ctx.fillText(`Issued: ${issueDate}`, 1260, 802);

    const drawAndSave = () => {
      const link = document.createElement('a');
      link.download = `${certCode}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(700, 755, 48, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(img, 652, 707, 96, 96);
      ctx.restore();
      ctx.strokeStyle = '#0077B6';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(700, 755, 48, 0, Math.PI * 2);
      ctx.stroke();
      drawAndSave();
    };
    img.onerror = drawAndSave;
    img.src = NASGOD_LOGO_URL;
  };

  return (
    <div className="space-y-6">
      {/* Play / Completion Certificate Card */}
      <div className="bg-white border-4 border-[#0A0A0A] rounded-2xl p-2 print-only-slip">
        <div className="border-2 border-[#0077B6] rounded-xl overflow-hidden">
          {/* Top Header */}
          <div className="bg-[#0A0A0A] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={NASGOD_LOGO_URL}
                alt="NASGOD Forex Academy Logo"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover bg-white border border-white/30"
              />
              <div>
                <p className="text-[11px] font-mono font-bold text-[#00A8E8] tracking-wide">
                  AUTO-GENERATED PLAY CERTIFICATE
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  NASGOD Forex Academy
                </h3>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#00A8E8] text-[#00A8E8] rounded-lg font-mono text-xs font-bold self-start sm:self-center">
              <Award className="w-4 h-4" />
              <span>{TOTAL_LESSONS_COUNT}/{TOTAL_LESSONS_COUNT} LESSONS COMPLETE</span>
            </div>
          </div>

          {/* Certificate Body */}
          <div className="px-6 sm:px-12 py-10 text-center space-y-5 bg-white">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Beginner Foundation Certificate of Completion
            </p>
            <h4 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-tight">
              {profile.name}
            </h4>
            <div className="w-40 h-1 bg-[#0077B6] mx-auto rounded-full" />
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Has successfully completed all {COURSE_MODULES.length} Modules and {TOTAL_LESSONS_COUNT} Lessons of the{' '}
              <strong className="text-[#0A0A0A]">
                NASGOD Beginner Forex &amp; Pure Price Action Course
              </strong>
              , demonstrating foundation mastery of pips, lots, market structure, and 1% risk management.
            </p>

            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-2 text-center">
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-3">
                <p className="text-[11px] text-slate-500">Total XP</p>
                <p className="text-base font-extrabold font-mono text-[#0A0A0A] tabular-nums">
                  {profile.xpPoints} XP
                </p>
              </div>
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-3">
                <p className="text-[11px] text-slate-500">Quiz Average</p>
                <p className="text-base font-extrabold font-mono text-[#0077B6] tabular-nums">
                  {avgQuiz}%
                </p>
              </div>
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-3">
                <p className="text-[11px] text-slate-500">Issued Date</p>
                <p className="text-xs font-bold text-[#0A0A0A] mt-1">{issueDate}</p>
              </div>
            </div>

            <p className="text-[11px] font-mono text-slate-400 pt-2">
              {certCode} · Educational Play Certificate (Non-Regulatory)
            </p>

            {/* Footer Signature & Buttons */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left">
              <div>
                <p className="text-base font-extrabold text-[#0A0A0A]">NASGOD</p>
                <p className="text-xs text-slate-500">Founder &amp; Lead Price Action Mentor</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 no-print">
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0077B6] hover:bg-[#006298] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Certificate (PNG)</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A0A0A] hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* $300 Advance Market Analysis & Lessons Upgrade Prompt */}
      {!hasAdvanceAccess && onNavigate && (
        <div className="bg-[#0A0A0A] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 no-print">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[#00A8E8]">
              <Lock className="w-4 h-4" />
              <span>Next Level · Advance Market Analysis &amp; Lessons</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold">
              Unlock Advance Market Analysis &amp; Institutional Lessons ($300)
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Your free Play Certificate confirms your foundation. To access Module 6 (Institutional Order Blocks, Breaker Blocks, Fair Value Gaps, Liquidity Sweeps) and live 1-on-1 coaching with NASGOD, upgrade for <strong className="text-white">$300 USD</strong>.
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('mentorship')}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0077B6] hover:bg-[#00A8E8] text-white text-sm font-bold rounded-lg transition-colors shrink-0 self-start lg:self-center cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Pay $300 for Advance Lessons</span>
          </motion.button>
        </div>
      )}
    </div>
  );
}
