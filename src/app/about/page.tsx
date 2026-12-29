import type { Metadata } from 'next';
import Link from 'next/link';
import { buildOrganizationNode, SITE_URL } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'About TimeSheet Calculator',
  description: 'Learn who builds TimeSheet Calculator, how our browser-only calculators work, and our commitment to accurate time and payroll math.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about/` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569]">
          <ol className="flex items-center gap-1.5">
            <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-[#0B2A4A]">About</li>
          </ol>
        </nav>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">About TimeSheet Calculator</h1>
        <p className="text-[#1E293B] leading-relaxed">
          TimeSheet Calculator (timesheetcalculator.site) is built by the <strong>TimeSheet Calculator Team</strong> to give hourly employees, small business owners, bookkeepers, and freelancers fast, accurate, privacy-first time and pay calculators with zero sign-up walls.
        </p>

        <section className="rounded-2xl bg-white border border-[#CBD5E1] p-5 space-y-3">
          <h2 className="text-xl font-bold text-[#0B2A4A]">How Our Calculators Work</h2>
          <p className="text-[#1E293B] leading-relaxed">
            Every calculation runs locally in your browser using integer-minute arithmetic so daily and weekly totals never drift from premature rounding. Your entered clock-in times, breaks, and hourly rates are never sent to a server.
          </p>
          <p className="text-[#1E293B] leading-relaxed">
            We cite official public sources — including the US Department of Labor (DOL), eCFR (29 CFR 785.48), and California DIR — wherever labour rules are discussed. See our{' '}
            <Link href="/editorial-policy/" className="text-[#0E7C86] underline font-medium">Editorial Policy</Link> for full details.
          </p>
        </section>
      </div>
    </>
  );
}
