import type { Metadata } from 'next';
import { ToolPageTemplate } from '@/components/ToolPageTemplate';
import { TwoWeeksHoursCalculator } from '@/components/calculators/SpecializedCalculators';
import { TOOLS_PART_2 } from '@/data/toolsPart2';

const data = TOOLS_PART_2['/how-many-hours-in-two-weeks/'];
export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: data.slug },
  openGraph: { title: data.h1, description: data.metaDescription, url: `https://timesheetcalculator.site${data.slug}` },
};
export default function HowManyHoursInTwoWeeksPage() {
  return <ToolPageTemplate data={data} calculator={<TwoWeeksHoursCalculator />} />;
}
