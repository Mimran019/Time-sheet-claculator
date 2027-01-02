import React from 'react';
import Link from 'next/link';
import { BreadcrumbItem, buildToolPageSchema, FaqItem, SITE_URL } from '@/lib/schema';
import { SectionIllustration } from './Illustrations';
import { FaqAccordion } from './FaqAccordion';
import { EmbedWidgetSnippet } from './EmbedWidgetSnippet';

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
  slug: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  breadcrumbLabel?: string;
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
  lastReviewed?: string;
}

interface ToolPageTemplateProps {
  data: ToolPageData;
  calculator: React.ReactNode;
  extraBottomSection?: React.ReactNode;
}

const TIME_ENTRY_SLUGS = new Set([
  '/',
  '/overtime-calculator/',
  '/time-and-a-half-calculator/',
  '/clock-out-calculator/',
  '/timesheet-calculator-with-lunch/',
  '/30-minute-lunch-break-calculator/',
  '/time-clock-calculator/',
  '/hours-worked-calculator/',
  '/work-hours-calculator/',
  '/biweekly-timesheet-calculator/',
  '/weekly-hours-calculator/',
  '/time-card-calculator/',
  '/hours-between-times/',
  '/military-time-calculator/',
]);

const LABOR_SOURCES: Record<string, { label: string; href: string }> = {
  '/': {
    label: 'U.S. Department of Labor Fact Sheet #23: Overtime Pay',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay',
  },
  '/overtime-calculator/': {
    label: 'U.S. Department of Labor Fact Sheet #23: Overtime Pay',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay',
  },
  '/time-and-a-half-calculator/': {
    label: 'U.S. Department of Labor Fact Sheet #23: Overtime Pay',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay',
  },
  '/timesheet-calculator-with-lunch/': {
    label: 'U.S. Department of Labor Fact Sheet #22: Hours Worked',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked',
  },
  '/30-minute-lunch-break-calculator/': {
    label: 'U.S. Department of Labor Fact Sheet #22: Hours Worked',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked',
  },
  '/time-clock-calculator/': {
    label: '29 CFR § 785.48(b): Time clocks and rounding',
    href: 'https://www.ecfr.gov/current/title-29/subtitle-B/chapter-V/subchapter-B/part-785/section-785.48',
  },
  '/time-off-calculator/': {
    label: 'U.S. Department of Labor: Vacation Leave',
    href: 'https://www.dol.gov/general/topic/workhours/vacation_leave',
  },
  '/work-hours-calculator/': {
    label: 'U.S. Department of Labor Fact Sheet #22: Hours Worked',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked',
  },
  '/hours-worked-calculator/': {
    label: 'U.S. Department of Labor Fact Sheet #22: Hours Worked',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/22-flsa-hours-worked',
  },
  '/weekly-hours-calculator/': {
    label: 'U.S. Department of Labor Fact Sheet #23: Overtime Pay',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay',
  },
  '/biweekly-timesheet-calculator/': {
    label: 'U.S. Department of Labor Fact Sheet #23: Overtime Pay',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay',
  },
  '/time-card-calculator/': {
    label: 'U.S. Department of Labor Fact Sheet #21: Recordkeeping',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping',
  },
  '/payroll-hours-calculator/': {
    label: 'U.S. Department of Labor Fact Sheet #23: Overtime Pay',
    href: 'https://www.dol.gov/agencies/whd/fact-sheets/23-flsa-overtime-pay',
  },
};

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

  const labelName = data.breadcrumbLabel || 'Time Sheet';
  const shouldShowLaborNotice = data.hasLabourLawDisclaimer || Boolean(LABOR_SOURCES[data.slug]);
  const benefitPoints = [
    { title: 'The result you need', description: data.quickAnswer },
    { title: 'A practical workflow', description: data.howToSteps[0] },
    {
      title: 'A useful next step',
      description: data.useCases[0]?.description || data.workedExampleSummary,
    },
  ];
  const laborSource = LABOR_SOURCES[data.slug];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* 1. HERO SECTION with Pattern Graph Background */}
      <section className="bg-pattern-graph border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div className="max-w-6xl mx-auto px-4 py-5 sm:py-8">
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

          <div className="mb-5 flex flex-col min-[768px]:flex-row min-[768px]:items-center justify-between gap-3">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B2A4A] leading-tight">
                {data.h1}
              </h1>
              <p className="text-base sm:text-lg text-[#334155] mt-2 max-w-3xl">{data.subtitle}</p>
            </div>
            {/* Compact Hero Illustration visible in first screen on mobile/tablet */}
            <div className="hidden min-[768px]:block lg:hidden shrink-0 w-44 mx-auto overflow-hidden rounded-xl border border-[#CBD5E1] dark:border-[#334155] shadow-sm">
              <img
                src="/images/time-sheet-calculator-hero-final.webp"
                alt="Employee clocking in with a weekly time sheet, smiling clock and calendar illustration"
                width={1200}
                height={900}
                fetchPriority="high"
                className="w-full h-auto block object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 min-w-0">
              {calculator}
            </div>

            {/* Desktop Sidebar (1024+) inside Hero/Top */}
            <aside className="hidden lg:block lg:col-span-4 space-y-5 no-print">
              {/* Hero Illustration beside calculator on desktop (edge-to-edge, zero padding) */}
              <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] dark:border-[#334155] shadow-md hero-float-card">
                <img
                  src="/images/time-sheet-calculator-hero-final.webp"
                  alt="Employee clocking in with a weekly time sheet, smiling clock and calendar illustration"
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  className="w-full h-auto block object-cover hero-float-img"
                />
              </div>

              <div className="rounded-2xl bg-white border border-[#CBD5E1] p-5 card-elevated">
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
                    <Link href="/military-time-calculator/" className="text-[#0E7C86] hover:underline font-medium">
                      Military Time Calculator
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
            </aside>
          </div>
        </div>
      </section>

      {data.slug === '/' && <EmbedWidgetSnippet title="Time Sheet Calculator" path="/embed/time-sheet/" />}
      {data.slug === '/time-card-calculator/' && <EmbedWidgetSnippet title="Time Card Calculator" path="/embed/time-card/" />}
      {data.slug === '/weekly-hours-calculator/' && <EmbedWidgetSnippet title="Weekly Hours Calculator" path="/embed/weekly-hours/" />}

      {/* Main Content Body */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <article className="max-w-4xl space-y-10 min-w-0">

          {shouldShowLaborNotice && (
            <div className="rounded-xl border border-[#F2A007]/50 bg-[#FEF5E3] px-4 py-3 text-sm text-[#78350F]">
              <strong>Notice:</strong> General information, not legal or tax advice. Check federal, state, and employer rules for your specific situation.
              {laborSource && (
                <p className="mt-1">
                  Official source:{' '}
                  <a href={laborSource.href} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                    {laborSource.label}
                  </a>
                </p>
              )}
            </div>
          )}

          {/* 2. OVERVIEW + 3. BENEFITS */}
          <section className="space-y-4">
            <div className="rounded-2xl bg-gradient-to-br from-[#E6F4F5] to-[#F0F9FF] dark:from-[#13333A] dark:to-[#162033] border border-[#0E7C86]/25 p-5 sm:p-6 card-elevated">
              <h2 className="text-lg font-bold text-[#0B2A4A] mb-2">Overview</h2>
              <p className="text-sm sm:text-base text-[#0F172A] leading-relaxed">{data.quickAnswer}</p>
            </div>

            <div className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 card-elevated">
              <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">Why Use This {labelName} Calculator?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                {benefitPoints.map((benefit) => (
                  <div key={benefit.title} className="p-3.5 rounded-xl bg-[#F6F9FC] border border-[#E2E8F0]">
                    <p className="font-bold text-[#0E7C86] mb-1">{benefit.title}</p>
                    <p className="text-[#334155]">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. GUIDE */}
          <section className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 card-elevated">
            <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">
              Step-by-Step Guide: How to Use the {labelName} Calculator
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-7">
                <ol className="list-decimal pl-5 space-y-2.5 text-[#1E293B]">
                  {data.howToSteps.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
                {TIME_ENTRY_SLUGS.has(data.slug) && (
                  <p className="mt-3 text-xs text-[#475569]">
                    Accepted formats: <code className="bg-[#F6F9FC] px-1.5 py-0.5 rounded border border-[#E2E8F0]">9</code>,{' '}
                    <code className="bg-[#F6F9FC] px-1.5 py-0.5 rounded border border-[#E2E8F0]">930</code>,{' '}
                    <code className="bg-[#F6F9FC] px-1.5 py-0.5 rounded border border-[#E2E8F0]">9:30</code>,{' '}
                    <code className="bg-[#F6F9FC] px-1.5 py-0.5 rounded border border-[#E2E8F0]">5:30p</code>,{' '}
                    <code className="bg-[#F6F9FC] px-1.5 py-0.5 rounded border border-[#E2E8F0]">17:30</code>.
                  </p>
                )}
              </div>
              <div className="md:col-span-5 flex justify-center">
                <SectionIllustration
                  kind="howto"
                  alt={`Step-by-step guide diagram for ${data.h1}`}
                />
              </div>
            </div>
          </section>

          {/* 5. FORMULA */}
          <section className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 card-elevated space-y-4">
            <h2 className="text-xl font-bold text-[#0B2A4A]">Formula</h2>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-7 rounded-xl bg-[#0B2A4A] text-slate-100 p-4 font-mono text-xs sm:text-sm space-y-1.5 overflow-x-auto">
                {data.formulas.map((f, i) => (
                  <div key={i}>{f}</div>
                ))}
              </div>
              <div className="md:col-span-5 flex justify-center">
                <SectionIllustration
                  kind="formula"
                  alt={`Formula breakdown diagram for ${data.h1}`}
                />
              </div>
            </div>
          </section>

          {/* 7. EXAMPLES */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#0B2A4A]">Worked Examples</h2>
            <p className="text-[#1E293B]">{data.workedExampleIntro}</p>
            <div className="overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white card-elevated">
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
            <p className="text-sm text-[#334155]">{data.workedExampleSummary}</p>
          </section>

          {/* 8. ACCURACY */}
          <section className="rounded-2xl bg-[#F0FDF4] dark:bg-[#0F291E] border border-[#15803D]/25 p-5 sm:p-6">
            <h2 className="text-lg font-bold text-[#0B2A4A] mb-1.5">Calculation Accuracy</h2>
            <p className="text-sm text-[#1E293B] leading-relaxed">
              {data.formulas[0]
                ? `This page applies its stated calculation rule: ${data.formulas[0]}.`
                : data.workedExampleSummary}
            </p>
          </section>

          {/* 9. DETAILS (Topic Sections) */}
          {data.topicSections.map((sec, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-xl font-bold text-[#0B2A4A]">{sec.heading}</h2>
              <div className="space-y-2.5 text-[#1E293B]">
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              {sec.table && (
                <div className="overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white card-elevated">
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
                <p className="text-xs text-[#475569]">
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

          {/* 10. RELATIONSHIPS */}
          {/* 11. APPLICATIONS (Use Cases) */}
          {data.useCases.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">Practical Applications</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.useCases.map((uc, idx) => (
                  <div key={idx} className="rounded-xl bg-white border border-[#CBD5E1] p-4 card-elevated">
                    <h3 className="font-bold text-[#0B2A4A] text-base mb-1">{uc.title}</h3>
                    <p className="text-sm text-[#334155] mb-2.5">{uc.description}</p>
                    <Link href={uc.href} className="inline-flex items-center text-sm font-semibold text-[#0E7C86] hover:underline">
                      {uc.linkLabel} &rarr;
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Common Mistakes */}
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

          {/* 12. MORE CALCULATORS & RELATED GUIDES */}
          {(data.relatedTools.length > 0 || data.relatedBlogs.length > 0) && (
            <section className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 card-elevated">
              <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">More Calculators &amp; Helpful Guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {data.relatedTools.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                      Related Calculators
                    </p>
                    <ul className="space-y-2 text-sm">
                      {data.relatedTools.map((t) => (
                        <li key={t.href}>
                          <Link href={t.href} className="font-semibold text-[#0E7C86] hover:underline">
                            {t.label} &rarr;
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {data.relatedBlogs.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                      Related Guides
                    </p>
                    <ul className="space-y-2 text-sm">
                      {data.relatedBlogs.map((b) => (
                        <li key={b.href}>
                          <Link href={b.href} className="font-semibold text-[#0E7C86] hover:underline">
                            {b.label} &rarr;
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {extraBottomSection}

          {/* 13. FAQ's (closed accordion by default, matching FAQPage schema word-for-word) */}
          {data.faqs.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">Frequently Asked Questions</h2>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                <div className="md:col-span-8">
                  <FaqAccordion faqs={data.faqs} />
                </div>
                <div className="md:col-span-4 flex justify-center">
                  <SectionIllustration
                    kind="faq"
                    alt={`Frequently asked questions about ${data.h1}`}
                  />
                </div>
              </div>
            </section>
          )}

          {/* 14. SECURITY */}
          <section className="rounded-2xl bg-white border border-[#CBD5E1] p-5 sm:p-6 card-elevated">
            <h2 className="text-lg font-bold text-[#0B2A4A] mb-1.5">Security &amp; Browser Privacy</h2>
            <p className="text-sm text-[#334155] leading-relaxed">
              Your timesheet entries, break durations, and hourly rates stay inside your browser&apos;s <code className="bg-[#F6F9FC] px-1 rounded">localStorage</code> and are never uploaded to any server. Share links encode only your time values in the URL <code className="bg-[#F6F9FC] px-1 rounded">#</code> fragment — never employee names. Read our{' '}
              <Link href="/privacy-policy/" className="text-[#0E7C86] underline font-medium">Privacy Policy</Link>.
            </p>
          </section>

          {/* 15. GET IN TOUCH */}
          <section className="rounded-2xl bg-pattern-graph border border-[#0E7C86]/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#0B2A4A]">Get in Touch</h2>
              <p className="text-sm text-[#334155] mt-1">
                Have a question, feature request, or bug report? Reach our team anytime.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                href="/contact/"
                className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#0B2A4A] text-white hover:bg-[#0E7C86] transition-colors tap-target inline-flex items-center"
              >
                Contact Us
              </Link>
              <Link
                href="/calculators/"
                className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#0E7C86] text-white hover:bg-[#0B656D] transition-colors tap-target inline-flex items-center"
              >
                All Calculators
              </Link>
            </div>
          </section>

          {/* Author / Reviewer + Last Updated */}
          <div className="text-xs text-[#475569] pt-2 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
            <p>
              Reviewed by <strong>TimeSheet Calculator Team</strong> &middot;{' '}
              <Link href="/editorial-policy/" className="underline hover:text-[#0E7C86]">
                Editorial Policy
              </Link>
            </p>
            <p>Last reviewed: {data.lastReviewed || 'January 2, 2027'}</p>
          </div>
        </article>
      </div>
    </>
  );
}
