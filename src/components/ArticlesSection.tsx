import React, { useState } from 'react';
import { TRADING_ARTICLES, TradingArticle } from '../data/articles';

export const ArticlesSection: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState<string>(TRADING_ARTICLES[0].slug);
  const activeArticle: TradingArticle =
    TRADING_ARTICLES.find((a) => a.slug === activeSlug) ?? TRADING_ARTICLES[0];

  return (
    <section
      id="articles"
      className="bg-white text-[#0A0A0A] border-t border-slate-200 py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0077B6]">
            Free Trading Guides &amp; Research
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A]">
            Price Action, Risk Management &amp; Prop Firm Playbooks
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            In-depth, public guides written for Forex, Gold (XAU/USD), and NASDAQ 100 (US100)
            traders. No login required.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Article Navigation List */}
          <aside className="lg:col-span-4 space-y-3">
            {TRADING_ARTICLES.map((article) => {
              const isSelected = article.slug === activeArticle.slug;
              return (
                <button
                  key={article.slug}
                  type="button"
                  onClick={() => setActiveSlug(article.slug)}
                  className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-slate-50 text-[#0A0A0A] border-slate-200 hover:border-[#0077B6]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider mb-1">
                    <span className={isSelected ? 'text-[#00A8E8]' : 'text-[#0077B6]'}>
                      {article.category}
                    </span>
                    <span className={isSelected ? 'text-slate-300' : 'text-slate-500'}>
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold leading-snug">{article.title}</h3>
                </button>
              );
            })}
          </aside>

          {/* Active Full Article Body */}
          <article className="lg:col-span-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 space-y-6">
            <header className="border-b border-slate-200 pb-5">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-2">
                <span className="font-semibold uppercase tracking-wider text-[#0077B6]">
                  {activeArticle.category}
                </span>
                <span>·</span>
                <span>{activeArticle.readTime}</span>
                <span>·</span>
                <span>Published {activeArticle.publishedDate}</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#0A0A0A] leading-tight">
                {activeArticle.title}
              </h1>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {activeArticle.excerpt}
              </p>
            </header>

            <div className="space-y-6">
              {activeArticle.sections.map((section) => (
                <div key={section.heading} className="space-y-2.5">
                  <h2 className="text-lg font-semibold text-[#0A0A0A]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-[15px] leading-relaxed text-slate-700"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;
