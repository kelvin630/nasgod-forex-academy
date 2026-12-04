import { useState } from 'react';
import { motion } from 'motion/react';
import { Printer, Mail, CheckCircle2, ShieldCheck } from 'lucide-react';
import { MentorshipBooking } from '../types/academy';
import { NASGOD_LOGO_URL } from '../data/curriculum';

interface VerifiedPaymentSlipProps {
  receipt: MentorshipBooking;
  compact?: boolean;
}

export function VerifiedPaymentSlip({ receipt, compact = false }: VerifiedPaymentSlipProps) {
  const [emailSent, setEmailSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [emailStatusMsg, setEmailStatusMsg] = useState('');

  const handlePrintOrSave = () => {
    window.print();
  };

  const handleSendEmailCopy = async () => {
    setSending(true);
    setEmailStatusMsg('');
    try {
      const res = await fetch('/api/mentorship/email-receipt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          receiptId: receipt.receiptId,
          email: receipt.email,
        }),
      });
      const data = await res.json();
      if (res.ok && data.sent) {
        setEmailSent(true);
        setEmailStatusMsg(data.message);
      } else {
        setEmailStatusMsg(data.error || 'Could not queue email copy.');
      }
    } catch {
      setEmailStatusMsg('Network error while preparing email copy.');
    } finally {
      setSending(false);
    }
  };

  const formattedDate = receipt.verifiedAt
    ? new Date(receipt.verifiedAt).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : new Date().toLocaleDateString('en-US', { dateStyle: 'medium' });

  return (
    <div className="bg-white border-2 border-[#0A0A0A] rounded-2xl overflow-hidden print-only-slip">
      {/* 24-Hour Assurance Top Banner */}
      <div className="bg-[#0077B6] text-white px-6 py-4 flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
        <p className="text-sm font-medium leading-relaxed">
          <strong className="font-bold">Payment Verified!</strong> NASGOD will personally contact you via{' '}
          <span className="underline underline-offset-2">{receipt.telegramOrWhatsapp}</span> and{' '}
          <span className="underline underline-offset-2">{receipt.email}</span> within 24 hours to schedule your 1-on-1 Forex class.
        </p>
      </div>

      {/* Receipt Header */}
      <div className={compact ? 'p-5' : 'p-6 sm:p-8'}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-3.5">
            <img
              src={NASGOD_LOGO_URL}
              alt="NASGOD Forex Academy Official Logo"
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover border border-slate-300 bg-white"
            />
            <div>
              <p className="text-xs font-semibold text-slate-500">Official Mentorship Payment Slip</p>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0A0A0A]">
                NASGOD Forex Academy
              </h3>
              <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                Receipt ID: <span className="text-[#0A0A0A] font-semibold">{receipt.receiptId}</span>
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 border-2 border-[#0077B6] text-[#0077B6] rounded-lg font-mono text-xs font-bold tracking-wide self-start sm:self-center">
            <ShieldCheck className="w-4 h-4" />
            <span>VERIFIED PAID — ${receipt.amountUSD.toFixed(2)}</span>
          </div>
        </div>

        {/* Receipt Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 py-6 border-b border-slate-200 text-sm">
          <div>
            <p className="text-xs text-slate-500">Program Enrolled</p>
            <p className="font-semibold text-[#0A0A0A] mt-0.5">
              NASGOD Advance Market Analysis &amp; 1-on-1 Forex Class
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Timestamp</p>
            <p className="font-mono text-[#0A0A0A] mt-0.5 tabular-nums">{formattedDate}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Student Full Name</p>
            <p className="font-semibold text-[#0A0A0A] mt-0.5">{receipt.fullName}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Email &amp; Phone</p>
            <p className="text-[#0A0A0A] mt-0.5">
              {receipt.email} · {receipt.phone}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">WhatsApp / Telegram</p>
            <p className="font-medium text-[#0A0A0A] mt-0.5">{receipt.telegramOrWhatsapp}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Country &amp; Level</p>
            <p className="text-[#0A0A0A] mt-0.5">
              {receipt.country} · {receipt.experienceLevel}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Preferred Schedule</p>
            <p className="text-[#0A0A0A] mt-0.5">{receipt.preferredSchedule}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Payment Method</p>
            <p className="font-medium text-[#0A0A0A] mt-0.5">
              {receipt.paymentMethod} — {receipt.paymentDetailsSummary}
            </p>
          </div>
        </div>

        {/* Receipt Footer & Actions */}
        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            Authorized by <strong className="text-[#0A0A0A]">NASGOD</strong> · Pure Price Action Mentorship
          </div>
          <div className="flex flex-wrap items-center gap-3 no-print">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePrintOrSave}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Download / Print Payment Slip</span>
            </motion.button>
            <motion.button
              type="button"
              disabled={sending}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSendEmailCopy}
              className="inline-flex items-center gap-2 px-4 py-2 border border-slate-300 hover:border-[#0077B6] text-[#0A0A0A] text-xs font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-60"
            >
              <Mail className="w-4 h-4 text-[#0077B6]" />
              <span>{sending ? 'Preparing...' : emailSent ? 'Copy Queued' : 'Send Copy to Email'}</span>
            </motion.button>
          </div>
        </div>

        {emailStatusMsg && (
          <p className="mt-3 text-xs text-[#0077B6] font-medium no-print">{emailStatusMsg}</p>
        )}
      </div>
    </div>
  );
}
