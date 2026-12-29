# Implementation Plan — TimeSheet Calculator (`timesheetcalculator.site`)

Based on **Developer Implementation Guide — FINAL v2.0 (Single Launch)**.

## 1. Non-Negotiable Rules
1. **Calculator First:** On every tool/answer page, the working calculator is the hero (`H1` + 1-line subtitle + calculator usable in the first screen at `360px` mobile and desktop, before any long text, ad, or popup).
2. **Single Launch Architecture:** All **48 indexable URLs** + `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/ads.txt`, and custom `404` are built completely with zero thin or placeholder pages.
3. **One URL = One Search Intent:** Strict anti-cannibalisation rules:
   - One homepage (`/`) covering both `time sheet calculator` and `timesheet calculator`
   - One monthly page (`/monthly-hours-calculator/`)
   - One conversion page (`/decimal-hours-calculator/`)
   - One biweekly page (`/biweekly-timesheet-calculator/`)
   - One Excel/Sheets blog guide + downloadable `.xlsx` template (`/blog/timesheet-calculator-excel-google-sheets/`)
   - No separate `/free-time-sheet-calculator/` or per-time-pair doorway pages
   - No brand-keyword targeting (Redcort, Miracle Salad, CalculatorSoup, Copleys, QuickBooks, uPunch, ADP)
   - No fake reviews, ratings (`aggregateRating`), authors, dates, statistics, or social profiles
4. **Static HTML / Server-Rendered Copy:** All content, FAQs, tables, and internal links render in static HTML without requiring JavaScript.

---

## 2. Tech Stack & Design System
- **Framework:** Next.js (App Router) with `output: 'export'` and `trailingSlash: true` for static HTML generation (`48` indexable routes + `404.html`).
- **Styling:** Tailwind CSS / CSS custom properties with shared design tokens:
  - Navy: `#0B2A4A`
  - Teal: `#0E7C86`
  - Amber: `#F2A007`
  - Pale surfaces: `#F6F9FC`, `#FFFFFF` cards, `#E2E8F0` borders
  - Dark body text: `#0F172A` / `#334155` (WCAG 2.2 AA `>= 4.5:1` contrast)
- **Typography:** Single font family (`Inter` via `next/font/google` or subsetted system fallback), `16px` input font size (prevents iOS zoom), `44px+` tap targets.
- **Brand & Icons:**
  - Text-based wordmark: **TimeSheet Calculator** + custom SVG clock-checkmark mark
  - Site icons: `favicon.ico`, `icon.svg`, `16x16`, `32x32`, `180x180` (`apple-touch-icon`), `512x512`, `manifest.webmanifest`, `theme-color: #0B2A4A`
  - `1200x630` OG image template + SVG/WebP illustrations (`width`/`height` set, lazy-loaded below the fold)

---

## 3. Complete URL Inventory (48 Indexable URLs)

