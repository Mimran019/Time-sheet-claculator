import type { Metadata } from 'next';
import { ToolPageTemplate } from '@/components/ToolPageTemplate';
import { TimeAndAHalfCalculator } from '@/components/calculators/SpecializedCalculators';
import { TOOLS_PART_1 } from '@/data/toolsPart1';

const data = TOOLS_PART_1['/time-and-a-half-calculator/'];

export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: data.slug },
  openGraph: { title: data.h1, description: data.metaDescription, url: `https://timesheetcalculator.site${data.slug}` },
};

export default function TimeAndAHalfPage() {
  return <ToolPageTemplate data={data} calculator={<TimeAndAHalfCalculator />} />;
}
