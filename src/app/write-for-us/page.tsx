import type { Metadata } from 'next';
import Link from 'next/link';
import { buildOrganizationNode, SITE_URL } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Write for Us | TimeSheet Calculator',
  description:
    'Contribute practical guides on timesheets, payroll math, overtime compliance, Excel templates, and workforce time tracking to TimeSheet Calculator.',
  alternates: { canonical: '/write-for-us/' },
};

export default function WriteForUsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Write for Us', item: `${SITE_URL}/write-for-us/` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="bg-pattern-graph border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569] mb-3">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[#0B2A4A]">Write for Us</li>
            </ol>
          </nav>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">
            Write for Us — Contribute to TimeSheet Calculator
          </h1>
          <p className="text-[#334155] mt-1.5">
            Share practical, fact-checked guides on payroll calculations, time tracking, Excel/Google Sheets formulas, and workplace scheduling.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <section className="rounded-2xl bg-white border border-[#CBD5E1] p-6 card-elevated space-y-3">
          <h2 className="text-xl font-bold text-[#0B2A4A]">Topics We Accept</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-[#1E293B]">
            <li>Step-by-step payroll and decimal-hours guides with worked numerical examples</li>
            <li>Excel and Google Sheets timesheet formulas and downloadable templates</li>
            <li>US federal and state overtime, meal break, and recordkeeping explainers (citing official DOL / eCFR / state sources)</li>
            <li>Freelance billable-hours workflows and small-business payroll checklists</li>
          </ul>
        </section>

        <section className="rounded-2xl bg-white border border-[#CBD5E1] p-6 card-elevated space-y-3">
          <h2 className="text-xl font-bold text-[#0B2A4A]">Editorial Standards</h2>
          <p className="text-[#1E293B] leading-relaxed">
            Every article must be original, 900–1,600 words, free of competitor brand promotion, and include verifiable calculations and official references. See our{' '}
            <Link href="/editorial-policy/" className="text-[#0E7C86] underline font-medium">
              Editorial Policy
            </Link>{' '}
            and{' '}
            <Link href="/blog/" className="text-[#0E7C86] underline font-medium">
              existing guides
            </Link>.
          </p>
        </section>

        <section className="rounded-2xl bg-gradient-to-br from-[#E6F4F5] to-[#F0F9FF] dark:from-[#13333A] dark:to-[#162033] border border-[#0E7C86]/30 p-6 card-elevated">
          <h2 className="text-xl font-bold text-[#0B2A4A] mb-2">How to Pitch &amp; Contact</h2>
          <p className="text-[#1E293B] mb-4">
            Send your topic outline, 2–3 sample links, and a short bio directly to our editorial inbox:
          </p>
          <a
            href="mailto:imran6566019@gmail.com?subject=Write%20for%20Us%20-%20TimeSheet%20Calculator"
            className="inline-flex items-center px-5 py-3 rounded-lg text-sm font-semibold bg-[#0B2A4A] text-white hover:bg-[#0E7C86] transition-colors tap-target"
          >
            Email imran6566019@gmail.com &rarr;
          </a>
        </section>
      </div>
    </>
  );
}
