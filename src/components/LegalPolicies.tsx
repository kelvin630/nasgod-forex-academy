import { SupportEmailLink } from './SupportEmailLink';
import React, { useState } from 'react';
import { ShieldCheck, FileText, AlertTriangle } from 'lucide-react';

export type LegalSectionId = 'privacy' | 'terms' | 'disclaimer';

interface LegalPoliciesProps {
  initialSection?: LegalSectionId;
}

export function LegalPolicies({ initialSection = 'privacy' }: LegalPoliciesProps) {
  const [section, setSection] = useState<LegalSectionId>(initialSection);

  return (
    <section className="max-w-4xl mx-auto px-4 py-12 text-slate-200">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Policies & Risk Disclosures
        </h1>
        <p className="text-sm text-slate-400 mt-2">
          Last updated: December 9, 2026 · NASGOD Forex Academy (operated by Kelvin Amissah)
        </p>

        <div className="flex flex-wrap gap-2 mt-6">
          <button
            type="button"
            onClick={() => setSection('privacy')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
              section === 'privacy'
                ? 'bg-white text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Privacy Policy
          </button>

          <button
            type="button"
            onClick={() => setSection('terms')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
              section === 'terms'
                ? 'bg-white text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            Terms of Service
          </button>

          <button
            type="button"
            onClick={() => setSection('disclaimer')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
              section === 'disclaimer'
                ? 'bg-white text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            Risk Disclaimer
          </button>
        </div>
      </div>

      {section === 'privacy' && (
        <div className="space-y-5 bg-slate-900/60 border border-slate-800 rounded-xl p-6 text-sm leading-relaxed text-slate-300">
          <h2 className="text-xl font-semibold text-white">Privacy Policy</h2>
          <p>
            NASGOD Forex Academy respects your privacy. This policy explains what information we collect, how it is
            used, and how third-party services such as Google AdSense and Firebase operate on this website.
          </p>
          <h3 className="text-base font-semibold text-white">Information We Collect & Store</h3>
          <p>
            Educational lessons, calculators, and reference guides can be browsed publicly. If you choose to create an
            account or sign in, authentication and profile/progress data may be handled via Firebase Authentication and
            Cloud Firestore, while some preferences or course progress may also be stored locally in your browser.
          </p>
          <h3 className="text-base font-semibold text-white">Advertising & Cookies (Google AdSense)</h3>
          <p className="text-sm leading-relaxed text-neutral-300 mt-2">
            Users may opt out of personalized advertising by visiting{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 underline underline-offset-4 hover:text-sky-300"
            >
              Google Ads Settings
            </a>{' '}
            or{' '}
            <a
              href="https://www.aboutads.info"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 underline underline-offset-4 hover:text-sky-300"
            >
              www.aboutads.info
            </a>.
          </p>
          <p>
            Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this
            website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to
            users based on their visit to NASGOD Forex Academy and/or other sites on the Internet. Users may opt out of
            personalized advertising by visiting Google's Ads Settings.
          </p>
          <h3 className="text-base font-semibold text-white">Contact</h3>
          <p>
            For privacy questions or data requests, reach out through the Contact Us section on this site.
          </p>
        </div>
      )}

      {section === 'terms' && (
        <div className="space-y-5 bg-slate-900/60 border border-slate-800 rounded-xl p-6 text-sm leading-relaxed text-slate-300">
          <h2 className="text-xl font-semibold text-white">Terms of Service</h2>
          <p>
            By accessing or using NASGOD Forex Academy, you agree to use all educational modules, chart analysis tools,
            calculators, and guides strictly for personal learning and research purposes.
          </p>
          <h3 className="text-base font-semibold text-white">Intellectual Property & Acceptable Use</h3>
          <p>
            All curriculum notes, written breakdowns, custom interfaces, and branding assets belong to NASGOD Forex
            Academy unless stated otherwise. You may not scrape, republish, or resell course materials without permission.
          </p>
          <h3 className="text-base font-semibold text-white">Service Availability</h3>
          <p>
            Features, tools, and educational content may be updated, modified, or taken offline for maintenance without
            prior notice.
          </p>
        </div>
      )}

      {section === 'disclaimer' && (
        <div className="space-y-5 bg-slate-900/60 border border-slate-800 rounded-xl p-6 text-sm leading-relaxed text-slate-300">
          <h2 className="text-xl font-semibold text-white">Financial & Trading Risk Disclaimer</h2>
          <p>
            Trading foreign exchange (Forex), index CFDs such as NASDAQ 100 / US100, and leveraged instruments carries a
            high level of risk and may not be suitable for all traders. Leverage can work both against you and for you.
          </p>
          <p>
            Nothing on NASGOD Forex Academy—including lessons, technical setups, proprietary trading firm notes, or AI
            chart analysis outputs—constitutes financial, investment, legal, or trading advice. Past performance or
            backtested examples do not guarantee future results. Never trade with money you cannot afford to lose.
          </p>
        </div>
      )}
    </section>
  );
}
