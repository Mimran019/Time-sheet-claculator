import type { Metadata } from 'next';
import { ToolPageTemplate } from '@/components/ToolPageTemplate';
import { TimesheetCalculator } from '@/components/calculators/TimesheetCalculator';
import { TOOLS_PART_2 } from '@/data/toolsPart2';

const data = TOOLS_PART_2['/time-card-calculator/'];
export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: data.slug },
  openGraph: { title: data.h1, description: data.metaDescription, url: `https://timesheetcalculator.site${data.slug}` },
};
export default function TimeCardPage() {
  return <ToolPageTemplate data={data} calculator={<TimesheetCalculator preset="timecard" calculatorId="timecard" />} />;
}
