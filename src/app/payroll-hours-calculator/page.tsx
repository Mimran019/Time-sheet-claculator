import type { Metadata } from 'next';
import { ToolPageTemplate } from '@/components/ToolPageTemplate';
import { PayrollCalculator } from '@/components/calculators/SpecializedCalculators';
import { TOOLS_PART_2 } from '@/data/toolsPart2';

const data = TOOLS_PART_2['/payroll-hours-calculator/'];
export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: data.slug },
  openGraph: { title: data.h1, description: data.metaDescription, url: `https://timesheetcalculator.site${data.slug}` },
};
export default function PayrollHoursPage() {
  return <ToolPageTemplate data={data} calculator={<PayrollCalculator />} />;
}
