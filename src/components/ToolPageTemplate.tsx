import React from 'react';
import Link from 'next/link';
import { BreadcrumbItem, buildToolPageSchema, FaqItem, SITE_URL } from '@/lib/schema';
import { SectionIllustration } from './Illustrations';

export interface ToolTopicSection {
  heading: string;
  paragraphs: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  externalSource?: {
    label: string;
    href: string;
  };
  illustration?: 'howto' | 'formula' | 'overtime' | 'lunch' | 'clockout' | 'payroll' | 'calendar' | 'faq';
}

export interface UseCaseCard {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}

export interface RelatedLink {
  href: string;
  label: string;
  description?: string;
}

export interface ToolPageData {
  slug: string; // e.g. "/" or "/overtime-calculator/"
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  breadcrumbLabel?: string; // omitted on home
  isHome?: boolean;
  quickAnswer: string;
  howToSteps: string[];
  formulas: string[];
  workedExampleIntro: string;
  workedExampleTable: {
    headers: string[];
    rows: string[][];
  };
  workedExampleSummary: string;
  topicSections: ToolTopicSection[];
  useCases: UseCaseCard[];
  commonMistakes: string[];
  faqs: FaqItem[];
  relatedTools: RelatedLink[];
  relatedBlogs: RelatedLink[];
  hasLabourLawDisclaimer?: boolean;
  lastUpdated?: string;
}

interface ToolPageTemplateProps {
  data: ToolPageData;
  calculator: React.ReactNode;
  extraBottomSection?: React.ReactNode;
}

