import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Privacy Policy | TimeSheet Calculator',
  description: 'Privacy Policy for TimeSheet Calculator: browser-only localStorage, zero server upload of timesheets, analytics, and cookie/advertising disclosures.',
  alternates: { canonical: '/privacy-policy/' },
};

export default function PrivacyPolicyPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${SITE_URL}/privacy-policy/` },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569]">
        <ol className="flex items-center gap-1.5">
          <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[#0B2A4A]">Privacy Policy</li>
        </ol>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">Privacy Policy</h1>
      <p className="text-xs text-[#475569]">Last updated: December 29, 2026</p>

      <div className="rounded-2xl bg-white border border-[#CBD5E1] p-6 space-y-4 text-[#1E293B] leading-relaxed">
        <h2 className="text-lg font-bold text-[#0B2A4A]">1. Your Timesheet Data Stays in Your Browser</h2>
        <p>
          All time calculations run locally in your browser. Clock-in times, clock-out times, breaks, employee names, and hourly rates are stored only in your browser&apos;s <code className="bg-[#F6F9FC] px-1 rounded">localStorage</code> for convenience and are never uploaded to our servers.
        </p>

        <h2 className="text-lg font-bold text-[#0B2A4A]">2. Analytics &amp; Usage Events</h2>
        <p>
          When enabled by the site owner, privacy-safe analytics (such as Google Analytics 4) record aggregate page views and basic interaction events (e.g., <code className="bg-[#F6F9FC] px-1 rounded">calculator_used</code>, <code className="bg-[#F6F9FC] px-1 rounded">print_timesheet</code>, <code className="bg-[#F6F9FC] px-1 rounded">download_csv</code>, <code className="bg-[#F6F9FC] px-1 rounded">copy_results</code>) with page path and calculator ID only — never entered times, rates, or names.
        </p>

        <h2 className="text-lg font-bold text-[#0B2A4A]">3. Cookies &amp; Advertising (EEA/UK Consent)</h2>
        <p>
          If third-party advertising (such as Google AdSense) is enabled after launch, vendors may use cookies to serve and measure ads. Visitors in the EEA and UK will be shown a consent choice before non-essential cookies are set, and no cookie banner will cover the calculator controls.
        </p>
      </div>
    </div>
  );
}
