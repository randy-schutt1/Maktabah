# Balanced Topics Taxonomy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorganize the Topics page into a balanced Islamic knowledge library while preserving the New Muslim list exactly.

**Architecture:** Keep the topic taxonomy in one small shared module, use it from the public Topics page and admin topic form, and apply the approved mapping to Supabase through a repeatable script. Counts are recalculated from published content so category cards do not show stale resource totals.

**Tech Stack:** Next.js 16 App Router, TypeScript, Supabase JS, Tailwind v4, pnpm scripts.

---

## File Structure

- Create: `src/lib/topic-taxonomy.ts`
  - Owns canonical group order, group metadata, and topic-to-group mapping.
- Modify: `src/lib/types.ts`
  - Re-export the canonical category order for existing imports.
- Modify: `src/components/admin/TopicForm.tsx`
  - Use canonical category groups in the admin dropdown.
- Modify: `src/components/site/TopicDirectory.tsx`
  - Update page copy and icon mapping to the balanced library taxonomy.
- Modify: `src/app/page.tsx`
  - Update home category links so they point to the new group anchors.
- Create: `scripts/apply-balanced-taxonomy.ts`
  - Applies category groups, display labels, taglines, beginner flags, sort order, and content counts to Supabase.
- Modify: `package.json`
  - Add a `taxonomy:apply` script.

### Task 1: Shared Taxonomy Module

**Files:**
- Create: `src/lib/topic-taxonomy.ts`
- Modify: `src/lib/types.ts`

- [ ] **Step 1: Add taxonomy constants**

Create `src/lib/topic-taxonomy.ts` with canonical groups:

```ts
export const CATEGORY_GROUP_ORDER = [
  "Start Here",
  "Qur'an & Tafsir",
  "Prophet, Hadith & Companions",
  "Belief & Creed",
  "Worship & Practice",
  "Character & Spiritual Growth",
  "Family & Society",
  "Daily Life & Finance",
  "Learning & Islamic Sciences",
] as const;

export type CategoryGroup = (typeof CATEGORY_GROUP_ORDER)[number];

export const TOPIC_GROUP_BY_SLUG: Record<string, CategoryGroup> = {
  "new-muslim": "Start Here",
  quran: "Qur'an & Tafsir",
  "juz-tabarak": "Qur'an & Tafsir",
  "surah-mulk": "Qur'an & Tafsir",
  "surah-baqarah": "Qur'an & Tafsir",
  "full-quran": "Qur'an & Tafsir",
  "surah-ya-seen": "Qur'an & Tafsir",
  "surah-waqiah": "Qur'an & Tafsir",
  "surah-rahman": "Qur'an & Tafsir",
  "surah-yusuf": "Qur'an & Tafsir",
  "numbers-in-the-quran": "Qur'an & Tafsir",
  seerah: "Prophet, Hadith & Companions",
  hadiths: "Prophet, Hadith & Companions",
  "early-muslims": "Prophet, Hadith & Companions",
  women: "Prophet, Hadith & Companions",
  aqeedah: "Belief & Creed",
  "aqidah-tahawiyyah": "Belief & Creed",
  ibadah: "Worship & Practice",
  dua: "Worship & Practice",
  "arafah-and-dhul-hijjah": "Worship & Practice",
  "slaughter-and-qurbani": "Worship & Practice",
  "family-and-character": "Character & Spiritual Growth",
  "against-the-shaytan": "Character & Spiritual Growth",
  "sins-and-repentance": "Character & Spiritual Growth",
  "islam-for-kids": "Family & Society",
  "islam-for-teens": "Family & Society",
  "for-women": "Family & Society",
  dawah: "Daily Life & Finance",
  "halal-living-and-finance": "Daily Life & Finance",
  "islam-and-money": "Daily Life & Finance",
  "business-in-islam": "Daily Life & Finance",
  "finance-in-islam": "Daily Life & Finance",
  arabic: "Learning & Islamic Sciences",
  "islamic-history": "Learning & Islamic Sciences",
  "books-and-study-resources": "Learning & Islamic Sciences",
  "scholars-and-imams": "Learning & Islamic Sciences",
};
```

- [ ] **Step 2: Re-export category order**

Replace the `CATEGORY_GROUP_ORDER` definition in `src/lib/types.ts` with:

```ts
export { CATEGORY_GROUP_ORDER } from "@/lib/topic-taxonomy";
```

- [ ] **Step 3: Type check**

Run: `pnpm lint`

Expected: PASS with no lint errors.

### Task 2: Public Topic Directory Copy and Icons