export function ToolPageTemplate({ data, calculator, extraBottomSection }: ToolPageTemplateProps) {
  const fullUrl = `${SITE_URL}${data.slug === '/' ? '/' : data.slug}`;
  const breadcrumbs: BreadcrumbItem[] = data.isHome
    ? []
    : [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Calculators', url: `${SITE_URL}/calculators/` },
        { name: data.breadcrumbLabel || data.h1, url: fullUrl },
      ];

  const schema = buildToolPageSchema({
    name: data.h1,
    url: fullUrl,
    isHome: data.isHome,
    breadcrumbs,
    faqs: data.faqs,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="max-w-6xl mx-auto px-4 py-5 sm:py-7">
        {/* 2. Breadcrumb (none on home) */}
        {!data.isHome && (
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569] mb-3 no-print">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-[#0E7C86] hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/calculators/" className="hover:text-[#0E7C86] hover:underline">
                  Calculators
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[#0B2A4A]">
                {data.breadcrumbLabel || data.h1}
              </li>
            </ol>
          </nav>
        )}

        {/* 3. H1 + 1-line subtitle */}
        <div className="mb-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2A4A]">
            {data.h1}
          </h1>
          <p className="text-sm sm:text-base text-[#334155] mt-1">{data.subtitle}</p>
        </div>

        {/* Main 1024+ Desktop Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <article className="lg:col-span-8 space-y-8 min-w-0">
            {/* 4. Calculator (Hero) */}
            {calculator}

            {/* AdSense-ready reserved slot below calculator result (zero CLS) */}
            <div className="ad-slot-reserved no-print" aria-hidden="true">
              <span>Reserved Sponsor Slot (90px min-height — zero layout shift)</span>
            </div>

            {data.hasLabourLawDisclaimer && (
              <div className="rounded-xl border border-[#F2A007]/50 bg-[#FEF5E3] px-4 py-3 text-sm text-[#78350F]">
                <strong>Notice:</strong> General information, not legal or tax advice. Check federal, state, and employer rules for your specific situation.
              </div>
            )}

            {/* 5. Quick Answer (40-60 words) */}
            <section className="rounded-2xl bg-[#E6F4F5] border border-[#0E7C86]/25 p-5">
              <h2 className="text-base font-bold text-[#0B2A4A] mb-1.5">Quick Answer</h2>
              <p className="text-sm sm:text-base text-[#0F172A] leading-relaxed">{data.quickAnswer}</p>
            </section>

            {/* 6. How to use (3 steps) + illustration */}
            <section>
              <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">
                How to Use the {data.breadcrumbLabel || 'Time Sheet'} Calculator
              </h2>
              <ol className="list-decimal pl-5 space-y-2 text-[#1E293B]">
                {data.howToSteps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs text-[#475569]">
                Accepted time formats: <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">9</code>,{' '}
                <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">930</code>,{' '}
                <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">9:30</code>,{' '}
                <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">5:30p</code>,{' '}
                <code className="bg-white px-1.5 py-0.5 rounded border border-[#E2E8F0]">17:30</code>.
              </p>
              <SectionIllustration
                kind="howto"
                alt={`Step-by-step diagram showing how to enter times in the ${data.h1}`}
              />
            </section>

            {/* 7. Formula + worked examples + table + illustration */}
            <section>
              <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">
                Formula and Worked Examples
              </h2>
              <div className="rounded-xl bg-[#0B2A4A] text-slate-100 p-4 font-mono text-xs sm:text-sm space-y-1 mb-4 overflow-x-auto">
                {data.formulas.map((f, i) => (
                  <div key={i}>{f}</div>
                ))}
              </div>
              <p className="text-[#1E293B] mb-3">{data.workedExampleIntro}</p>
              <div className="overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white">
                <table className="w-full text-left text-sm border-collapse">
                  <thead className="bg-[#EEF3F8] text-[#0B2A4A]">
                    <tr>
                      {data.workedExampleTable.headers.map((h) => (
                        <th key={h} className="px-3.5 py-2.5 font-semibold border-b border-[#CBD5E1]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.workedExampleTable.rows.map((row, idx) => (
                      <tr key={idx} className="border-b border-[#E2E8F0] last:border-b-0">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3.5 py-2.5 text-[#1E293B]">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-[#334155]">{data.workedExampleSummary}</p>
              <SectionIllustration
                kind="formula"
                alt={`Formula breakdown and worked time calculation example for ${data.h1}`}
              />
            </section>

            {/* 8. Topic Sections */}
            {data.topicSections.map((sec, idx) => (
              <section key={idx}>
                <h2 className="text-xl font-bold text-[#0B2A4A] mb-2.5">{sec.heading}</h2>
                <div className="space-y-2.5 text-[#1E293B]">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
                {sec.table && (
                  <div className="mt-3 overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead className="bg-[#EEF3F8] text-[#0B2A4A]">
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-3.5 py-2.5 font-semibold border-b border-[#CBD5E1]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="border-b border-[#E2E8F0] last:border-b-0">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-3.5 py-2.5 text-[#1E293B]">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {sec.externalSource && (
                  <p className="mt-2.5 text-xs text-[#475569]">
                    Official source:{' '}
                    <a
                      href={sec.externalSource.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0E7C86] underline"
                    >
                      {sec.externalSource.label}
                    </a>
                  </p>
                )}
                {sec.illustration && (
                  <SectionIllustration
                    kind={sec.illustration}
                    alt={`${sec.heading} visual guide`}
                  />
                )}
              </section>
            ))}

            {/* 9. Use Cases */}
            <section>
              <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">Common Use Cases</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {data.useCases.map((uc, idx) => (
                  <div key={idx} className="rounded-xl bg-white border border-[#CBD5E1] p-4">
                    <h3 className="font-bold text-[#0B2A4A] text-base mb-1">{uc.title}</h3>
                    <p className="text-sm text-[#334155] mb-2">{uc.description}</p>
                    <Link href={uc.href} className="text-sm font-semibold text-[#0E7C86] hover:underline">
                      {uc.linkLabel} &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* 10. Common Mistakes */}
            {data.commonMistakes.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">Common Mistakes to Avoid</h2>
                <ul className="list-disc pl-5 space-y-2 text-[#1E293B]">
                  {data.commonMistakes.map((m, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {m}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 11. FAQ (5 questions, visible HTML matching FAQPage schema word-for-word) */}
            <section>
              <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {data.faqs.map((faq, idx) => (
                  <div key={idx} className="rounded-xl bg-white border border-[#CBD5E1] p-4">
                    <h3 className="font-bold text-[#0B2A4A] text-base">{faq.question}</h3>
                    <p className="text-sm text-[#334155] mt-1.5 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
              <SectionIllustration
                kind="faq"
                alt={`Frequently asked questions about ${data.h1}`}
              />
            </section>

            {extraBottomSection}

            {/* 12. Related Calculators + Related Blogs */}
            <section className="rounded-2xl bg-white border border-[#CBD5E1] p-5">
              <h2 className="text-lg font-bold text-[#0B2A4A] mb-3">Related Calculators &amp; Guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                    Related Calculators
                  </p>
                  <ul className="space-y-1.5 text-sm">
                    {data.relatedTools.map((t) => (
                      <li key={t.href}>
                        <Link href={t.href} className="font-medium text-[#0E7C86] hover:underline">
                          {t.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                    Helpful Guides
                  </p>
                  <ul className="space-y-1.5 text-sm">
                    {data.relatedBlogs.map((b) => (
                      <li key={b.href}>
                        <Link href={b.href} className="font-medium text-[#0E7C86] hover:underline">
                          {b.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 13. Author / Reviewer + Last Updated */}
            <div className="text-xs text-[#475569] pt-2 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
              <p>
                Reviewed by <strong>TimeSheet Calculator Team</strong> &middot;{' '}
                <Link href="/editorial-policy/" className="underline hover:text-[#0E7C86]">
                  Editorial Policy
                </Link>
              </p>
              <p>Last updated: {data.lastUpdated || 'December 29, 2026'}</p>
            </div>
          </article>

          {/* Desktop-only Sidebar (1024+) */}
          <aside className="hidden lg:block lg:col-span-4 space-y-5 sticky top-6 no-print">
            <div className="rounded-2xl bg-white border border-[#CBD5E1] p-5">
              <p className="text-sm font-bold text-[#0B2A4A] mb-3">Popular Time Calculators</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/" className="text-[#0E7C86] hover:underline font-medium">
                    Free Time Sheet Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/overtime-calculator/" className="text-[#0E7C86] hover:underline font-medium">
                    Overtime Calculator (1.5x / 2x)
                  </Link>
                </li>
                <li>
                  <Link href="/clock-out-calculator/" className="text-[#0E7C86] hover:underline font-medium">
                    Clock Out Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/timesheet-calculator-with-lunch/" className="text-[#0E7C86] hover:underline font-medium">
                    Timesheet with Lunch Break
                  </Link>
                </li>
                <li>
                  <Link href="/biweekly-timesheet-calculator/" className="text-[#0E7C86] hover:underline font-medium">
                    Biweekly Timesheet (2 Weeks)
                  </Link>
                </li>
                <li>
                  <Link href="/decimal-hours-calculator/" className="text-[#0E7C86] hover:underline font-medium">
                    Decimal Hours Converter
                  </Link>
                </li>
                <li>
                  <Link href="/payroll-hours-calculator/" className="text-[#0E7C86] hover:underline font-medium">
                    Payroll Hours Calculator
                  </Link>
                </li>
              </ul>
              <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
                <Link href="/calculators/" className="text-xs font-bold text-[#0B2A4A] hover:text-[#0E7C86]">
                  View all 19 calculators &rarr;
                </Link>
              </div>
            </div>

            <div className="ad-slot-reserved ad-slot-sidebar" aria-hidden="true">
              <span>Reserved Desktop Sidebar Slot</span>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
