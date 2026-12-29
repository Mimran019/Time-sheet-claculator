# AGENTS.md — Developer & AI Agent Guidelines

This project implements `timesheetcalculator.site` strictly according to the **Developer Implementation Guide — FINAL v2.0**.

## 1. Golden Rules
1. **Calculator First:** Every tool/answer page places the working calculator in the hero (`H1` + 1-line subtitle + calculator usable in the first screen at `360px` mobile and desktop). Never bury the calculator under long text, ads, or popups.
2. **Single Launch Completeness:** Every page in the 48-URL inventory must be complete (unique copy, FAQ, schema, breadcrumbs, internal links, illustrations). No placeholders or "coming soon" pages.
3. **One URL = One Search Intent:** Never create competing pages:
   - Monthly: `/monthly-hours-calculator/` only.
   - Decimal/Conversion: `/decimal-hours-calculator/` only.
   - Biweekly: `/biweekly-timesheet-calculator/` only.
   - Free: covered on `/`.
   - Excel/Sheets: covered in `/blog/timesheet-calculator-excel-google-sheets/` + `.xlsx` download.
4. **Static HTML Content:** All headings, quick answers, tables, worked examples, FAQs, and internal links must be rendered in static HTML without requiring JavaScript.
5. **Never Fake Anything:** No fake reviews, `aggregateRating`, fake authors, invented statistics, auto-updating dates, or fake social profiles (`sameAs` only if real). Use `"TimeSheet Calculator Team"` byline unless an owner-provided author name exists.
6. **No Brand-Keyword Targeting:** Never mention or target competitor brand names (Redcort, Miracle Salad, CalculatorSoup, Copleys, QuickBooks, uPunch, ADP).
7. **Schema Fidelity:** JSON-LD (`Organization`, `WebSite`, `WebApplication`, `BreadcrumbList`, `FAQPage`, `BlogPosting`, `ItemList`) must match visible page text word-for-word.
8. **AdSense-Ready Only (Do Not Apply Yet):** Reserve fixed-height slots below the calculator result or in-content/sidebar with zero CLS. Never place ads above or inside the calculator card. `/ads.txt` must use a clearly marked owner-ID placeholder.

## 2. Calculator Engine Rules
- Calculate all durations in **integer minutes**; round only for display (2 decimal places).
- Accepted time formats: `9`, `930`, `9:30`, `5:30p`, `17:30`, `0700` (military).
- Invalid input: red field + inline text error, preserve inputs, never output `NaN` or `Infinity`.
- Overnight shifts: if `out < in`, add `1440` minutes and show a `next day` badge.
- 7-minute rounding (15-min): `1–7` min rounds down, `8–14` min rounds up.
- Privacy: `localStorage` only (`try/catch`), no server uploads; share links encode times in URL `#` fragment only (never names).

## 3. Accessibility & Performance
- WCAG 2.2 AA: `<label>` on every input, `4.5:1` contrast, `44px+` tap targets, `16px` input font, `aria-live` totals, zero horizontal scroll at `360px`.
- Target PageSpeed Mobile `90+`, LCP `< 2.5s`, CLS `< 0.1`, INP `< 200ms`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
