import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ALL_BLOG_POSTS, getBlogBySlug } from '@/data/blogs';
import { BlogPostTemplate } from '@/components/BlogPostTemplate';

export function generateStaticParams() {
  return ALL_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: 'article',
      url: `https://timesheetcalculator.site/blog/${post.slug}/`,
      images: [
        {
          url: `https://timesheetcalculator.site/images/blog/${post.slug}.svg`,
          width: 1200,
          height: 630,
          alt: `${post.title}: ${post.directAnswer}`,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();
  return <BlogPostTemplate post={post} />;
}
