# Maktabah — Project Notes

A curated Islamic knowledge discovery platform. Next.js 16 (App Router, Turbopack) + Supabase + Tailwind v4.

## Quick start

```bash
./start.sh             # runs `next dev -p 4400`, used by Forge Portal
pnpm seed              # imports Maktabah_Import.xlsx → topics/speakers/series/content_items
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

Migrations applied:
- `maktabah_schema_v1` — base tables + RLS read policies
- `maktabah_move_to_public` — moved everything from `maktabah` schema to `public`
- `maktabah_admin_write_policies` — permissive `mvp full ... write` policies (so the importer + open admin can mutate)
- `maktabah_import_columns_v1` — added `video_id`, `source_type`, `format`, `subject`, `priority`, `sensitive_topic`, `resource_variant` to `content_items`; `subject`, `category_group`, `episode_count` to `series`

The original demo seed (`maktabah_seed_v1`) has been wiped. Current live data comes from `Maktabah_Import.xlsx` via the seeder.

## Seeding from the spreadsheet

`Maktabah_Import.xlsx` lives in the project root. Reading the **Import Ready** tab yields 281 fully-enriched rows. The seeder (`scripts/seed-from-xlsx.ts`, run via `pnpm seed`) derives and upserts:

- **15 topics** — unique `topic_slug`, grouped under `category_group` mapped from `category`
- **133 institutions** — unique `institution_or_channel`
- **110 speakers** — unique `speaker_slug` with role, language, affiliation, DiceBear avatar
- **109 series** — unique `series_slug` with dominant speaker + topic, level/language inherited from first episode
- **281 content items** — full row payload with `video_id`, `embed_url`, tailored `description`, tags, episode numbering per series, and YouTube `hqdefault.jpg` thumbnails

The seeder is idempotent — re-runs upsert on `slug`. Content slugs are suffixed with their row index because the spreadsheet has a few intentional duplicates (e.g. two `juz-amma` recitations by different reciters).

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

### Premium upgrades (2026-05-24)

- **`/content/[slug]`** — `VideoFrame` with theater-mode overlay, drop-cap Cormorant description, full tag grid linking to `/search?q=<tag>`, "Watch on YouTube" with Youtube glyph, Share/Save actions, About-the-Speaker + Source/Channel + Disclaimer sidebar cards.
- **`/series/[slug]`** — `SeriesPlaylist` client component: main embedded player at top, sticky right-rail playlist with per-episode filter input, progress bar, played-state tracking in `localStorage`. Clicking an episode swaps the iframe `src` in place without navigation; "Up next" jumps to the next episode and smooth-scrolls back to the player. Theater mode in the same fixed-overlay pattern.
- **`/topics/[slug]`** — `TopicFilters` client component: multi-select chip filters for Beginner-Friendly, level, content type, and per-speaker (collapsed past 8 speakers). Disabled chips when a filter would produce zero results. Forest-green hero with gold radial accent.

### Admin write-mode + thumbnail polish (2026-05-25)

- **Admin login gate.** `src/proxy.ts` is the Next 16 proxy (renamed from `middleware.ts` — the old name is deprecated in Next 16). Runs on `nodejs` runtime so it can use `node:crypto` for HMAC cookie verification. Any non-`/admin/login` route under `/admin/*` redirects to the login page when the `maktabah_admin` cookie is missing or invalid. Sign-in cookie is signed with HMAC-SHA-256 keyed off `ADMIN_PASSWORD` (see `src/lib/auth.ts`) with a 14-day TTL.
- **Admin CRUD.** New server actions in `src/lib/admin-actions.ts` (`upsertTopic`/`deleteTopic`, `upsertSpeaker`/`deleteSpeaker`, `upsertSeries`/`deleteSeries`, `deleteContent`/`toggleContentFeatured`/`publishContent`) — every action calls `requireAdmin()` first and `revalidatePath()` after. Topic/speaker/series CRUD UIs live at `/admin/{topics,speakers,series}/{new,[id]/edit}`. Star icon on the content table toggles `is_home_featured`, check icon publishes a draft.
- **"Add Content" now uses live dropdowns** for topic / speaker / series populated from the DB instead of hardcoded options. "Publish Now" jumps straight to `publication_status='published'` so the new row appears immediately on the site.
- **Real YouTube metadata.** `/api/import-metadata` calls `fetchVideoMetadata()` in `src/lib/youtube.ts`, which prefers the YouTube Data API v3 (`videos.list?part=snippet,contentDetails` — uses the same `YOUTUBE_API_KEY` as playlists), then falls back to oEmbed, then to a graceful YouTube-id-only stub. Smoke-tested against a real video — pulls title, description, channel, duration, and best-available thumbnail.
- **`Thumbnail` fallback component.** `src/components/site/Thumbnail.tsx` swaps to a deterministic forest/gold gradient with serif initials whenever an `<img>` fails to load — used in `ContentCard`, `SeriesCard`, `FeaturedContentCard`, `ResultRow`, the `SeriesPlaylist` sidebar, and the series-detail hero. Removed videos and playlist-IDs (which have no hqdefault) now show a tasteful placeholder instead of a blank grey rectangle.
- **SearchBar URL sync.** Now reads `q` from `useSearchParams` and resets to it whenever the URL changes (except while the input is focused). New ✕ clear button blanks the input and, on the search page, drops the `q` param to reset results.
- **Other UI polish.** Removed the duplicate forest "Watch on YouTube" CTA on content detail (the embed already provides it). Removed the "hand-authored learning path" banner on the curated roadmap. Removed the home hero's flanking house images and the "Islamic knowledge, curated for you." marquee. Removed the "Manually reviewed" tag from speaker rows.

### New-Muslim-first redesign (2026-05-25)

- **Hand-picked Home featured rail.** Migration `maktabah_featured_and_friendly_labels` adds `content_items.is_home_featured` + `home_featured_order`. Currently set on 7 rows (Seerah, Makkah Live, Juz Amma Alafasy, Get to Know Allah, Jannah, Bayyinah 50%, How to Pray). The Home page renders them in a bento grid (1 large + 6 small) via `fetchFeaturedHomeContent()` and `FeaturedContentCard`.
- **Curated "Start Here: A New Muslim Roadmap" series.** Defined in `src/lib/curated.ts` as a 10-step path (Islam 101 → Shahada → 5 Pillars → Knowing Allah → The Prophet ﷺ → How to Pray → Wudu → Juz Amma → Halal & Haram → Your First Ramadan). Lives at `/series/start-here-new-muslim` via the `CuratedSeriesPage` renderer (`src/app/series/[slug]/curated-page.tsx`). The episodes are overlaid on existing `content_items` by slug — no duplicate rows are created and no other series memberships are mutated. A forest-green promo card on the Home page links into it.
- **Friendlier topic labels & 8 buckets.** `topics` gains `display_name` and `tagline` columns. Each of the 15 seeded topics now has a new-Muslim-friendly display name (e.g. "Aqeedah" → "Knowing Allah", "Hadiths" → "Words of the Prophet ﷺ", "Ibadah" → "How to Worship") and a one-line tagline. Topics group into 8 canonical buckets ordered for navigation flow: **Start Here · The Qur'an · The Prophet ﷺ · Worship · Belief & Faith · Family Life · Daily Life · Going Deeper** (`CATEGORY_GROUP_ORDER` in `lib/types.ts`). `topicLabel()` helper resolves display vs legacy name. The Topics directory page (`/topics`) renders the buckets in this order with topic taglines under each.
- **Slug normalization.** The Arabic ligature `ﷺ` in slugs was URL-unsafe; rows have been rewritten to use `-saw-` (e.g. `seerah-of-the-prophet-muhammad-saw-complete-series-56`).

### YouTube playlist expansion (2026-05-24)

`src/lib/youtube.ts` exposes `fetchPlaylistItems(playlistId, { fallbackTitle, max })` and `isPlaylistId(s)`.

- **Live path** — when `YOUTUBE_API_KEY` is in `.env.local`, it calls `youtube/v3/playlistItems?part=snippet,contentDetails` with `fetch(..., { next: { revalidate: 3600, tags: ['yt-playlist:<id>'] } })`, returning up to 50 videos with channel-supplied titles, descriptions, and `maxres/standard/high/medium` thumbnails.
- **Mock path** — when the key is missing or the API errors, it returns 10 styled mock episodes (`MOCK_TOPICS` with serif titles like "Introduction & Why This Matters", "The Foundations", "Going Deeper") with inline SVG gradient thumbnails in the forest/gold palette.

`/series/[slug]` detects the first content_item where `format='Playlist'` and `video_id` matches `^(PL|UU|FL|LL|RD|OL|PU)[A-Za-z0-9_-]{10,}$`, calls the service, and feeds the resulting videos into `SeriesPlaylist` instead of the static episode rows. An info banner above the playlist tells you whether you're seeing live or mock data and links out to the YouTube playlist either way.

## Known follow-ups

1. Real auth (Supabase Auth + admin role + middleware gate on `/admin/*`).
2. Real YouTube oEmbed metadata fetcher for the Add Content flow.
3. Replace permissive RLS policies with role-based checks.
4. Topic icons currently lean on Lucide names stored in `topics.icon`; some category groupings on the Home page are alphabetical instead of curated.
5. Seed thumbnails are Unsplash placeholders — replace with real lecture thumbnails when content is curated for real.
6. `/about`, `/content-policy`, `/disclaimer`, `/privacy`, `/terms`, `/contact`, `/report` routes are linked in the footer but not yet implemented (will 404 until you add them).
7. Some series and content thumbnails fall back to `https://i.ytimg.com/vi/<video_id>/hqdefault.jpg` which 404s for a small number of unlisted/removed videos — graceful fallback to alt text. The Add Content / metadata-fetch flow should replace these with `maxresdefault` + cached uploads when wired.
8. The "Needs Human Review" tab of the spreadsheet (87 additional rows) is not yet ingested — extend `scripts/seed-from-xlsx.ts` to pull both sheets when you're ready.
