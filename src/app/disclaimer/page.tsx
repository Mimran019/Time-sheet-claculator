import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Disclaimer | TimeSheet Calculator',
  description: 'Disclaimer: TimeSheet Calculator provides gross pay and hours estimates only, not legal, tax, or accounting advice.',
  alternates: { canonical: '/disclaimer/' },
};

export default function DisclaimerPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Disclaimer', item: `${SITE_URL}/disclaimer/` },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569]">
        <ol className="flex items-center gap-1.5">
          <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[#0B2A4A]">Disclaimer</li>
        </ol>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">Disclaimer</h1>
      <p className="text-xs text-[#475569]">Last updated: December 29, 2026</p>

      <div className="rounded-2xl bg-white border border-[#CBD5E1] p-6 space-y-4 text-[#1E293B] leading-relaxed">
        <p>
          <strong>Estimates Only — Not Legal or Tax Advice:</strong> All calculators and guides on TimeSheet Calculator provide general estimates of worked hours, overtime, PTO accrual, and gross pay before taxes or deductions.
        </p>
        <p>
          Federal, state, local, and collective-bargaining rules vary. Always consult official sources (such as the US Department of Labor or your state labor agency) or a qualified professional for binding advice.
        </p>
      </div>
    </div>
  );
}
