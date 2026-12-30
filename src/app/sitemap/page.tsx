import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_BLOG_POSTS } from '@/data/blogs';
import { buildItemListSchema, SITE_URL } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'HTML Sitemap | TimeSheet Calculator',
  description: 'Complete HTML sitemap of all 48 pages on TimeSheet Calculator: 19 calculators, blog hub, 20 guides, and trust pages.',
  alternates: { canonical: '/sitemap/' },
};

const CALCULATOR_PAGES = [
  { href: '/', name: 'Free Time Sheet Calculator (Home)' },
  { href: '/calculators/', name: 'All Calculators Hub' },
  { href: '/overtime-calculator/', name: 'Overtime Calculator' },
  { href: '/time-and-a-half-calculator/', name: 'Time and a Half Calculator' },
  { href: '/clock-out-calculator/', name: 'Clock Out Calculator' },
  { href: '/timesheet-calculator-with-lunch/', name: 'Timesheet Calculator with Lunch' },
  { href: '/30-minute-lunch-break-calculator/', name: '30-Minute Lunch Break Calculator' },
  { href: '/time-clock-calculator/', name: 'Free Time Clock Calculator' },
  { href: '/time-off-calculator/', name: 'Time Off (PTO) Calculator' },
  { href: '/hours-worked-calculator/', name: 'Hours Worked Calculator' },
  { href: '/work-hours-calculator/', name: 'Work Hours Calculator' },
  { href: '/biweekly-timesheet-calculator/', name: 'Biweekly Timesheet Calculator' },
  { href: '/weekly-hours-calculator/', name: 'Weekly Hours Calculator' },
  { href: '/time-card-calculator/', name: 'Time Card Calculator' },
  { href: '/decimal-hours-calculator/', name: 'Decimal Hours Calculator' },
  { href: '/payroll-hours-calculator/', name: 'Payroll Hours Calculator' },
  { href: '/monthly-hours-calculator/', name: 'Monthly Work Hours Calculator' },
  { href: '/how-many-hours-in-two-weeks/', name: 'How Many Hours in Two Weeks?' },
  { href: '/hours-between-times/', name: 'Hours Between Two Times' },
  { href: '/military-time-calculator/', name: 'Military Time Calculator' },
];

const TRUST_PAGES = [
  { href: '/about/', name: 'About Us' },
  { href: '/contact/', name: 'Contact' },
  { href: '/write-for-us/', name: 'Write for Us' },
  { href: '/privacy-policy/', name: 'Privacy Policy' },
  { href: '/terms/', name: 'Terms of Use' },
  { href: '/disclaimer/', name: 'Disclaimer' },
  { href: '/editorial-policy/', name: 'Editorial Policy' },
];

export default function HtmlSitemapPage() {
  const allUrls = [
    ...CALCULATOR_PAGES.map((p) => ({ name: p.name, url: `${SITE_URL}${p.href}` })),
    { name: 'Blog Hub', url: `${SITE_URL}/blog/` },
    ...ALL_BLOG_POSTS.map((b) => ({ name: b.title, url: `${SITE_URL}/blog/${b.slug}/` })),
    ...TRUST_PAGES.map((t) => ({ name: t.name, url: `${SITE_URL}${t.href}` })),
  ];

  const schema = buildItemListSchema({
    name: 'TimeSheet Calculator HTML Sitemap',
    url: `${SITE_URL}/sitemap/`,
    items: allUrls,
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Sitemap', url: `${SITE_URL}/sitemap/` },
    ],
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569] mb-3">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[#0B2A4A]">Sitemap</li>
            </ol>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">HTML Sitemap</h1>
          <p className="text-[#334155] mt-1">All 49 indexable pages on TimeSheet Calculator.</p>
        </div>

        <section>
          <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">Calculators &amp; Hubs (20)</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {CALCULATOR_PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="text-[#0E7C86] hover:underline font-medium">{p.name}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">Blog &amp; Guides (21)</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <li>
              <Link href="/blog/" className="text-[#0B2A4A] font-bold hover:underline">Blog Index</Link>
            </li>
            {ALL_BLOG_POSTS.map((b) => (
              <li key={b.slug}>
                <Link href={`/blog/${b.slug}/`} className="text-[#0E7C86] hover:underline font-medium">{b.title}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">Company &amp; Trust (7)</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {TRUST_PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="text-[#0E7C86] hover:underline font-medium">{p.name}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl bg-white border border-[#CBD5E1] p-4">
          <h2 className="text-base font-bold text-[#0B2A4A] mb-2">For Crawlers</h2>
          <ul className="flex flex-wrap gap-4 text-sm">
            <li><a href="/sitemap.xml" className="text-[#0E7C86] underline font-medium">/sitemap.xml</a></li>
            <li><a href="/llms.txt" className="text-[#0E7C86] underline font-medium">/llms.txt</a></li>
            <li><a href="/robots.txt" className="text-[#0E7C86] underline font-medium">/robots.txt</a></li>
          </ul>
        </section>
      </div>
    </>
  );
}
