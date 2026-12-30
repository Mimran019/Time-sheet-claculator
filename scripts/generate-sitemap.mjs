import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://timesheetcalculator.site';
const LASTMOD = '2026-12-29';

const URLS = [
  '/',
  '/calculators/',
  '/overtime-calculator/',
  '/time-and-a-half-calculator/',
  '/clock-out-calculator/',
  '/timesheet-calculator-with-lunch/',
  '/30-minute-lunch-break-calculator/',
  '/time-clock-calculator/',
  '/time-off-calculator/',
  '/hours-worked-calculator/',
  '/work-hours-calculator/',
  '/biweekly-timesheet-calculator/',
  '/weekly-hours-calculator/',
  '/time-card-calculator/',
  '/decimal-hours-calculator/',
  '/payroll-hours-calculator/',
  '/monthly-hours-calculator/',
  '/how-many-hours-in-two-weeks/',
  '/hours-between-times/',
  '/military-time-calculator/',
  '/blog/',
  '/blog/how-to-calculate-timesheet-hours/',
  '/blog/timesheet-calculator-excel-google-sheets/',
  '/blog/how-many-hours-have-i-worked/',
  '/blog/calculate-time-sheets-by-hand/',
  '/blog/7-minute-rule-time-clock/',
  '/blog/decimal-hours-payroll-guide/',
  '/blog/how-many-work-hours-in-2027/',
  '/blog/biweekly-pay-overtime/',
  '/blog/california-overtime-guide/',
  '/blog/paid-vs-unpaid-breaks/',
  '/blog/timesheet-mistakes/',
  '/blog/time-card-vs-timesheet/',
  '/blog/night-shift-hours/',
  '/blog/40-hour-work-week-schedules/',
  '/blog/time-and-a-half-explained/',
  '/blog/convert-military-time/',
  '/blog/track-freelance-billable-hours/',
  '/blog/small-business-payroll-timesheet/',
  '/blog/what-time-should-i-clock-out/',
  '/blog/pto-accrual-explained/',
  '/about/',
  '/contact/',
  '/write-for-us/',
  '/privacy-policy/',
  '/terms/',
  '/disclaimer/',
  '/editorial-policy/',
  '/sitemap/',
];

if (URLS.length !== 49) {
  throw new Error(`Expected 49 URLs, got ${URLS.length}`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${URLS.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${LASTMOD}</lastmod></url>`).join('\n')}
</urlset>
`;

const outPath = path.join(process.cwd(), 'public', 'sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf8');
console.log(`Generated sitemap.xml with ${URLS.length} URLs at ${outPath}`);
