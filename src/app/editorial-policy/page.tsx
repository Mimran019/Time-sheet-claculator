import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Editorial Policy | TimeSheet Calculator',
  description: 'How TimeSheet Calculator writes, sources, verifies formulas, and updates labour-rule and payroll content.',
  alternates: { canonical: '/editorial-policy/' },
};

export default function EditorialPolicyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Editorial Policy', item: `${SITE_URL}/editorial-policy/` },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569]">
        <ol className="flex items-center gap-1.5">
          <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[#0B2A4A]">Editorial Policy</li>
        </ol>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">Editorial Policy</h1>
      <p className="text-xs text-[#475569]">Last updated: December 29, 2026</p>

      <div className="rounded-2xl bg-white border border-[#CBD5E1] p-6 space-y-4 text-[#1E293B] leading-relaxed">
        <h2 className="text-lg font-bold text-[#0B2A4A]">1. Sourcing &amp; Verification</h2>
        <p>
          Every formula and worked example is tested against automated QA cases before publication. Labour-rule explanations link directly to authoritative government sources (DOL Fact Sheets, eCFR 29 CFR 785.48, California DIR) and carry clear non-legal-advice notices.
        </p>

        <h2 className="text-lg font-bold text-[#0B2A4A]">2. Honest Dates &amp; Corrections</h2>
        <p>
          We never auto-update &ldquo;last updated&rdquo; dates to look fresh. Dates are updated only when content or formulas are materially reviewed or corrected.
        </p>
      </div>
    </div>
  );
}
