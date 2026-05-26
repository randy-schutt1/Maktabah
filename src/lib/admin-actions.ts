"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getSupabaseAdmin } from "./supabase";
import { ADMIN_COOKIE, verifyCookieValue } from "./auth";
import { slugify } from "./utils";

async function requireAdmin() {
  const jar = await cookies();
  if (!verifyCookieValue(jar.get(ADMIN_COOKIE)?.value)) {
    redirect("/admin/login");
  }
}

function stringOrNull(v: FormDataEntryValue | null): string | null {
  const s = (v ?? "").toString().trim();
  return s.length ? s : null;
}

function parseTagList(v: FormDataEntryValue | null): string[] {
  return (v ?? "")
    .toString()
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

// ─── Topics ──────────────────────────────────────────────────

export async function upsertTopic(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  const name = stringOrNull(formData.get("name"));
  if (!name) throw new Error("Topic name is required");
  const payload = {
    name,
    slug: stringOrNull(formData.get("slug")) || slugify(name),
    display_name: stringOrNull(formData.get("display_name")),
    tagline: stringOrNull(formData.get("tagline")),
    description: stringOrNull(formData.get("description")),
    category_group: stringOrNull(formData.get("category_group")),
    icon: stringOrNull(formData.get("icon")) || "BookOpen",
    beginner_friendly: formData.get("beginner_friendly") === "on",
    is_featured: formData.get("is_featured") === "on",
    is_active: true,
  };

  const sb = getSupabaseAdmin();
  if (id) {
    await sb.from("topics").update(payload).eq("id", id);
  } else {
    await sb.from("topics").insert(payload);
  }
  revalidatePath("/admin/topics");
  revalidatePath("/topics");
  redirect("/admin/topics");
}

export async function deleteTopic(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  if (!id) return;
  const sb = getSupabaseAdmin();
  await sb.from("topics").delete().eq("id", id);
  revalidatePath("/admin/topics");
  revalidatePath("/topics");
}

// ─── Speakers ────────────────────────────────────────────────

export async function upsertSpeaker(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  const name = stringOrNull(formData.get("name"));
  if (!name) throw new Error("Speaker name is required");
  const payload = {
    name,
    slug: stringOrNull(formData.get("slug")) || slugify(name),
    short_role: stringOrNull(formData.get("short_role")),
    bio: stringOrNull(formData.get("bio")),
    affiliation: stringOrNull(formData.get("affiliation")),
    primary_language: stringOrNull(formData.get("primary_language")) || "English",
    avatar_url:
      stringOrNull(formData.get("avatar_url")) ||
      `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=1b4332&textColor=ffffff`,
    official_website_url: stringOrNull(formData.get("official_website_url")),
    official_youtube_url: stringOrNull(formData.get("official_youtube_url")),
    status_label: stringOrNull(formData.get("status_label")) || "manually_reviewed",
    topics: parseTagList(formData.get("topics")),
    is_active: true,
  };

  const sb = getSupabaseAdmin();
  if (id) {
    await sb.from("speakers").update(payload).eq("id", id);
  } else {
    await sb.from("speakers").insert(payload);
  }
  revalidatePath("/admin/speakers");
  revalidatePath("/speakers");
  redirect("/admin/speakers");
}

export async function deleteSpeaker(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  if (!id) return;
  const sb = getSupabaseAdmin();
  await sb.from("speakers").delete().eq("id", id);
  revalidatePath("/admin/speakers");
  revalidatePath("/speakers");
}

// ─── Series ──────────────────────────────────────────────────

export async function upsertSeries(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  const title = stringOrNull(formData.get("title"));
  if (!title) throw new Error("Series title is required");
  const payload = {
    title,
    slug: stringOrNull(formData.get("slug")) || slugify(title),
    description: stringOrNull(formData.get("description")),
    thumbnail_url: stringOrNull(formData.get("thumbnail_url")),
    speaker_id: stringOrNull(formData.get("speaker_id")),
    primary_topic_id: stringOrNull(formData.get("primary_topic_id")),
    language: stringOrNull(formData.get("language")) || "English",
    level: stringOrNull(formData.get("level")) || "General",
    is_featured: formData.get("is_featured") === "on",
    is_active: true,
  };

  const sb = getSupabaseAdmin();
  if (id) {
    await sb.from("series").update(payload).eq("id", id);
  } else {
    await sb.from("series").insert(payload);
  }
  revalidatePath("/admin/series");
  revalidatePath("/series");
  redirect("/admin/series");
}

export async function deleteSeries(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  if (!id) return;
  const sb = getSupabaseAdmin();
  await sb.from("series").delete().eq("id", id);
  revalidatePath("/admin/series");
  revalidatePath("/series");
}

// ─── Content items ───────────────────────────────────────────

export async function deleteContent(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  if (!id) return;
  const sb = getSupabaseAdmin();
  await sb.from("content_items").delete().eq("id", id);
  revalidatePath("/admin/content");
  revalidatePath("/search");
}

async function nextFeaturedOrder(sb: ReturnType<typeof getSupabaseAdmin>) {
  const { data } = await sb
    .from("content_items")
    .select("home_featured_order")
    .order("home_featured_order", { ascending: false, nullsFirst: false })
    .limit(1)
    .maybeSingle();
  return ((data?.home_featured_order as number | null) ?? 0) + 1;
}

export async function toggleContentFeatured(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  if (!id) return;
  const sb = getSupabaseAdmin();
  const { data } = await sb
    .from("content_items")
    .select("is_home_featured")
    .eq("id", id)
    .maybeSingle();
  const flag = !(data?.is_home_featured ?? false);
  if (flag) {
    const order = await nextFeaturedOrder(sb);
    await sb
      .from("content_items")
      .update({ is_home_featured: true, home_featured_order: order })
      .eq("id", id);
  } else {
    await sb
      .from("content_items")
      .update({ is_home_featured: false, home_featured_order: null })
      .eq("id", id);
  }
  revalidatePath("/admin/content");
  revalidatePath("/admin/featured");
  revalidatePath("/");
}

// ─── Site content (admin-editable copy) ──────────────────────

/**
 * Update one site_content row.
 * formData: id, value
 */
export async function upsertSiteContent(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  const value = (formData.get("value") ?? "").toString();
  if (!id) return;
  const sb = getSupabaseAdmin();
  await sb
    .from("site_content")
    .update({ value, updated_at: new Date().toISOString() })
    .eq("id", id);
  updateTag("site_content");
  // The slot can render anywhere — bust the routes we know about.
  revalidatePath("/", "layout");
}

// ─── Site suggestions (improvements + issues) ────────────────

export async function setSiteSuggestionStatus(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  const status = stringOrNull(formData.get("status"));
  if (!id || !status) return;
  const sb = getSupabaseAdmin();
  await sb
    .from("site_suggestions")
    .update({ status, reviewed_at: new Date().toISOString() })
    .eq("id", id);
  revalidatePath("/admin/site-suggestions");
}

// ─── Bulk featured ───────────────────────────────────────────

/**
 * Mark/unmark a batch of content_items as home-featured.
 * formData: ids (comma-separated UUIDs), action ('feature' | 'unfeature').
 */
export async function bulkSetContentFeatured(formData: FormData) {
  await requireAdmin();
  const idsRaw = (formData.get("ids") || "").toString();
  const action = (formData.get("action") || "").toString();
  const ids = idsRaw.split(",").map((s) => s.trim()).filter(Boolean);
  if (!ids.length) return;
  const sb = getSupabaseAdmin();
  if (action === "feature") {
    const startOrder = await nextFeaturedOrder(sb);
    await Promise.all(
      ids.map((id, i) =>
        sb
          .from("content_items")
          .update({
            is_home_featured: true,
            home_featured_order: startOrder + i,
          })
          .eq("id", id)
      )
    );
  } else {
    await sb
      .from("content_items")
      .update({ is_home_featured: false, home_featured_order: null })
      .in("id", ids);
  }
  revalidatePath("/admin/featured");
  revalidatePath("/admin/content");
  revalidatePath("/");
}

/**
 * Mark/unmark a batch of series as featured.
 */
/** Swap two featured rows' order values. Generic for content_items and series. */
async function swapFeaturedOrder(
  table: "content_items" | "series",
  orderColumn: "home_featured_order" | "featured_order",
  id: string,
  direction: "up" | "down"
) {
  const sb = getSupabaseAdmin();
  const { data: self } = await sb
    .from(table)
    .select(`id, ${orderColumn}`)
    .eq("id", id)
    .maybeSingle();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const selfOrder = (self as any)?.[orderColumn] as number | null;
  if (selfOrder == null) return;

  const neighbor = await sb
    .from(table)
    .select(`id, ${orderColumn}`)
    .order(orderColumn, { ascending: direction === "down" })
    .gt(orderColumn, direction === "down" ? selfOrder : -1)
    .lt(orderColumn, direction === "up" ? selfOrder : 1_000_000_000)
    .limit(1)
    .maybeSingle();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const nRow = neighbor.data as any;
  if (!nRow) return;

  await Promise.all([
    sb.from(table).update({ [orderColumn]: nRow[orderColumn] }).eq("id", id),
    sb.from(table).update({ [orderColumn]: selfOrder }).eq("id", nRow.id),
  ]);
}

export async function moveFeaturedContent(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  const direction = formData.get("direction") === "up" ? "up" : "down";
  if (!id) return;
  await swapFeaturedOrder("content_items", "home_featured_order", id, direction);
  revalidatePath("/admin/featured");
  revalidatePath("/");
}

export async function moveFeaturedSeries(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  const direction = formData.get("direction") === "up" ? "up" : "down";
  if (!id) return;
  await swapFeaturedOrder("series", "featured_order", id, direction);
  revalidatePath("/admin/featured");
  revalidatePath("/");
}

/** Rewrite the entire featured order from a drag-and-drop reorder. */
async function reorderFeatured(
  table: "content_items" | "series",
  orderColumn: "home_featured_order" | "featured_order",
  ids: string[]
) {
  if (!ids.length) return;
  const sb = getSupabaseAdmin();
  await Promise.all(
    ids.map((id, i) =>
      sb
        .from(table)
        .update({ [orderColumn]: i + 1 })
        .eq("id", id)
    )
  );
}

export async function reorderFeaturedContent(formData: FormData) {
  await requireAdmin();
  const idsRaw = (formData.get("ids") || "").toString();
  const ids = idsRaw.split(",").map((s) => s.trim()).filter(Boolean);
  await reorderFeatured("content_items", "home_featured_order", ids);
  revalidatePath("/admin/featured");
  revalidatePath("/");
}

export async function reorderFeaturedSeries(formData: FormData) {
  await requireAdmin();
  const idsRaw = (formData.get("ids") || "").toString();
  const ids = idsRaw.split(",").map((s) => s.trim()).filter(Boolean);
  await reorderFeatured("series", "featured_order", ids);
  revalidatePath("/admin/featured");
  revalidatePath("/");
}

async function nextSeriesFeaturedOrder(sb: ReturnType<typeof getSupabaseAdmin>) {
  const { data } = await sb
    .from("series")
    .select("featured_order")
    .order("featured_order", { ascending: false, nullsFirst: false })
    .limit(1)
    .maybeSingle();
  return ((data?.featured_order as number | null) ?? 0) + 1;
}

export async function bulkSetSeriesFeatured(formData: FormData) {
  await requireAdmin();
  const idsRaw = (formData.get("ids") || "").toString();
  const action = (formData.get("action") || "").toString();
  const ids = idsRaw.split(",").map((s) => s.trim()).filter(Boolean);
  if (!ids.length) return;
  const sb = getSupabaseAdmin();
  if (action === "feature") {
    const startOrder = await nextSeriesFeaturedOrder(sb);
    await Promise.all(
      ids.map((id, i) =>
        sb
          .from("series")
          .update({ is_featured: true, featured_order: startOrder + i })
          .eq("id", id)
      )
    );
  } else {
    await sb
      .from("series")
      .update({ is_featured: false, featured_order: null })
      .in("id", ids);
  }
  revalidatePath("/admin/featured");
  revalidatePath("/admin/series");
  revalidatePath("/");
  revalidatePath("/topics");
}

// ─── Create content from the Add Content form ────────────────

type CreateContentInput = {
  title: string;
  description: string;
  source_url: string;
  embed_url: string | null;
  source_platform: string | null;
  thumbnail_url: string | null;
  duration_seconds: number | null;
  language: string;
  content_type: string;
  level: string;
  video_id: string | null;
  primary_topic_id: string | null;
  speaker_id: string | null;
  series_id: string | null;
  episode_number: number | null;
  tags: string[];
  asDraft: boolean;
};

export async function createContentItem(input: CreateContentInput) {
  await requireAdmin();
  const sb = getSupabaseAdmin();
  const slug =
    slugify(input.title) + "-" + Math.random().toString(36).slice(2, 6);
  const { error } = await sb.from("content_items").insert({
    title: input.title,
    slug,
    description: input.description,
    source_url: input.source_url,
    embed_url: input.embed_url,
    source_platform: input.source_platform,
    thumbnail_url: input.thumbnail_url,
    duration_seconds: input.duration_seconds,
    language: input.language,
    content_type: input.content_type,
    level: input.level,
    video_id: input.video_id,
    primary_topic_id: input.primary_topic_id,
    speaker_id: input.speaker_id,
    series_id: input.series_id,
    episode_number: input.episode_number,
    review_status: input.asDraft ? "needs_review" : "imported",
    publication_status: input.asDraft ? "draft" : "published",
    published_at: input.asDraft ? null : new Date().toISOString(),
    tags: input.tags,
  });
  if (error) {
    return { error: error.message };
  }
  revalidatePath("/admin/content");
  revalidatePath("/");
  revalidatePath("/search");
  return { error: null };
}

export async function findDuplicateContent(sourceUrl: string) {
  await requireAdmin();
  const sb = getSupabaseAdmin();
  const { data } = await sb
    .from("content_items")
    .select("id,title,slug")
    .eq("source_url", sourceUrl)
    .limit(1);
  return (data || [])[0] || null;
}

export async function publishContent(formData: FormData) {
  await requireAdmin();
  const id = stringOrNull(formData.get("id"));
  if (!id) return;
  const sb = getSupabaseAdmin();
  await sb
    .from("content_items")
    .update({
      publication_status: "published",
      review_status: "reviewed",
      published_at: new Date().toISOString(),
    })
    .eq("id", id);
  revalidatePath("/admin/content");
  revalidatePath("/admin/review");
}
