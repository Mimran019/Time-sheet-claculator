import type { Metadata } from 'next';
import Link from 'next/link';
import { ToolPageTemplate } from '@/components/ToolPageTemplate';
import { TimesheetCalculator } from '@/components/calculators/TimesheetCalculator';
import { TOOLS_PART_1 } from '@/data/toolsPart1';

const data = TOOLS_PART_1['/'];

export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: '/' },
  verification: {
    google: 'tYcha2A5NsCNdctnLeBZObjV5JQUFwHU5SIw6JHYvpo',
  },
  openGraph: {
    title: data.h1,
    description: data.metaDescription,
    url: 'https://timesheetcalculator.site/',
  },
};

const ALL_OTHER_TOOLS = [
  { href: '/overtime-calculator/', name: 'Overtime Calculator', desc: 'Weekly 40h, California daily & double time' },
  { href: '/time-and-a-half-calculator/', name: 'Time and a Half Calculator', desc: '1.5x overtime rate & wage chart' },
  { href: '/clock-out-calculator/', name: 'Clock Out Calculator', desc: 'Find your exact departure time' },
  { href: '/timesheet-calculator-with-lunch/', name: 'Lunch Break Calculator', desc: 'Deduct 30, 45, or 60 min breaks' },
  { href: '/30-minute-lunch-break-calculator/', name: '30-Min Lunch Break', desc: 'See 0.50h daily & weekly impact' },
  { href: '/time-clock-calculator/', name: 'Time Clock Calculator', desc: 'Punch times + 7-minute rounding' },
  { href: '/time-off-calculator/', name: 'Time Off (PTO) Calculator', desc: 'PTO accrual & carryover balance' },
  { href: '/hours-worked-calculator/', name: 'Hours Worked Calculator', desc: 'Today & running 40h week total' },
  { href: '/work-hours-calculator/', name: 'Work Hours Calculator', desc: 'Manual method, formulas & schedules' },
  { href: '/biweekly-timesheet-calculator/', name: 'Biweekly Timesheet', desc: '2-week 14-day per-week OT split' },
  { href: '/weekly-hours-calculator/', name: 'Weekly Hours Calculator', desc: '7-day grid with 40h progress bar' },
  { href: '/time-card-calculator/', name: 'Time Card Calculator', desc: 'Printable punch card with sign-off' },
  { href: '/decimal-hours-calculator/', name: 'Decimal Hours Converter', desc: 'HH:MM to decimal + 1–60 min chart' },
  { href: '/payroll-hours-calculator/', name: 'Payroll Hours Calculator', desc: 'Multi-employee gross pay & CSV' },
  { href: '/monthly-hours-calculator/', name: 'Monthly Hours Calculator', desc: '2027 monthly work-hours chart' },
  { href: '/how-many-hours-in-two-weeks/', name: 'Hours in Two Weeks', desc: '80h full-time vs 336 calendar hours' },
  { href: '/hours-between-times/', name: 'Hours Between Times', desc: 'Duration between any two times' },
  { href: '/military-time-calculator/', name: 'Military Time Calculator', desc: '24-hour 0000–2359 timesheet' },
];

const LATEST_BLOGS = [
  { href: '/blog/how-to-calculate-timesheet-hours/', title: 'How to Calculate Timesheet Hours (Step by Step)' },
  { href: '/blog/timesheet-calculator-excel-google-sheets/', title: 'Time Sheet Calculator in Excel & Google Sheets (+ Free Template)' },
  { href: '/blog/timesheet-mistakes/', title: '10 Timesheet Mistakes That Cost You Money' },
];

export default function HomePage() {
  return (
    <ToolPageTemplate
      data={data}
      calculator={<TimesheetCalculator preset="default" calculatorId="home-timesheet" />}
      extraBottomSection={
        <section className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-[#0B2A4A] mb-3">All Time and Pay Calculators</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ALL_OTHER_TOOLS.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="block rounded-xl bg-white border border-[#CBD5E1] p-3.5 hover:border-[#0E7C86] hover:shadow-sm transition-all"
                >
                  <p className="font-bold text-sm text-[#0B2A4A]">{tool.name}</p>
                  <p className="text-xs text-[#475569] mt-0.5">{tool.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#0B2A4A] mb-2.5">Featured Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {LATEST_BLOGS.map((b) => (
                <Link
                  key={b.href}
                  href={b.href}
                  className="block rounded-xl bg-[#E6F4F5] dark:bg-[#13333A] border border-[#0E7C86]/25 dark:border-[#2DD4BF]/30 p-3.5 hover:bg-[#d8eff0] dark:hover:bg-[#1B4650] card-elevated"
                >
                  <p className="font-semibold text-sm text-[#0B2A4A] dark:text-white">{b.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      }
    />
  );
}