### Hubs (2)
1. `/` — Homepage (also Tool #1: Free Time Sheet Calculator)
2. `/calculators/` — All Calculators Hub (`ItemList` schema)
3. `/blog/` — Blog Hub (`Guides`, `Overtime`, `Payroll`, `Excel` categories + compact calculator)

*(Note: `/` is counted among the 19 tool/answer pages: 19 tool/answer + `/calculators/` + `/blog/` + 20 blog posts + 6 trust pages + `/sitemap/` = **48 indexable URLs**.)*

### 19 Tool & Answer Pages
1. `/` — Time Sheet Calculator (Weekly Mon–Fri preset, 9:00–17:30, 30-min break)
2. `/overtime-calculator/` — Overtime Calculator (Federal 40h / California 8&12+7th / Custom)
3. `/time-and-a-half-calculator/` — Time and a Half Calculator (Rate-first + 2.0x toggle)
4. `/clock-out-calculator/` — Clock Out Calculator (Reverse mode: Start + Target + Break)
5. `/timesheet-calculator-with-lunch/` — Lunch Break Calculator (30/45/60 chips + Lunch Out/In + Paid/Unpaid)
6. `/30-minute-lunch-break-calculator/` — 30-Minute Lunch Break Calculator (With vs Without deduction)
7. `/time-clock-calculator/` — Time Clock Calculator (Punch-style, Now button, None/5/6/15 rounding)
8. `/time-off-calculator/` — Time Off / PTO Accrual Calculator (Per hour / pay period / year + cap)
9. `/hours-worked-calculator/` — Hours Worked Calculator (Today + Add Day + hours left to 40)
10. `/work-hours-calculator/` — Work Hours Calculator (How-to/method + single-day quick mode)
11. `/biweekly-timesheet-calculator/` — Biweekly Timesheet Calculator (Week 1 & Week 2 tabs, per-week OT)
12. `/weekly-hours-calculator/` — Weekly Hours Calculator (7-day grid + 40h progress bar)
13. `/time-card-calculator/` — Time Card Calculator (Card layout, signature lines, Print/PDF)
14. `/decimal-hours-calculator/` — Decimal Hours Calculator (h:mm <-> decimal converter + 1–60 chart)
15. `/payroll-hours-calculator/` — Payroll Hours Calculator (Multi-employee, decimal input, CSV export)
16. `/monthly-hours-calculator/` — Monthly Hours Calculator (2027 Mon–Fri chart + monthly timesheet)
17. `/how-many-hours-in-two-weeks/` — How Many Hours in Two Weeks? (Answer + mini calculator)
18. `/hours-between-times/` — Hours Between Two Times (From/To + optional break + quick chips)
19. `/military-time-calculator/` — Military Time Timesheet Calculator (24-hour 0000–2359 keypad)

### 20 Blog Posts (`/blog/<slug>/`)
1. `/blog/how-to-calculate-timesheet-hours/`
2. `/blog/timesheet-calculator-excel-google-sheets/` (+ downloadable `.xlsx` template)
3. `/blog/how-many-hours-have-i-worked/`
4. `/blog/calculate-time-sheets-by-hand/`
5. `/blog/7-minute-rule-time-clock/`
6. `/blog/decimal-hours-payroll-guide/`
7. `/blog/how-many-work-hours-in-2027/`
8. `/blog/biweekly-pay-overtime/`
9. `/blog/california-overtime-guide/` (DOL/DIR sources + disclaimer)
10. `/blog/paid-vs-unpaid-breaks/` (DOL source + disclaimer)
11. `/blog/timesheet-mistakes/`
12. `/blog/time-card-vs-timesheet/`
13. `/blog/night-shift-hours/`
14. `/blog/40-hour-work-week-schedules/`
15. `/blog/time-and-a-half-explained/`
16. `/blog/convert-military-time/`
17. `/blog/track-freelance-billable-hours/`
18. `/blog/small-business-payroll-timesheet/`
19. `/blog/what-time-should-i-clock-out/`
20. `/blog/pto-accrual-explained/` (disclaimer)

### 6 Trust Pages + HTML Sitemap
- `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/disclaimer/`, `/editorial-policy/`, `/sitemap/`

---

## 4. Batch-by-Batch Execution Roadmap
- **Batch 1:** Project documentation (`PLAN.md`, `CHANGELOG.md`, `README.md`, `AGENTS.md`)
- **Batch 2:** Next.js App Router project initialization, Tailwind/CSS tokens, Header/Footer, text-based logo + SVG mark, favicons (`16/32/180/512`), `manifest.webmanifest`, `ads.txt` placeholder, `robots.txt`
- **Batch 3:** Core integer-minute calculator engine (`src/lib/calc/`), all 13 QA test cases automated via Node test runner, and modular preset calculator components
- **Batch 4:** Universal page template + Schema JSON-LD builders + Homepage (`/`) and first 9 high-priority tool pages
- **Batch 5:** Remaining 9 tool/answer pages + `/calculators/` hub + full internal link-gap verification
- **Batch 6:** `/blog/` hub + all 20 complete blog posts (900–1,600 words each, TOC, FAQs, schema, tool CTAs, related posts) + generated downloadable `.xlsx` template
- **Batch 7:** 6 Trust pages + `/sitemap/` + `sitemap.xml` (48 URLs) + `llms.txt` + custom `404` + `next build` static export verification & QA audit
