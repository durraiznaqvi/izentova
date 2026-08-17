# Izentova Solutions — Website

Production-quality Next.js website for izentova.com, built from the master prompt.

## Stack

Next.js 16 (App Router, Turbopack) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide icons · self-hosted fonts via `@fontsource` (Space Grotesk / Inter Tight Variable / JetBrains Mono).

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build && npm start   # production build
```

## Pages built

- `/` — homepage: hero, positioning, interactive Solutions Explorer, technology ecosystem, differentiators, industries, transformation diagram, selected impact, CTA.
- `/solutions` — solutions overview grid.
- `/solutions/telecommunications`, `/solutions/artificial-intelligence`, `/solutions/it-solutions`, `/solutions/cybersecurity`, `/solutions/consulting` — one dynamic route (`app/solutions/[slug]/page.tsx`) driven by `data/solutions.ts`, each with its own hero copy, capability list and animated diagram, plus breadcrumb JSON-LD.
- `/industries` — full industries accordion (8 industries, challenge/capability framing).
- `/about` — why we exist, how we think, how we work, engineering principles, security philosophy, global mindset. No fabricated founding dates, offices, headcounts or clients.
- `/case-studies` — Selected Impact, uses "details available upon request" placeholders rather than invented results.
- `/insights` — editorial program placeholder state (no fabricated articles).
- `/careers` — values-based page, no fabricated job listings.
- `/contact` — form with client-side validation, loading/success/error states, and an isolated submission adapter (`lib/contact-adapter.ts`) ready to be wired to a real backend.
- `/privacy`, `/terms` — structural legal placeholders, clearly marked as not final legal copy.

## Design system

- Full design token system (`app/globals.css`): dark graphite surfaces, cyan/violet accent pair, motion curves, radii, glow.
- Sticky header with mega menu (desktop) and a full mobile nav drawer.
- Hero with a lightweight canvas network visualization (cursor-reactive, `prefers-reduced-motion`-aware, no heavy WebGL dependency).
- Shared components for inner pages: `ServiceHero`, `Breadcrumb`, `ContentSection`.
- SEO: metadata API per page, Open Graph image (generated at build time), Twitter card, `sitemap.ts`, `robots.ts`, Organization + BreadcrumbList JSON-LD schema.
- Temporary geometric brand mark (three-node "I") used as favicon and logo — clearly a placeholder, swap for the real logo when available.
- Accessibility: skip link, visible focus rings, semantic headings, `prefers-reduced-motion` support site-wide, keyboard-operable accordion/menu/explorer/form.
- Verified: `tsc --noEmit` clean, `eslint` clean, production build succeeds (all 21 routes prerender), zero console errors and zero broken internal links across every page at desktop (1440px) and mobile (390px), no horizontal overflow, no hydration mismatches.

## Known placeholders (do not treat as real facts)

- `contact@izentova.com` — placeholder email, referenced in `components/layout/Footer.tsx`, `components/sections/CTASection.tsx`, and `app/contact/page.tsx`. Update once a real inbox exists.
- LinkedIn footer link points to `#` — no real profile URL was supplied.
- Brand mark in `components/ui/Logo.tsx` and `app/icon.svg` is a temporary geometric placeholder, not an official logo.
- `/privacy` and `/terms` are structural placeholders only — route to real counsel-reviewed copy before launch.
- No founding date, office locations, employee counts, certifications, or named clients are used anywhere, per instruction not to fabricate corporate facts.
- The contact form has no live backend — `lib/contact-adapter.ts` simulates a network call and is the single place to wire in a real email/CRM integration.

## Not yet built

Custom cursor, page transitions between routes, and a standalone design-tokens export for reuse outside this repo (called out in the master prompt but out of scope for this pass).