**Files:**
- Modify: `src/components/site/TopicDirectory.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Update topic directory text**

Change the Topics hero copy in `TopicDirectory.tsx` to describe a balanced library:

```tsx
<h1 className="serif text-4xl md:text-5xl text-forest-deep mb-4">
  Explore by topic
</h1>
<p className="text-lg text-ink-muted max-w-2xl mx-auto leading-relaxed">
  Browse Islamic knowledge by clear subject areas, from Qur'an and worship to family, character, finance, history, and advanced study.
</p>
```

- [ ] **Step 2: Update group icon mapping**

In `TopicDirectory.tsx`, map canonical group names to icons:

```ts
const categoryIcons: Record<string, LucideIcon> = {
  "Start Here": Compass,
  "Qur'an & Tafsir": BookOpen,
  "Prophet, Hadith & Companions": Milestone,
  "Belief & Creed": Shield,
  "Worship & Practice": Sprout,
  "Character & Spiritual Growth": Sparkles,
  "Family & Society": Users,
  "Daily Life & Finance": Scale,
  "Learning & Islamic Sciences": BookMarked,
};
```

- [ ] **Step 3: Update homepage circular category links**

In `src/app/page.tsx`, update `circularCategories` href values to use the canonical anchors:

```ts
{ name: "Quran & Tafsir", href: "/topics#Qur'an%20%26%20Tafsir" }
{ name: "Seerah", href: "/topics#Prophet%2C%20Hadith%20%26%20Companions" }
{ name: "Family", href: "/topics#Family%20%26%20Society" }
{ name: "Personal Growth", href: "/topics#Character%20%26%20Spiritual%20Growth" }
{ name: "Society", href: "/topics#Daily%20Life%20%26%20Finance" }
{ name: "Finance & Work", href: "/topics#Daily%20Life%20%26%20Finance" }
```

- [ ] **Step 4: Run lint**

Run: `pnpm lint`

Expected: PASS with no lint errors.

### Task 3: Taxonomy Apply Script

**Files:**
- Create: `scripts/apply-balanced-taxonomy.ts`
- Modify: `package.json`

- [ ] **Step 1: Add script implementation**

Create `scripts/apply-balanced-taxonomy.ts` to load `.env.local`, update topic rows from `TOPIC_GROUP_BY_SLUG`, and recalculate `content_count` from published content.

- [ ] **Step 2: Add package script**

Add to `package.json` scripts:

```json
"taxonomy:apply": "tsx scripts/apply-balanced-taxonomy.ts"
```

- [ ] **Step 3: Dry read before mutation**

Run: `DOTENV_CONFIG_PATH=.env.local node -r dotenv/config -e "console.log(Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL), Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY))"`

Expected: `true true`

- [ ] **Step 4: Apply taxonomy**

Run: `pnpm taxonomy:apply`

Expected output includes:

```text
Updated 36 topics
Recalculated content counts
Unknown topic slugs: 0
```

### Task 4: Verification

**Files:**
- No new files.

- [ ] **Step 1: Confirm group distribution**

Run a Supabase read query that prints group counts.

Expected groups:

```text
Start Here
Qur'an & Tafsir
Prophet, Hadith & Companions
Belief & Creed
Worship & Practice
Character & Spiritual Growth
Family & Society
Daily Life & Finance
Learning & Islamic Sciences
```

- [ ] **Step 2: Run production checks locally**

Run: `pnpm lint`

Expected: PASS.

Run: `pnpm build`

Expected: PASS.

- [ ] **Step 3: Browser check**

Run: `./start.sh`

Open `http://localhost:4400/topics` and verify:

- New Muslim/Start Here remains visible and links to `/series/start-here-new-muslim`.
- No old group names appear: `Foundations`, `Family Life`, `Family`, `Advanced Studies`, `Finance & Work`, `Going Deeper`, `The Qur'an`.
- Topic links open without 404.
- Resource counts no longer show `0` for topics with published videos.

- [ ] **Step 4: Commit**

Run:

```bash
git add docs src scripts package.json
git commit -m "feat: balance topics taxonomy"
```

Expected: commit succeeds.

## Self-Review

Spec coverage: The plan preserves New Muslim content, defines canonical groups, maps all 36 current topics, recalculates counts, updates public labels, and verifies links.

Placeholder scan: No `TBD`, `TODO`, or unspecified implementation steps remain.

Type consistency: `CATEGORY_GROUP_ORDER`, `TOPIC_GROUP_BY_SLUG`, and `CategoryGroup` are defined in `src/lib/topic-taxonomy.ts` and reused by existing imports.
