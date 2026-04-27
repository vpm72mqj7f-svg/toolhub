@AGENTS.md

# ToolHub — Programmatic SEO Online Tools

## Tech Stack
- Next.js 16 (App Router) + TypeScript + Tailwind CSS
- All tools run client-side (no backend)
- Deploy: Vercel (free tier)
- Monetization: Google AdSense

## Architecture
- `lib/tools-data.ts` — Single source of truth for all 25+ tool definitions (slug, title, keywords, FAQs, component name)
- `app/tools/[slug]/page.tsx` — Dynamic route, generates all tool pages via `generateStaticParams`
- `components/tools/` — One component per tool, loaded via `next/dynamic`
- `lib/seo.ts` — Metadata generation, JSON-LD schemas (WebApplication, FAQPage, BreadcrumbList)

## Conventions
- Tool components: PascalCase, `'use client'`, in `components/tools/`
- Tool data entries: kebab-case slugs, 150-160 char meta descriptions, long-tail keywords
- Ad slots: AdBanner (header), AdSidebar (desktop), AdInContent (between input/output), AdAnchor (mobile)
- Dark mode: Tailwind `dark:` variant with `class` strategy

## Build & Test
- `npm run dev` — Dev server
- `npm run build` — Production build (verify all pages statically generated)
- `npm run lint` — ESLint

## SEO Checklist
- Unique meta description per tool (150-160 chars)
- Canonical URL per page
- JSON-LD WebApplication + FAQPage schema
- Static generation via generateStaticParams
- Internal linking via related tools sidebar
- FAQ content on each tool page
