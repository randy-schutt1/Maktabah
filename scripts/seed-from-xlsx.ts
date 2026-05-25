/**
 * Maktabah importer
 * ─────────────────
 * Reads the "Import Ready" tab of Maktabah_Import.xlsx and upserts:
 *   topics, speakers, institutions, series, content_items
 * into Supabase, using slug fields as foreign keys.
 *
 * Run:   pnpm seed
 * Env:   NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY (in .env.local)
 *        Optional: SUPABASE_SERVICE_ROLE_KEY (bypasses RLS — recommended for prod)
 */

import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import * as XLSX from "xlsx";
import { createClient } from "@supabase/supabase-js";
import { config as loadEnv } from "dotenv";

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "..");
loadEnv({ path: path.join(projectRoot, ".env.local") });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error("Missing Supabase credentials in .env.local");
  process.exit(1);
}
const sb = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false },
});

const XLSX_PATH = path.join(projectRoot, "Maktabah_Import.xlsx");
if (!fs.existsSync(XLSX_PATH)) {
  console.error(`Spreadsheet not found at ${XLSX_PATH}`);
  process.exit(1);
}

type Row = Record<string, string | number | undefined | null>;

const ICON_BY_TOPIC: Record<string, string> = {
  quran: "BookOpenText",
  hadiths: "Quote",
  aqeedah: "Compass",
  ibadah: "Sunrise",
  seerah: "BookHeart",
  "early-muslims": "Users",
  "family-character": "Heart",
  arabic: "Languages",
  "halal-living-finance": "Briefcase",
  "scholars-imams": "GraduationCap",
  "books-study-resources": "BookMarked",
  dawah: "Megaphone",
  "islamic-history": "Landmark",
  "new-muslim": "Sparkles",
  women: "Users",
};

const CATEGORY_GROUP_BY_CATEGORY: Record<string, string> = {
  Quran: "Qur'an & Tafsir",
  Hadiths: "Hadith & Sunnah",
  Aqeedah: "Foundations",
  Ibadah: "Worship",
  Seerah: "Seerah & History",
  "Early Muslims": "Seerah & History",
  "Islamic History": "Seerah & History",
  "Family & Character": "Family",
  Women: "Family",
  Arabic: "Advanced Studies",
  "Books & Study Resources": "Advanced Studies",
  "Scholars & Imams": "Advanced Studies",
  Dawah: "Society",
  "New Muslim": "Foundations",
  "Halal Living & Finance": "Finance & Work",
  "Knowing Allah": "Foundations",
  "Seerah & Biographies": "Seerah & History",
};

function s(v: unknown): string | null {
  if (v === undefined || v === null) return null;
  const t = String(v).trim();
  return t.length ? t : null;
}

function bool(v: unknown): boolean {
  return s(v)?.toLowerCase() === "yes";
}

function splitTags(v: unknown): string[] {
  const t = s(v);
  if (!t) return [];
  return t
    .split(/[;,]/g)
    .map((x) => x.trim())
    .filter(Boolean);
}

function unique<T>(arr: T[], key: (t: T) => string): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of arr) {
    const k = key(item);
    if (!seen.has(k)) {
      seen.add(k);
      out.push(item);
    }
  }
  return out;
}

function pluralize(label: string, count: number) {
  return `${count} ${label}${count === 1 ? "" : "s"}`;
}

