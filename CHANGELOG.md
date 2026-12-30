# Changelog

All notable batches and changes for **TimeSheet Calculator** (`timesheetcalculator.site`) are documented in this file.

## [Unreleased]

### Layout, Pattern Graph Backgrounds & Write for Us Expansion
- Added graph-paper pattern backgrounds (`.bg-pattern-graph` and `.bg-pattern-graph-footer`) to all hero sections and the footer, plus lite box shadows and hover lift animations (`.card-elevated`).
- Updated `SectionIllustration` SVGs to transparent backgrounds so they blend cleanly across light and dark themes.
- Expanded `ToolPageTemplate.tsx` to include Overview, Benefits, Step-by-Step Guide, Formula & Simple Formula, Worked Examples, Accuracy, Details, Relationships, Applications, More Calculators, FAQs, Security, and Get in Touch CTAs.
- Added `/write-for-us/` (`imran6566019@gmail.com`) and linked it in `SiteFooter.tsx`, `/sitemap/`, and `sitemap.xml` (49 indexable URLs).

### Batch 7 — Trust Pages, Sitemaps & Final Static Build QA
- Added 6 trust pages: `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/disclaimer/`, `/editorial-policy/`.
- Added HTML sitemap (`/sitemap/`), `public/sitemap.xml` (48 canonical URLs), `public/llms.txt`, and custom `404` (`src/app/not-found.tsx`).
- Verified `npm test` (13/13 calculator QA tests passing) and `npm run build` (50/50 static pages exported cleanly to `out/`).

### Batch 6 — 20 Blog Posts, Blog Hub & Excel Template
- Added `/blog/` hub with category sections (`Guides`, `Overtime`, `Payroll`, `Excel`), compact calculator, and FAQ.
- Added all 20 blog posts via `src/data/blogsPart1.ts`, `src/data/blogsPart2.ts`, and `src/app/blog/[slug]/page.tsx`.
- Generated downloadable `public/downloads/timesheet-calculator-template.xlsx` with working `=MOD(Out-In,1)` and overtime formulas.

### Batch 5 — Remaining 9 Tool/Answer Pages & Calculators Hub
- Added `/biweekly-timesheet-calculator/`, `/weekly-hours-calculator/`, `/time-card-calculator/`, `/decimal-hours-calculator/`, `/payroll-hours-calculator/`, `/monthly-hours-calculator/`, `/how-many-hours-in-two-weeks/`, `/hours-between-times/`, `/military-time-calculator/`, and `/calculators/`.

### Batch 4 — Universal Template, Schema & First 10 Tool Pages
- Added JSON-LD schema builders (`src/lib/schema.ts`) and `ToolPageTemplate.tsx`.
- Added Homepage (`/`) and first 9 tool pages (`/overtime-calculator/`, `/time-and-a-half-calculator/`, `/clock-out-calculator/`, `/timesheet-calculator-with-lunch/`, `/30-minute-lunch-break-calculator/`, `/time-clock-calculator/`, `/time-off-calculator/`, `/hours-worked-calculator/`, `/work-hours-calculator/`).

### Batch 3 — Calculator Engine & QA Suite
- Built integer-minute calculator engine (`src/lib/calc/engine.ts`) and 13 automated QA tests (`tests/calculator.test.mjs`).
- Built `TimesheetCalculator.tsx` and `SpecializedCalculators.tsx` with `localStorage`, CSV export, print CSS, and `#` fragment share links.

### Batch 2 — Next.js, Theme, Text Logo & Site Icons
- Initialized Next.js App Router (`output: 'export'`, `trailingSlash: true`) with Tailwind CSS and Navy/Teal/Amber tokens (`#0B2A4A`, `#0E7C86`, `#F2A007`).
- Added text-based `BrandLogo`, `SiteHeader`, `SiteFooter`, `icon.svg`, PNG icons (`16/32/180/192/512`), `apple-touch-icon.png`, `favicon.ico`, `manifest.webmanifest`, `robots.txt`, and `ads.txt` placeholder.

### Batch 1 — Project Documentation & Specification Alignment
- Added `PLAN.md` with full 48-URL architecture, design tokens, calculator presets, and 7-batch roadmap.
- Added `AGENTS.md` codifying the 8 Golden Rules, anti-cannibalisation rules, schema requirements, and QA gates.
- Added `README.md` with tech stack, setup instructions, and site structure.
- Added `CHANGELOG.md` to track batch-by-batch progress.
