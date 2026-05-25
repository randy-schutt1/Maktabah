# Maktabah — Project Notes

A curated Islamic knowledge discovery platform. Next.js 16 (App Router, Turbopack) + Supabase + Tailwind v4.

## Quick start

```bash
./start.sh             # runs `next dev -p 4400`, used by Forge Portal
```

Visit:
- http://localhost:4400/         — public site
- http://localhost:4400/admin    — admin shell (open access — no auth gate in MVP)

## Stack

- **Next.js 16** with App Router, Server Components, Turbopack
- **Tailwind v4** with custom Islamic palette (forest green / cream / gold) defined in `src/app/globals.css`
- **Cormorant Garamond** serif for display, **Inter** for body
- **Supabase** (project `brriajiqqbzyqjkxtotq` — "Personal Projects" org) with tables in the **public** schema
- **lucide-react** for icons

## Data model

All tables live in `public` (the `maktabah` schema was attempted first but Supabase Cloud only exposes pre-configured schemas via PostgREST). Names: `topics`, `speakers`, `series`, `content_items`, `institutions`, `content_suggestions`, `content_flags`, `search_events`, `content_view_events`.

The full schema is in migration `maktabah_schema_v1` followed by `maktabah_seed_v1` and `maktabah_move_to_public`. Seed data covers 32 topics, 8 speakers, 8 series, 19 content items (8 tafsir episodes + 11 standalone), 5 suggestions, and content flags.

## Mock auth / admin

Per goal directive: anything requiring API keys / login was built with a mock. Specifically:
- Admin routes (`/admin/*`) have no auth gate — sidebar + top bar always visible. Real auth (Supabase Auth or magic-link admin role) is the next step.
- `Add Content / Import URL` synthesizes metadata client-side instead of calling YouTube oEmbed. Replace `importMetadata()` in `src/app/admin/content/new/page.tsx` with a real `/api/import-metadata` route when ready.
- Email subscription footer form is non-functional.
- Speaker avatars use DiceBear initials; real photos can replace them in `public.speakers.avatar_url`.

## Supabase keys

In `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL` — project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — legacy anon key (RLS-enforced)

Current RLS posture: **public read for published content**, **public insert for suggestions/flags**, and a permissive `mvp full <table> write` policy that allows the open admin pages to mutate freely. **Before going live, tighten:** delete the `mvp full *` policies and replace with `auth.role() = 'admin'` checks once real auth is wired.

## Forge Portal wiring

- Whitelisted as `maktabah` (port 4400) in `forge/portfolio/forge-portal/launcher.js`
- Card lives in `forge/portfolio/forge-portal/src/data/forges.js` under the "Ilm & Mastery Forge"

## Pages built

Public: `/`, `/search`, `/topics`, `/topics/[slug]`, `/speakers`, `/speakers/[slug]`, `/series`, `/series/[slug]`, `/content/[slug]`, `/suggest`.

Admin: `/admin`, `/admin/content`, `/admin/content/new`, `/admin/content/[id]/edit`, `/admin/review`, `/admin/suggestions`, `/admin/flagged`, `/admin/topics`, `/admin/speakers`, `/admin/series`.

## Known follow-ups

1. Real auth (Supabase Auth + admin role + middleware gate on `/admin/*`).
2. Real YouTube oEmbed metadata fetcher for the Add Content flow.
3. Replace permissive RLS policies with role-based checks.
4. Topic icons currently lean on Lucide names stored in `topics.icon`; some category groupings on the Home page are alphabetical instead of curated.
5. Seed thumbnails are Unsplash placeholders — replace with real lecture thumbnails when content is curated for real.
6. `/about`, `/content-policy`, `/disclaimer`, `/privacy`, `/terms`, `/contact`, `/report` routes are linked in the footer but not yet implemented (will 404 until you add them).
