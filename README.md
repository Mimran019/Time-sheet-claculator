# TimeSheet Calculator (`timesheetcalculator.site`)

A fast, mobile-first, static-exported Next.js web application providing 19 specialized time sheet, overtime, lunch break, clock-out, decimal hours, and payroll calculators alongside 20 in-depth guides and a downloadable Excel/Google Sheets template.

## Tech Stack
- **Framework:** Next.js (App Router, static export via `output: 'export'`, `trailingSlash: true`)
- **Runtime:** Node.js (`v26+`)
- **Styling:** Modern Navy (`#0B2A4A`), Teal (`#0E7C86`), and Amber (`#F2A007`) palette with CSS design tokens
- **Calculator Engine:** Pure TypeScript/JavaScript integer-minute arithmetic with zero external runtime dependencies, `localStorage` persistence (`try/catch`), URL-fragment share links, CSV export, and print-ready CSS.

## Getting Started

```bash
npm install
npm run dev
```

### Run Calculator QA Tests
```bash
npm test
```

### Build Static Export
```bash
npm run build
```
The static site is generated in `out/`.

### Cloudflare Deployment (Static Assets)
Configured via `wrangler.jsonc` (`assets.directory = "./out"`, `not_found_handling = "404-page"` — no OpenNext):
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`

## Architecture
- **48 Indexable URLs:**
  - `19` Tool & Answer pages (including `/`)
  - `2` Hubs (`/calculators/`, `/blog/`)
  - `20` Blog posts (`/blog/<slug>/`)
  - `6` Trust pages (`/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/disclaimer/`, `/editorial-policy/`)
  - `1` HTML Sitemap (`/sitemap/`)
- **Technical Files:** `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/ads.txt`, and custom `404`.
