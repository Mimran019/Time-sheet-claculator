import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_BLOG_POSTS } from '@/data/blogs';
import { buildItemListSchema, SITE_URL } from '@/lib/schema';
import { FaqAccordion } from '@/components/FaqAccordion';

export const metadata: Metadata = {
  title: 'Time Sheet & Payroll Guides | TimeSheet Calculator Blog',
  description:
    '20 practical guides on calculating timesheet hours, Excel & Google Sheets templates, overtime rules, 7-minute rounding, decimal hours, and payroll.',
  alternates: { canonical: '/blog/' },
};

const CATEGORIES = ['Guides', 'Overtime', 'Payroll', 'Excel'] as const;

const BLOG_INDEX_FAQS = [
  {
    question: 'Are these timesheet guides free to use?',
    answer: 'Yes. Every guide, chart, and calculator on TimeSheet Calculator is free with no sign-up required.',
  },
  {
    question: 'Where can I download the free Excel timesheet template?',
    answer: 'Open our Time Sheet Calculator in Excel & Google Sheets guide to download the ready-to-use .xlsx template with overnight and overtime formulas.',
  },
  {
    question: 'Are the overtime and break articles legal advice?',
    answer: 'No. They provide general information based on public US Department of Labor and state sources; verify rules with your employer or counsel.',
  },
];

export default function BlogHubPage() {
  const schema = buildItemListSchema({
    name: 'TimeSheet Calculator Blog — Guides, Overtime, Payroll & Excel',
    url: `${SITE_URL}/blog/`,
    items: ALL_BLOG_POSTS.map((p) => ({
      name: p.title,
      url: `${SITE_URL}/blog/${p.slug}/`,
    })),
    faqs: BLOG_INDEX_FAQS,
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Blog', url: `${SITE_URL}/blog/` },
    ],
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-pattern-graph border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569] mb-3">
              <ol className="flex items-center gap-1.5">
                <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-semibold text-[#0B2A4A]">Blog</li>
              </ol>
            </nav>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A] dark:text-white">
              Time Sheet, Overtime &amp; Payroll Guides
            </h1>
            <p className="text-[#334155] dark:text-slate-200 mt-1">
              Step-by-step formulas, Excel &amp; Google Sheets templates, and US overtime and break explanations.
            </p>
          </div>

        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">

        {/* Posts grouped by category */}
        {CATEGORIES.map((cat) => {
          const posts = ALL_BLOG_POSTS.filter((p) => p.category === cat);
          if (posts.length === 0) return null;
          return (
            <section key={cat}>
              <h2 className="text-xl font-bold text-[#0B2A4A] dark:text-white mb-3 pb-2 border-b border-[#E2E8F0] dark:border-[#334155]">
                {cat}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {posts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}/`}
                    className="block rounded-xl bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] overflow-hidden hover:border-[#0E7C86] card-elevated"
                  >
                    <img
                      src={`/images/blog/${post.slug}.svg`}
                      alt={`${post.title}: ${post.directAnswer}`}
                      width={1200}
                      height={630}
                      loading="lazy"
                      className="w-full h-36 object-cover border-b border-[#E2E8F0] dark:border-[#334155]"
                    />
                    <div className="p-4">
                      <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#E6F4F5] text-[#0E7C86] mb-2">
                        {post.category}
                      </span>
                      <h3 className="font-bold text-[#0B2A4A] dark:text-white text-base leading-snug">{post.title}</h3>
                      <p className="text-xs text-[#475569] dark:text-slate-300 mt-1.5 line-clamp-2">{post.directAnswer}</p>
                      <p className="text-xs text-[#475569] dark:text-slate-300 mt-2">
                        <time dateTime={post.datePublished}>{post.datePublished}</time>
                        {' · '}By TimeSheet Calculator Team
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {/* Blog Index FAQ */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#0B2A4A] dark:text-white">Frequently Asked Questions</h2>
          <FaqAccordion faqs={BLOG_INDEX_FAQS} />
        </section>
      </div>
    </>
  );
}
