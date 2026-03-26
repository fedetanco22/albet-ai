# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start dev server (Turbopack)
- `npm run build` — Production build
- `npm run lint` — ESLint

## Architecture

Single-page landing for ALBET AI (getalbet.ai). Next.js 16 App Router, React 19, TypeScript.

### Styling

**No Tailwind utilities.** Styling uses vanilla CSS in `src/app/globals.css` with CSS custom properties (`:root` vars). Components use semantic class names (`.hero-tag`, `.price-card`, `.nav-cta`, etc.) — not utility classes. Tailwind is installed but PostCSS plugin is disabled.

### Structure

- `src/app/layout.tsx` — Root layout with metadata/SEO (DM Sans + Space Mono via `next/font/google`)
- `src/app/page.tsx` — Composes all section components in order
- `src/app/globals.css` — All styles (CSS variables, component styles, responsive)
- `src/components/` — One component per landing section: nav, hero, problem, what, process, pricing, automations, about, cta, footer, divider, logo, json-ld
- `src/app/sitemap.ts` + `src/app/robots.ts` — SEO
- `src/components/json-ld.tsx` — Structured data (ProfessionalService, FAQPage, WebSite)

### Brand

- Domain: `getalbet.ai`
- Colors: accent `#00d4aa`, orange `#ff6b35`, bg `#0a0a0a`
- Fonts: DM Sans (body), Space Mono (mono/labels)
- Language: Spanish (rioplatense), no i18n

### Pending

- Replace `TUNUMERO` in `src/components/cta.tsx` with actual WhatsApp number