async function main() {
  console.log("Reading", XLSX_PATH);
  const wb = XLSX.readFile(XLSX_PATH);
  const sheet = wb.Sheets["Import Ready"];
  if (!sheet) throw new Error("'Import Ready' sheet not found");
  const rows = XLSX.utils.sheet_to_json<Row>(sheet, { defval: null });
  console.log(`Parsed ${rows.length} rows from 'Import Ready'`);

  // Pre-process rows to map topic slugs dynamically based on subject and titles
  const processedRows: Row[] = rows.map((r) => {
    let topicSlug = s(r.topic_slug) || "";
    const subj = s(r.subject) || "";
    const sGroup = s(r.series_group) || "";
    const titleStr = s(r.resource_title) || "";
    const descStr = s(r.description) || "";

    // 1. Map Prophets AS biographies from aqeedah to seerah
    if (
      topicSlug === "aqeedah" &&
      (subj.includes("Stories of the Prophets") ||
        subj.includes("Prophets and Demons") ||
        sGroup.includes("Stories of the Prophets") ||
        sGroup.includes("Prophets & Demons"))
    ) {
      topicSlug = "seerah";
    }

    // 2. Map early-muslims and scholars-and-imams to seerah
    if (topicSlug === "early-muslims" || topicSlug === "scholars-and-imams") {
      topicSlug = "seerah";
    }

    // 3. Map Allah-related aqeedah to the new "allah" topic
    if (topicSlug === "aqeedah") {
      const isAllahRelated =
        subj.includes("Knowing Allah") ||
        subj.includes("Names of Allah") ||
        subj.includes("Angels") ||
        subj.includes("Allah and the Cosmos") ||
        subj.includes("Tawakkul") ||
        sGroup.includes("Knowing Allah") ||
        sGroup.includes("Names") ||
        sGroup.includes("Cosmos") ||
        sGroup.includes("Tawakkul") ||
        titleStr.toLowerCase().includes("know allah") ||
        titleStr.toLowerCase().includes("knowing allah") ||
        titleStr.toLowerCase().includes("get to know allah") ||
        titleStr.toLowerCase().includes("who is allah") ||
        titleStr.toLowerCase().includes("allah's name") ||
        titleStr.toLowerCase().includes("names of allah") ||
        descStr.toLowerCase().includes("get to know allah") ||
        descStr.toLowerCase().includes("knowing allah");

      if (isAllahRelated) {
        topicSlug = "allah";
      }
    }

    return {
      ...r,
      topic_slug: topicSlug || null,
      category: topicSlug === "allah" ? "Knowing Allah" : (topicSlug === "seerah" ? "Seerah & Biographies" : r.category),
    };
  });

  // ── 1. Topics ─────────────────────────────────────────────
  const topics = unique(
    processedRows
      .filter((r) => s(r.topic_slug))
      .map((r) => {
        const cat = s(r.category) || "Other";
        return {
          slug: s(r.topic_slug)!,
          name: cat,
          description: `Curated ${cat.toLowerCase()} content from trusted scholars and channels.`,
          category_group: CATEGORY_GROUP_BY_CATEGORY[cat] || cat,
          icon: ICON_BY_TOPIC[s(r.topic_slug)!] || "BookOpen",
          beginner_friendly: ["quran", "ibadah", "seerah", "aqeedah", "allah", "new-muslim"].includes(s(r.topic_slug)!),
          is_featured: ["quran", "seerah", "ibadah", "aqeedah", "allah", "hadiths", "family-character"].includes(s(r.topic_slug)!),
          is_active: true,
        };
      }),
    (t) => t.slug
  );
  console.log(`Upserting ${topics.length} topics…`);
  await upsert("topics", topics);

  // ── 2. Institutions ──────────────────────────────────────
  const institutions = unique(
    processedRows
      .filter((r) => s(r.institution_or_channel))
      .map((r) => {
        const name = s(r.institution_or_channel)!;
        return {
          slug: slugify(name),
          name,
          status_label: "manually_reviewed",
          is_active: true,
        };
      }),
    (i) => i.slug
  );
  console.log(`Upserting ${institutions.length} institutions…`);
  await upsert("institutions", institutions);

  // ── 3. Speakers ───────────────────────────────────────────
  const speakerRows = processedRows.filter((r) => s(r.speaker_slug));
  const speakers = unique(
    speakerRows.map((r) => {
      const name = s(r.speaker_or_reciter) || s(r.speaker_slug)!;
      const initials = name
        .split(/\s+/)
        .map((x) => x[0])
        .join("")
        .slice(0, 3)
        .toUpperCase();
      return {
        slug: s(r.speaker_slug)!,
        name,
        short_role: roleFromCategory(s(r.category)),
        bio: `${name} — known for content on ${s(r.category)?.toLowerCase() || "Islamic knowledge"}.`,
        affiliation: s(r.institution_or_channel),
        avatar_url: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
          initials
        )}&backgroundColor=1b4332&textColor=ffffff`,
        primary_language: s(r.language) || "English",
        official_youtube_url: null,
        status_label: "manually_reviewed",
        topics: Array.from(
          new Set(
            speakerRows
              .filter((x) => s(x.speaker_slug) === s(r.speaker_slug))
              .map((x) => s(x.category))
              .filter(Boolean) as string[]
          )
        ).slice(0, 5),
        is_active: true,
      };
    }),
    (sp) => sp.slug
  );
  console.log(`Upserting ${speakers.length} speakers…`);
  await upsert("speakers", speakers);

  // load id maps
  const topicMap = await idMap("topics");
  const speakerMap = await idMap("speakers");
  const institutionMap = await idMap("institutions");

  // ── 4. Series ─────────────────────────────────────────────
  // group rows by series_slug to derive level / language / total_episodes / dominant speaker
  const seriesGroups = new Map<string, Row[]>();
  for (const r of processedRows) {
    const slug = s(r.series_slug);
    if (!slug) continue;
    const arr = seriesGroups.get(slug) || [];
    arr.push(r);
    seriesGroups.set(slug, arr);
  }
  const series = Array.from(seriesGroups.entries()).map(([slug, group]) => {
    const first = group[0];
    const dominantSpeaker = mode(group.map((g) => s(g.speaker_slug)).filter(Boolean) as string[]);
    const dominantTopic = mode(group.map((g) => s(g.topic_slug)).filter(Boolean) as string[]);
    const cat = s(first.category) || "Other";
    return {
      slug,
      title: s(first.series_group) || titleCase(slug),
      description: `A curated series exploring ${s(first.subject) || s(first.primary_topic) || cat}. ${pluralize("episode", group.length)}.`,
      thumbnail_url: thumbnailForVideo(s(group[0].video_id)),
      speaker_id: dominantSpeaker ? speakerMap.get(dominantSpeaker) || null : null,
      primary_topic_id: dominantTopic ? topicMap.get(dominantTopic) || null : null,
      language: s(first.language) || "English",
      level: s(first.level) || "General",
      total_episodes: group.length,
      episode_count: group.length,
      estimated_total_duration_seconds: group.length * 1800,
      subject: s(first.subject),
      category_group: CATEGORY_GROUP_BY_CATEGORY[cat] || cat,
      is_active: true,
      is_featured: group.length >= 5,
    };
  });
  console.log(`Upserting ${series.length} series…`);
  await upsert("series", series);
  const seriesMap = await idMap("series");

  // ── 5. Content items ─────────────────────────────────────
  // Episode numbering: per series_slug, order by row order (sheet order)
  const epCounter = new Map<string, number>();
  const items = processedRows
    .filter((r) => s(r.resource_slug))
    .map((r, idx) => {
      const sSlug = s(r.series_slug);
      let episodeNumber: number | null = null;
      if (sSlug) {
        const n = (epCounter.get(sSlug) || 0) + 1;
        epCounter.set(sSlug, n);
        episodeNumber = n;
      }
      const baseSlug = s(r.resource_slug)!;
      // Guarantee global uniqueness when the spreadsheet repeats slugs
      const dedupSlug = `${baseSlug}-${idx + 1}`;
      return {
        slug: dedupSlug,
        title: s(r.resource_title) || titleCase(baseSlug),
        description: s(r.description),
        source_url: s(r.source_url) || "",
        embed_url: s(r.embed_url),
        video_id: s(r.video_id),
        source_platform: s(r.platform) || "YouTube",
        thumbnail_url: thumbnailForVideo(s(r.video_id)),
        language: s(r.language) || "English",
        content_type: s(r.content_type) || "Lecture",
        level: s(r.level) || "General",
        format: s(r.format),
        source_type: s(r.source_type),
        subject: s(r.subject) || s(r.primary_topic),
        primary_topic_id: topicMap.get(s(r.topic_slug) || "") || null,
        speaker_id: speakerMap.get(s(r.speaker_slug) || "") || null,
        institution_id: institutionMap.get(slugify(s(r.institution_or_channel) || "")) || null,
        series_id: sSlug ? seriesMap.get(sSlug) || null : null,
        episode_number: episodeNumber,
        tags: splitTags(r.tags),
        secondary_topics: s(r.primary_topic) ? [s(r.primary_topic)!] : [],
        priority: s(r.priority) || "MVP",
        sensitive_topic: bool(r.sensitive_topic),
        resource_variant: s(r.resource_variant),
        review_status: "reviewed",
        publication_status: "published",
        published_at: new Date().toISOString(),
        internal_notes: s(r.notes),
      };
    });
  console.log(`Upserting ${items.length} content items…`);
  await upsertChunked("content_items", items, 100);

  // ── 6. Recompute counts ───────────────────────────────────
  console.log("Updating per-topic content counts…");
  const topicList = await sb.from("topics").select("id, name, slug");
  if (topicList.data) {
    let successCount = 0;
    for (const topic of topicList.data) {
      const { count, error } = await sb
        .from("content_items")
        .select("id", { count: "exact", head: true })
        .eq("primary_topic_id", topic.id)
        .eq("publication_status", "published");
      if (error) {
        console.error(`Failed to count for topic ${topic.name}:`, error.message);
      } else {
        await sb.from("topics").update({ content_count: count || 0 }).eq("id", topic.id);
        console.log(`  Topic ${topic.slug}: ${count} published items`);
        successCount++;
      }
    }
    console.log(`Done. Topics with content updated: ${successCount}`);
  }
  console.log("✓ Seed complete.");
}

async function upsert(table: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const { error } = await sb.from(table).upsert(rows, { onConflict: "slug" });
  if (error) {
    console.error(`Failed to upsert ${table}:`, error.message);
    throw error;
  }
}

async function upsertChunked(
  table: string,
  rows: Record<string, unknown>[],
  size: number
) {
  for (let i = 0; i < rows.length; i += size) {
    const chunk = rows.slice(i, i + size);
    const { error } = await sb.from(table).upsert(chunk, { onConflict: "slug" });
    if (error) {
      console.error(`Failed to upsert ${table} chunk ${i}/${rows.length}:`, error.message);
      throw error;
    }
    console.log(`  ${table}: ${i + chunk.length}/${rows.length}`);
  }
}

async function idMap(table: string): Promise<Map<string, string>> {
  const { data, error } = await sb.from(table).select("id,slug");
  if (error) throw error;
  return new Map((data || []).map((r: { id: string; slug: string }) => [r.slug, r.id]));
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function titleCase(slug: string): string {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function mode<T>(arr: T[]): T | null {
  if (!arr.length) return null;
  const counts = new Map<T, number>();
  let best: T = arr[0];
  let bestN = 0;
  for (const x of arr) {
    const n = (counts.get(x) || 0) + 1;
    counts.set(x, n);
    if (n > bestN) {
      best = x;
      bestN = n;
    }
  }
  return best;
}

function roleFromCategory(cat: string | null): string {
  switch (cat) {
    case "Quran":
      return "Reciter & Qur'an Teacher";
    case "Hadiths":
      return "Hadith Scholar";
    case "Aqeedah":
      return "Theologian";
    case "Seerah":
    case "Early Muslims":
    case "Islamic History":
      return "Historian & Lecturer";
    case "Arabic":
      return "Arabic Teacher";
    case "Family & Character":
    case "Women":
      return "Family & Tazkiyah Speaker";
    case "Halal Living & Finance":
      return "Islamic Finance Educator";
    case "Scholars & Imams":
      return "Scholar";
    case "Dawah":
      return "Dawah Speaker";
    default:
      return "Educator";
  }
}

function thumbnailForVideo(videoId: string | null): string | null {
  if (!videoId) return null;
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
