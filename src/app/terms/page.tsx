import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Terms of Use | TimeSheet Calculator',
  description: 'Terms of Use for TimeSheet Calculator (timesheetcalculator.site).',
  alternates: { canonical: '/terms/' },
};

export default function TermsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Terms of Use', item: `${SITE_URL}/terms/` },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569]">
        <ol className="flex items-center gap-1.5">
          <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[#0B2A4A]">Terms of Use</li>
        </ol>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">Terms of Use</h1>
      <p className="text-xs text-[#475569]">Last updated: December 29, 2026</p>

      <div className="rounded-2xl bg-white border border-[#CBD5E1] p-6 space-y-4 text-[#1E293B] leading-relaxed">
        <p>
          By using TimeSheet Calculator (timesheetcalculator.site), you agree that our calculators, charts, and downloadable templates are provided &ldquo;as is&rdquo; for informational and estimation purposes only.
        </p>
        <p>
          You are responsible for verifying all payroll totals, overtime thresholds, tax withholdings, and labour-law compliance with your employer, payroll provider, or qualified legal counsel before relying on any output.
        </p>
      </div>
    </div>
  );
}
