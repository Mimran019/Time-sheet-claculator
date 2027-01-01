import type { Metadata } from 'next';
import Link from 'next/link';
import { buildOrganizationNode, SITE_URL } from '@/lib/schema';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | TimeSheet Calculator',
  description: 'Contact the TimeSheet Calculator Team with questions, bug reports, rounding issues, or site feedback.',
  alternates: { canonical: 'https://timesheetcalculator.site/contact/' },
};

export default function ContactPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact/` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569]">
          <ol className="flex items-center gap-1.5">
            <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-[#0B2A4A]">Contact</li>
          </ol>
        </nav>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">Contact Us</h1>
        <p className="text-[#334155]">
          Found a bug, rounding question, or broken link? Send a message to the TimeSheet Calculator Team below.
        </p>
        <p className="text-[#334155]">
          Email: <a href="mailto:contact@timesheetcalculator.site" className="text-[#0E7C86] underline font-medium">contact@timesheetcalculator.site</a>
        </p>

        <ContactForm />
      </div>
    </>
  );
}
