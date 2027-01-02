import React from 'react';
import Link from 'next/link';
import { buildBlogPostingSchema, FaqItem, SITE_URL } from '@/lib/schema';
import { SectionIllustration } from './Illustrations';
import { TimesheetCalculator } from './calculators/TimesheetCalculator';
import { FaqAccordion } from './FaqAccordion';

export type BlogCategory = 'Guides' | 'Overtime' | 'Payroll' | 'Excel';

export interface BlogSection {
  id: string;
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
}

export interface BlogPostData {
  slug: string; // e.g. "how-to-calculate-timesheet-hours"
  title: string;
  metaDescription: string;
  category: BlogCategory;
  directAnswer: string;
  targetToolHref: string;
  targetToolLabel: string;
  sections: BlogSection[];
  faqs: FaqItem[];
  relatedPosts: { slug: string; title: string }[];
  hasLabourLawDisclaimer?: boolean;
  hasExcelDownload?: boolean;
  datePublished: string;
  dateModified: string;
}

export function BlogPostTemplate({ post }: { post: BlogPostData }) {
  const fullUrl = `${SITE_URL}/blog/${post.slug}/`;
  const featuredImageUrl = `${SITE_URL}/images/blog/${post.slug}.svg`;
  const schema = buildBlogPostingSchema({
    title: post.title,
    description: post.metaDescription,
    url: fullUrl,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    image: featuredImageUrl,
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Blog', url: `${SITE_URL}/blog/` },
      { name: post.title, url: fullUrl },
    ],
    faqs: post.faqs,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="bg-pattern-graph border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569]">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/blog/" className="hover:text-[#0E7C86] hover:underline">Blog</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[#0B2A4A]">{post.title}</li>
            </ol>
          </nav>

          <header className="space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E6F4F5] text-[#0E7C86]">
              {post.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">{post.title}</h1>
            <p className="text-xs text-[#475569]">
              By <strong>TimeSheet Calculator Team</strong> &middot; Updated {post.dateModified}
            </p>
          </header>

          {/* Featured Illustration */}
          <figure className="overflow-hidden rounded-2xl border border-[#CBD5E1] dark:border-[#334155] bg-white">
            <img
              src={`/images/blog/${post.slug}.svg`}
              alt={`${post.title}: ${post.directAnswer}`}
              width={1200}
              height={630}
              className="w-full h-auto max-h-60 object-contain block"
            />
          </figure>

          {/* Compact interactive tool in hero */}
          {post.slug !== 'time-card-vs-timesheet' && (
            <TimesheetCalculator preset="compact" calculatorId={`blog-${post.slug}`} />
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
        <article className="space-y-6">

          {/* Direct Answer + CTA in first third */}
          <section className="rounded-2xl bg-[#E6F4F5] dark:bg-[#13333A] border border-[#0E7C86]/25 dark:border-[#2DD4BF]/30 p-5">
            <h2 className="text-base font-bold text-[#0B2A4A] dark:text-white mb-1.5">Direct Answer</h2>
            <p className="text-sm sm:text-base text-[#0F172A] dark:text-slate-100 leading-relaxed mb-3">{post.directAnswer}</p>
            <Link
              href={post.targetToolHref}
              className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-[#0B2A4A] text-white hover:bg-[#0E7C86] transition-colors"
            >
              Open {post.targetToolLabel} &rarr;
            </Link>
          </section>

          {post.hasLabourLawDisclaimer && (
            <div className="rounded-xl border border-[#F2A007]/50 bg-[#FEF5E3] dark:bg-[#422006] px-4 py-3 text-sm text-[#78350F] dark:text-[#FDE68A]">
              <strong>Notice:</strong> General information, not legal or tax advice. Verify federal, state, and employer rules before making payroll decisions.
            </div>
          )}

          {post.hasExcelDownload && (
            <div className="rounded-xl border-2 border-[#0E7C86] bg-white p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold text-[#0B2A4A] text-base">
                  Free Excel &amp; Google Sheets Timesheet Template (.xlsx)
                </p>
                <p className="text-sm text-[#475569] mt-0.5">
                  Includes working <code className="bg-[#F6F9FC] px-1 rounded">=MOD(Out-In,1)</code> overnight formulas, break deductions, decimal hours, and weekly overtime.
                </p>
              </div>
              <a
                href="/downloads/timesheet-calculator-template.xlsx"
                download
                className="shrink-0 px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#0E7C86] text-white hover:bg-[#0B656D] tap-target"
              >
                Download .xlsx Template
              </a>
            </div>
          )}

          {/* Table of Contents */}
          <nav aria-label="Table of contents" className="rounded-xl bg-white border border-[#CBD5E1] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">In This Guide</p>
            <ol className="list-decimal pl-5 space-y-1 text-sm">
              {post.sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="text-[#0E7C86] hover:underline font-medium">
                    {sec.heading}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="text-[#0E7C86] hover:underline font-medium">
                  Frequently Asked Questions
                </a>
              </li>
            </ol>
          </nav>

          {/* Content Sections */}
          {post.sections.map((sec, idx) => (
            <section key={sec.id} id={sec.id} className="space-y-3">
              <h2 className="text-xl font-bold text-[#0B2A4A]">{sec.heading}</h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[#1E293B] leading-relaxed">
                  {p}
                </p>
              ))}
              {idx === 0 && (
                <p className="text-[#1E293B] leading-relaxed">
                  Try the <Link href={post.targetToolHref} className="font-semibold text-[#0E7C86] underline">{post.targetToolLabel}</Link> with your own schedule to apply the method in this guide.
                </p>
              )}
              {sec.table && (
                <div className="overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white">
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
              {idx === 0 && (
                <SectionIllustration kind="howto" alt={`${post.title} visual guide`} />
              )}
              {idx === 2 && (
                <SectionIllustration kind="formula" alt={`${sec.heading} calculation diagram`} />
              )}
            </section>
          ))}

          {/* FAQ */}
          <section id="faq" className="space-y-3 pt-2">
            <h2 className="text-xl font-bold text-[#0B2A4A]">Frequently Asked Questions</h2>
            <FaqAccordion faqs={post.faqs} />
          </section>

          {/* Related Posts */}
          {post.relatedPosts.length > 0 && <section className="rounded-2xl bg-white border border-[#CBD5E1] p-5">
            <h2 className="text-lg font-bold text-[#0B2A4A] mb-2.5">Related Guides</h2>
            <ul className="space-y-1.5 text-sm">
              {post.relatedPosts.map((rp) => (
                <li key={rp.slug}>
                  <Link href={`/blog/${rp.slug}/`} className="font-medium text-[#0E7C86] hover:underline">
                    {rp.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={post.targetToolHref} className="font-semibold text-[#0B2A4A] hover:underline">
                  Use the {post.targetToolLabel} &rarr;
                </Link>
              </li>
            </ul>
          </section>}
        </article>
      </div>
    </>
  );
}
