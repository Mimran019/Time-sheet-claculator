import type { Metadata } from 'next';
import Link from 'next/link';
import { buildItemListSchema, SITE_URL } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'All Time Sheet, Overtime & Payroll Calculators',
  description:
    'Browse all 19 free time sheet calculators: weekly, biweekly, overtime, time and a half, lunch break deduction, clock out, decimal hours and payroll.',
  alternates: { canonical: '/calculators/' },
};

const GROUPS = [
  {
    title: 'Hours & Timesheets',
    items: [
      { href: '/', name: 'Free Time Sheet Calculator', desc: 'Weekly Mon–Fri timesheet with breaks, overtime and gross pay' },
      { href: '/hours-worked-calculator/', name: 'Hours Worked Calculator', desc: 'Single-day shift entry with running 40-hour week total' },
      { href: '/work-hours-calculator/', name: 'Work Hours Calculator', desc: 'Step-by-step manual method, formulas and 40h schedules' },
      { href: '/weekly-hours-calculator/', name: 'Weekly Hours Calculator', desc: '7-day grid with 40-hour progress bar' },
      { href: '/biweekly-timesheet-calculator/', name: 'Biweekly Timesheet Calculator', desc: 'Two-week 14-day calculator with per-week overtime' },
      { href: '/hours-between-times/', name: 'Hours Between Two Times', desc: 'Duration between any two clock times, including overnight' },
      { href: '/how-many-hours-in-two-weeks/', name: 'How Many Hours in Two Weeks?', desc: '80 work hours vs 336 calendar hours with mini calculator' },
      { href: '/monthly-hours-calculator/', name: 'Monthly Work Hours Calculator', desc: '2027 monthly weekday hours chart and calculator' },
      { href: '/military-time-calculator/', name: 'Military Time Calculator', desc: '24-hour (0000–2359) timesheet without AM/PM confusion' },
    ],
  },
  {
    title: 'Overtime & Pay',
    items: [
      { href: '/overtime-calculator/', name: 'Overtime Calculator', desc: 'US Federal 40h, California daily 8/12 + 7th day, and custom rules' },
      { href: '/time-and-a-half-calculator/', name: 'Time and a Half Calculator', desc: '1.5x overtime rate, double time toggle, and wage chart' },
      { href: '/clock-out-calculator/', name: 'Clock Out Calculator', desc: 'Find your exact leave time or when you hit 40 hours' },
    ],
  },
  {
    title: 'Breaks & Time Clock',
    items: [
      { href: '/timesheet-calculator-with-lunch/', name: 'Timesheet with Lunch Break', desc: '30/45/60-min chips or Lunch Out / Lunch In punch mode' },
      { href: '/30-minute-lunch-break-calculator/', name: '30-Minute Lunch Break Calculator', desc: 'Side-by-side paid hours with and without 30-min deduction' },
      { href: '/time-clock-calculator/', name: 'Free Time Clock Calculator', desc: 'Punch-style inputs with Now button and 7-minute rounding' },
      { href: '/time-card-calculator/', name: 'Free Time Card Calculator', desc: 'Printable punch card with employee and supervisor sign-off' },
    ],
  },
  {
    title: 'Payroll & Time Off',
    items: [
      { href: '/decimal-hours-calculator/', name: 'Decimal Hours Calculator', desc: 'HH:MM to decimal converter and full 1–60 minute chart' },
      { href: '/payroll-hours-calculator/', name: 'Payroll Hours Calculator', desc: 'Multi-employee gross pay summary and CSV export' },
      { href: '/time-off-calculator/', name: 'Time Off (PTO) Calculator', desc: 'Estimate PTO accrual per hour, pay period, or year' },
    ],
  },
];

export default function CalculatorsHubPage() {
  const allItems = GROUPS.flatMap((g) => g.items).map((item) => ({
    name: item.name,
    url: `${SITE_URL}${item.href}`,
  }));

  const schema = buildItemListSchema({
    name: 'TimeSheet Calculator — All 19 Time & Pay Calculators',
    url: `${SITE_URL}/calculators/`,
    items: allItems,
    breadcrumbs: [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Calculators', url: `${SITE_URL}/calculators/` },
    ],
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-pattern-graph border-b border-[#E2E8F0] dark:border-[#1E293B]">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#475569] mb-3">
            <ol className="flex items-center gap-1.5">
              <li><Link href="/" className="hover:text-[#0E7C86] hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[#0B2A4A]">Calculators</li>
            </ol>
          </nav>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2A4A]">
            All Time Sheet, Overtime &amp; Payroll Calculators
          </h1>
          <p className="text-[#334155] mt-1">
            Choose a specialized calculator below — every tool runs free in your browser with instant HH:MM and decimal totals.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-10">
          {GROUPS.map((group) => (
            <section key={group.title}>
              <h2 className="text-xl font-bold text-[#0B2A4A] mb-3 pb-2 border-b border-[#E2E8F0]">
                {group.title}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl bg-white border border-[#CBD5E1] p-4 hover:border-[#0E7C86] hover:shadow-sm transition-all"
                  >
                    <h3 className="font-bold text-[#0B2A4A] text-base">{item.name}</h3>
                    <p className="text-sm text-[#475569] mt-1">{item.desc}</p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
