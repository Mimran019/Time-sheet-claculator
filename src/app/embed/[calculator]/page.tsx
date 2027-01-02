import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TimesheetCalculator } from '@/components/calculators/TimesheetCalculator';

const EMBED_CALCULATORS = {
  'time-sheet': { title: 'Time Sheet Calculator', preset: 'default' },
  'time-card': { title: 'Time Card Calculator', preset: 'timecard' },
  'weekly-hours': { title: 'Weekly Hours Calculator', preset: 'weekly' },
} as const;

type EmbedCalculator = keyof typeof EMBED_CALCULATORS;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(EMBED_CALCULATORS).map((calculator) => ({ calculator }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ calculator: string }>;
}): Promise<Metadata> {
  const { calculator } = await params;
  const config = EMBED_CALCULATORS[calculator as EmbedCalculator];
  return {
    title: config ? `${config.title} Widget | TimeSheet Calculator` : 'Calculator Widget',
    robots: { index: false, follow: false },
  };
}

export default async function EmbedCalculatorPage({
  params,
}: {
  params: Promise<{ calculator: string }>;
}) {
  const { calculator } = await params;
  if (!(calculator in EMBED_CALCULATORS)) notFound();

  const config = EMBED_CALCULATORS[calculator as EmbedCalculator];
  return (
    <div className="embed-widget mx-auto w-full max-w-4xl p-2 sm:p-4">
      <TimesheetCalculator
        preset={config.preset}
        calculatorId={`embed-${calculator}`}
      />
      <p className="mt-2 text-center text-xs text-[#475569] dark:text-slate-300">
        <a href="https://timesheetcalculator.site/" rel="noopener" className="underline">
          TimeSheet Calculator
        </a>
      </p>
    </div>
  );
}
