import React from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';

const TOOL_LINKS = [
  { href: '/', label: 'Time Sheet Calculator' },
  { href: '/overtime-calculator/', label: 'Overtime Calculator' },
  { href: '/time-and-a-half-calculator/', label: 'Time and a Half Calculator' },
  { href: '/clock-out-calculator/', label: 'Clock Out Calculator' },
  { href: '/timesheet-calculator-with-lunch/', label: 'Timesheet with Lunch' },
  { href: '/30-minute-lunch-break-calculator/', label: '30-Minute Lunch Break' },
  { href: '/time-clock-calculator/', label: 'Time Clock Calculator' },
  { href: '/time-off-calculator/', label: 'Time Off (PTO) Calculator' },
  { href: '/hours-worked-calculator/', label: 'Hours Worked Calculator' },
  { href: '/work-hours-calculator/', label: 'Work Hours Calculator' },
  { href: '/biweekly-timesheet-calculator/', label: 'Biweekly Timesheet' },
  { href: '/weekly-hours-calculator/', label: 'Weekly Hours Calculator' },
  { href: '/time-card-calculator/', label: 'Time Card Calculator' },
  { href: '/decimal-hours-calculator/', label: 'Decimal Hours Calculator' },
  { href: '/payroll-hours-calculator/', label: 'Payroll Hours Calculator' },
  { href: '/monthly-hours-calculator/', label: 'Monthly Hours Calculator' },
  { href: '/how-many-hours-in-two-weeks/', label: 'Hours in Two Weeks' },
  { href: '/hours-between-times/', label: 'Hours Between Times' },
  { href: '/military-time-calculator/', label: 'Military Time Calculator' },
];

const TRUST_LINKS = [
  { href: '/calculators/', label: 'All Calculators' },
  { href: '/blog/', label: 'Blog & Guides' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/terms/', label: 'Terms of Use' },
  { href: '/disclaimer/', label: 'Disclaimer' },
  { href: '/editorial-policy/', label: 'Editorial Policy' },
  { href: '/sitemap/', label: 'HTML Sitemap' },
  { href: '/sitemap.xml', label: 'XML Sitemap' },
];

export function SiteFooter() {
  return (
    <footer className="bg-pattern-graph-footer text-slate-200 mt-14 border-t border-[#163B63] no-print">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="inline-block bg-white dark:bg-slate-900 rounded-lg px-3 py-2 mb-3">
              <BrandLogo />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Free online time sheet, overtime, break, and payroll hours calculators. All calculations run locally in your browser with no sign-up required.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F2A007] mb-3">
              Time &amp; Pay Calculators
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
              {TOOL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-slate-200 hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F2A007] mb-3">
              Resources &amp; Trust
            </p>
            <ul className="space-y-1.5 text-sm">
              {TRUST_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center text-slate-200 hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-sm">
          Contact: <a href="mailto:contact@timesheetcalculator.site" className="inline-flex min-h-10 items-center text-slate-200 underline hover:text-white">contact@timesheetcalculator.site</a>
        </p>

        <div className="mt-10 pt-6 border-t border-slate-700/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-300">
          <p>&copy; {new Date().getFullYear()} TimeSheet Calculator (timesheetcalculator.site). General information, not legal or tax advice.</p>
          <p>Privacy-first: timesheets stay in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
