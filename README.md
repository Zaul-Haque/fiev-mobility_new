# FiEV Mobility — Website

India's electric mobility platform. Built with Next.js 15 (App Router), React 19, TypeScript,
Tailwind CSS, and Framer Motion.

## Status

This delivery includes the **full design system, project architecture, and complete Homepage**
(all 15 sections), plus global layout (Navbar/Footer), SEO infra (metadata, sitemap, robots.txt,
JSON-LD structured data), and the shared component library used across the rest of the site.

Remaining pages (About, Fleet, Business Solutions, Partner With Us, Careers, Blog, Contact, FAQ,
Privacy Policy, Terms & Conditions) are being delivered in follow-up passes, built on top of this
same component library so they stay visually and structurally consistent.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before deploying to production

1. **Images**: This codebase ships with zero placeholder/lorem-ipsum content, but it also ships
   with **zero binary image assets** (no fake photography). Add real assets to `/public`:
   - `/public/favicon.ico`, `/public/apple-touch-icon.png`, `/public/logo.png`
   - `/public/og/og-home.png` (1200×630 Open Graph image)
   - Fleet/product photography if you want to replace the CSS-built device mockup in `AppPreview.tsx`
2. **Fonts**: Space Grotesk, Inter, and JetBrains Mono load via `next/font/google` — no manual setup needed, but confirm outbound network access to Google Fonts at build time (or switch to local font files for a fully offline build).
3. **Env vars**: none required yet. Add a `.env.local` when you wire up the contact form backend / CRM.
4. **Domain**: update `SITE_URL` in `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts` if the production domain differs from `fievmobility.com`.

## Architecture

```
app/                  Route segments (App Router), one folder per page
components/
  layout/             Navbar, Footer — persistent chrome
  sections/           Homepage sections, one component per section
  ui/                 Design-system primitives (Button, Accordion, Reveal, CountUp, etc.)
lib/
  data.ts             All site copy/content — single source of truth, no hardcoded strings in JSX
  utils.ts            cn() className merge helper
```

## Design system reference

See the project brief conversation for the full token rationale. Summary:

- **Color**: `ink #07080B` (bg) · `panel #0E1015` · `line #1C1F26` · `volt #B4FF39` (primary accent) · `ion #4D7CFF` (secondary accent)
- **Type**: Space Grotesk (display) · Inter (body) · JetBrains Mono (data/stats)
- **Radius**: 4px inputs · 12px buttons · 20px cards · pill for tags
- **Motion**: orchestrated hero stagger on load; 400–500ms scroll-reveals elsewhere; `prefers-reduced-motion` respected globally in `globals.css`
