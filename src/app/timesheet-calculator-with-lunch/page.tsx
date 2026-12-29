import type { Metadata } from 'next';
import { ToolPageTemplate } from '@/components/ToolPageTemplate';
import { TimesheetCalculator } from '@/components/calculators/TimesheetCalculator';
import { TOOLS_PART_1 } from '@/data/toolsPart1';

const data = TOOLS_PART_1['/timesheet-calculator-with-lunch/'];

export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: data.slug },
  openGraph: { title: data.h1, description: data.metaDescription, url: `https://timesheetcalculator.site${data.slug}` },
};

export default function TimesheetWithLunchPage() {
  return <ToolPageTemplate data={data} calculator={<TimesheetCalculator preset="lunch" calculatorId="lunch" />} />;
}
