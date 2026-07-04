# CalcVerse

A fast, beautiful, privacy-first calculator hub — 16 calculators across four
domains, built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4 and
Framer Motion.

Every calculation runs entirely in the browser. Nothing you type is ever
sent to a server.

## Calculators

**Finance** — Loan & EMI, Compound Interest, Savings Goal (SIP), Discount & Sales Tax
**Health & Fitness** — BMI, BMR & Calorie Needs, Body Fat %, Water Intake
**Math & Science** — Scientific Calculator, Percentage, Quadratic Equation Solver, Unit Converter
**Everyday** — Tip, Age, Date Difference, GPA

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, static generation)
- TypeScript
- Tailwind CSS v4 (CSS-first theme, no config file)
- [Framer Motion](https://motion.dev) for micro-interactions
- [next-themes](https://github.com/pacocoursey/next-themes) for dark/light mode
- [lucide-react](https://lucide.dev) icons

## Getting started

Requires Node.js **20.9+**.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build (statically generates all 24 routes)
npm run start   # serve the production build
npm run lint    # eslint
```

## Architecture

- `src/lib/calculators.ts` — single source of truth: every domain and
  calculator's metadata (name, slug, description, icon, colors).
- `src/app/[domain]/[slug]/page.tsx` — one dynamic route renders every
  calculator by looking it up in `src/components/calculators/registry.tsx`
  (code-split via `next/dynamic`). Adding a calculator means: add its
  metadata to `calculators.ts`, add a component under
  `src/components/calculators/<domain>/`, and register it — routing,
  SEO metadata, static generation and the "more in this domain" cross-links
  all follow automatically.
- `src/components/ui/` — shared primitives (`NumberField`, `SelectField`,
  `SegmentedControl`, `ResultStat`, `ResultPanel`) used across every
  calculator for a consistent look.
- `src/lib/expr-evaluator.ts` — a small hand-written tokenizer/parser
  powering the scientific calculator (no `eval`).

## Deploying to Vercel

This is a standard Next.js app — no special configuration required.

1. Push this repository to GitHub (already done if you're reading this
   from the repo).
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, and
   click **Deploy**. Vercel auto-detects Next.js.
3. Every subsequent push to `main` deploys automatically.

Or from the CLI:

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

Update `metadataBase` in `src/app/layout.tsx` (and the URL in
`src/app/sitemap.ts` / `src/app/robots.ts`) to your final production domain
once deployed.
