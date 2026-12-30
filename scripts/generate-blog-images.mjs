import fs from 'node:fs';
import path from 'node:path';

const BLOG_SLUGS = [
  { slug: 'how-to-calculate-timesheet-hours', theme: 'clock' },
  { slug: 'timesheet-calculator-excel-google-sheets', theme: 'grid' },
  { slug: 'how-many-hours-have-i-worked', theme: 'clock' },
  { slug: 'calculate-time-sheets-by-hand', theme: 'bars' },
  { slug: '7-minute-rule-time-clock', theme: 'clock' },
  { slug: 'decimal-hours-payroll-guide', theme: 'bars' },
  { slug: 'how-many-work-hours-in-2027', theme: 'calendar' },
  { slug: 'biweekly-pay-overtime', theme: 'calendar' },
  { slug: 'california-overtime-guide', theme: 'bars' },
  { slug: 'paid-vs-unpaid-breaks', theme: 'clock' },
  { slug: 'timesheet-mistakes', theme: 'bars' },
  { slug: 'time-card-vs-timesheet', theme: 'grid' },
  { slug: 'night-shift-hours', theme: 'moon' },
  { slug: '40-hour-work-week-schedules', theme: 'calendar' },
  { slug: 'time-and-a-half-explained', theme: 'bars' },
  { slug: 'convert-military-time', theme: 'clock' },
  { slug: 'track-freelance-billable-hours', theme: 'grid' },
  { slug: 'small-business-payroll-timesheet', theme: 'grid' },
  { slug: 'what-time-should-i-clock-out', theme: 'clock' },
  { slug: 'pto-accrual-explained', theme: 'calendar' },
];

function renderSvg(theme, index) {
  const accentShift = (index % 3) * 18;
  let motif = '';

  if (theme === 'clock') {
    motif = `
      <circle cx="420" cy="315" r="145" fill="#0B2A4A" stroke="#0E7C86" stroke-width="14"/>
      <circle cx="420" cy="315" r="112" fill="#FFFFFF" fill-opacity="0.06"/>
      <path d="M420 225V315L486 352" stroke="#F2A007" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="640" y="200" width="380" height="46" rx="12" fill="#0B2A4A"/>
      <rect x="640" y="274" width="300" height="36" rx="10" fill="#0E7C86"/>
      <rect x="640" y="338" width="340" height="36" rx="10" fill="#E2E8F0"/>
      <circle cx="980" cy="435" r="44" fill="#F2A007"/>
      <path d="M960 435L974 449L1002 421" stroke="#0B2A4A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    `;
  } else if (theme === 'grid') {
    motif = `
      <rect x="210" y="135" width="780" height="360" rx="24" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="6"/>
      <rect x="210" y="135" width="780" height="72" rx="20" fill="#0B2A4A"/>
      <rect x="255" y="245" width="200" height="48" rx="10" fill="#E6F4F5" stroke="#0E7C86" stroke-width="4"/>
      <rect x="495" y="245" width="200" height="48" rx="10" fill="#E6F4F5" stroke="#0E7C86" stroke-width="4"/>
      <rect x="735" y="245" width="200" height="48" rx="10" fill="#FEF5E3" stroke="#F2A007" stroke-width="4"/>
      <rect x="255" y="325" width="440" height="36" rx="8" fill="#EEF3F8"/>
      <rect x="735" y="325" width="200" height="36" rx="8" fill="#0E7C86"/>
      <rect x="255" y="390" width="680" height="42" rx="10" fill="#0B2A4A"/>
    `;
  } else if (theme === 'calendar') {
    motif = `
      <rect x="230" y="130" width="740" height="370" rx="24" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="6"/>
      <rect x="230" y="130" width="740" height="82" rx="20" fill="#0B2A4A"/>
      <rect x="285" y="252" width="126" height="90" rx="12" fill="#E6F4F5"/>
      <rect x="445" y="252" width="126" height="90" rx="12" fill="#E6F4F5"/>
      <rect x="605" y="252" width="126" height="90" rx="12" fill="#0E7C86"/>
      <rect x="765" y="252" width="126" height="90" rx="12" fill="#FEF5E3" stroke="#F2A007" stroke-width="4"/>
      <rect x="285" y="368" width="286" height="80" rx="12" fill="#EEF3F8"/>
      <rect x="605" y="368" width="286" height="80" rx="12" fill="#0B2A4A"/>
    `;
  } else if (theme === 'moon') {
    motif = `
      <rect x="190" y="130" width="820" height="370" rx="28" fill="#0B2A4A"/>
      <path d="M410 205A120 120 0 1 0 535 385A95 95 0 1 1 410 205Z" fill="#F2A007"/>
      <rect x="610" y="220" width="310" height="44" rx="10" fill="#0E7C86"/>
      <rect x="610" y="292" width="240" height="34" rx="10" fill="#FFFFFF" fill-opacity="0.18"/>
      <rect x="610" y="352" width="280" height="34" rx="10" fill="#FFFFFF" fill-opacity="0.18"/>
    `;
  } else {
    motif = `
      <rect x="220" y="340" width="110" height="140" rx="14" fill="#0E7C86"/>
      <rect x="370" y="260" width="110" height="220" rx="14" fill="#0E7C86"/>
      <rect x="520" y="195" width="110" height="285" rx="14" fill="#0B2A4A"/>
      <rect x="520" y="195" width="110" height="85" rx="14" fill="#F2A007"/>
      <line x1="180" y1="280" x2="680" y2="280" stroke="#0B2A4A" stroke-width="6" stroke-dasharray="14 10"/>
      <circle cx="860" cy="300" r="110" fill="#E6F4F5" stroke="#0E7C86" stroke-width="10"/>
      <path d="M860 235V300L908 326" stroke="#0B2A4A" stroke-width="10" stroke-linecap="round"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" fill="none">
  <rect width="1200" height="630" fill="#F4F9FA"/>
  <circle cx="${160 + accentShift}" cy="110" r="180" fill="#0E7C86" fill-opacity="0.08"/>
  <circle cx="${1040 - accentShift}" cy="520" r="210" fill="#F2A007" fill-opacity="0.12"/>
  ${motif}
</svg>
`;
}

const outDir = path.join(process.cwd(), 'public', 'images', 'blog');
fs.mkdirSync(outDir, { recursive: true });

BLOG_SLUGS.forEach((item, idx) => {
  const svg = renderSvg(item.theme, idx);
  fs.writeFileSync(path.join(outDir, `${item.slug}.svg`), svg, 'utf8');
});

console.log(`Generated ${BLOG_SLUGS.length} featured blog SVGs in public/images/blog/`);
