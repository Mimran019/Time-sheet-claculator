export const SITE_URL = 'https://timesheetcalculator.site';
export const ORG_ID = `${SITE_URL}/#org`;

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildOrganizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'TimeSheet Calculator',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
  };
}

export function buildToolPageSchema(opts: {
  name: string;
  url: string;
  isHome?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  faqs: FaqItem[];
}) {
  const graph: Record<string, unknown>[] = [buildOrganizationNode()];

  if (opts.isHome) {
    graph.push({
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'TimeSheet Calculator',
      url: `${SITE_URL}/`,
      publisher: { '@id': ORG_ID },
    });
  }

  graph.push({
    '@type': 'WebApplication',
    name: opts.name,
    url: opts.url,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    publisher: { '@id': ORG_ID },
  });

  if (opts.breadcrumbs && opts.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: opts.breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: b.url,
      })),
    });
  }

  if (opts.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: opts.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildBlogPostingSchema(opts: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  breadcrumbs: BreadcrumbItem[];
  faqs: FaqItem[];
}) {
  const graph: Record<string, unknown>[] = [
    buildOrganizationNode(),
    {
      '@type': 'BlogPosting',
      headline: opts.title,
      description: opts.description,
      url: opts.url,
      datePublished: opts.datePublished,
      dateModified: opts.dateModified,
      author: {
        '@type': 'Organization',
        name: 'TimeSheet Calculator Team',
      },
      publisher: { '@id': ORG_ID },
      image: opts.image || `${SITE_URL}/logo.png`,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: opts.breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: b.url,
      })),
    },
  ];

  if (opts.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: opts.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildItemListSchema(opts: {
  name: string;
  url: string;
  items: { name: string; url: string }[];
  breadcrumbs: BreadcrumbItem[];
  faqs?: FaqItem[];
}) {
  const graph: Record<string, unknown>[] = [
    buildOrganizationNode(),
    {
      '@type': 'ItemList',
      name: opts.name,
      url: opts.url,
      itemListElement: opts.items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: item.url,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: opts.breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: b.url,
      })),
    },
  ];

  if (opts.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: opts.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
