import React, { useState } from 'react';
import { BookOpen, ChevronDown, ExternalLink, ShieldCheck } from 'lucide-react';
import type { UiTranslation } from '../i18n/types';

interface EditorialSectionProps {
  ui: UiTranslation;
}

export const EditorialSection: React.FC<EditorialSectionProps> = ({ ui }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="no-print">
      {/* Editorial Guide & How-To */}
      <section
        id="how-it-works"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6"
      >
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
              {ui.editorial.sectionTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {ui.editorial.sectionLead}
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {ui.editorial.cards.map((card, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
              >
                <div className="text-xs font-semibold text-[#1E40AF] tabular-nums">
                  0{idx + 1}.
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {card.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 border-t border-[#E2E8F0] pt-8">
            <h3 className="font-display text-lg font-bold text-slate-900">
              {ui.editorial.howToTitle}
            </h3>
            <ol className="mt-4 grid gap-4 md:grid-cols-3">
              {ui.editorial.howToSteps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1E40AF] text-xs font-bold text-white tabular-nums">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {step.name}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Transparent Local-First Privacy Notice */}
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
            <p className="leading-relaxed">{ui.editorial.privacyNotice}</p>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section id="faq" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            {ui.editorial.faqTitle}
          </h2>
          <div className="mt-6 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {ui.editorial.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-[48px] w-full items-center justify-between gap-4 py-3 text-start text-sm font-semibold text-slate-900 transition-colors hover:text-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] sm:text-base"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 pe-8 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contextual Affiliate Reading Shelf */}
      <section
        id="reading-shelf"
        className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
      >
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D97706]">
                <BookOpen className="h-4 w-4" />
                <span>{ui.nav.readingShelf}</span>
              </div>
              <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {ui.affiliate.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {ui.affiliate.subtitle}
              </p>
            </div>
            <span className="text-xs text-slate-500">{ui.affiliate.disclosure}</span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ui.affiliate.items.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-colors hover:border-[#1E40AF] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    {item.category}
                  </div>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-slate-900 group-hover:text-[#1E40AF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF]">
                  <span>{ui.affiliate.ctaLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
