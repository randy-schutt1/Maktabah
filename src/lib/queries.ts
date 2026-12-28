import { getSupabase, getSupabaseAdmin } from "./supabase";
import type {
  ContentItem,
  Series,
  Speaker,
  Topic,
  Institution,
  ContentSuggestion,
  ContentFlag,
} from "./types";

export type ContentWithRefs = ContentItem & {
  speaker: Speaker | null;
  series: Series | null;
  primary_topic: Topic | null;
  institution: Institution | null;
};

export async function fetchTopics(opts?: { featured?: boolean; beginner?: boolean }) {
  const sb = getSupabase();
  let q = sb.from("topics").select("*").order("sort_order").order("name");
  if (opts?.featured) q = q.eq("is_featured", true);
  if (opts?.beginner) q = q.eq("beginner_friendly", true);
  const { data } = await q;
  return (data || []) as Topic[];
}

export async function fetchTopicBySlug(slug: string) {
  const sb = getSupabase();
  const { data } = await sb.from("topics").select("*").eq("slug", slug).maybeSingle();
  return data as Topic | null;
}

export async function fetchSpeakers(opts?: { search?: string; limit?: number }) {
  const sb = getSupabase();
  let q = sb.from("speakers").select("*").eq("is_active", true).order("name");
  if (opts?.search) q = q.ilike("name", `%${opts.search}%`);
  if (opts?.limit) q = q.limit(opts.limit);
  const { data } = await q;
  return (data || []) as Speaker[];
}

export async function fetchSpeakerBySlug(slug: string) {
  const sb = getSupabase();
  const { data } = await sb.from("speakers").select("*").eq("slug", slug).maybeSingle();
  return data as Speaker | null;
}

export async function fetchSeries(opts?: { featured?: boolean; limit?: number }) {
  const sb = getSupabase();
  let q = sb.from("series").select("*").eq("is_active", true);
  if (opts?.featured) {
    // Featured series respect the curator's manual order; un-ordered rows
    // (newly featured before ordering was assigned) fall to the end alphabetically.
    q = q
      .eq("is_featured", true)
      .order("featured_order", { ascending: true, nullsFirst: false })
      .order("title");
  } else {
    q = q.order("title");
  }
  if (opts?.limit) q = q.limit(opts.limit);
  const { data } = await q;
  return (data || []) as Series[];
}

export async function fetchSeriesBySlug(slug: string) {
  const sb = getSupabase();
  const { data } = await sb.from("series").select("*").eq("slug", slug).maybeSingle();
  return data as Series | null;
}

export async function fetchContent(opts?: {
  search?: string;
  topicId?: string;
  topicSlug?: string;
  speakerId?: string;
  speakerSlug?: string;
  seriesId?: string;
  type?: string;
  level?: string;
  language?: string;
  platform?: string;
  sort?: "recent" | "relevant" | "shortest" | "longest";
  limit?: number;
  publishedOnly?: boolean;
}) {
  const sb = getSupabase();
  let q = sb.from("content_items").select("*");
  if (opts?.publishedOnly !== false) q = q.eq("publication_status", "published");

  if (opts?.search) {
    // simple ilike over title/description
    q = q.or(
      `title.ilike.%${opts.search}%,description.ilike.%${opts.search}%`
    );
  }
  if (opts?.topicId) q = q.eq("primary_topic_id", opts.topicId);
  if (opts?.speakerId) q = q.eq("speaker_id", opts.speakerId);
  if (opts?.seriesId) q = q.eq("series_id", opts.seriesId);
  if (opts?.type) q = q.eq("content_type", opts.type);
  if (opts?.level) q = q.eq("level", opts.level);
  if (opts?.language) q = q.eq("language", opts.language);
  if (opts?.platform) q = q.eq("source_platform", opts.platform);

  if (opts?.sort === "shortest") q = q.order("duration_seconds", { ascending: true });
  else if (opts?.sort === "longest") q = q.order("duration_seconds", { ascending: false });
  else q = q.order("published_at", { ascending: false });

  if (opts?.limit) q = q.limit(opts.limit);
  const { data } = await q;
  return (data || []) as ContentItem[];
}

export async function fetchContentByTopicIds(topicIds: string[]) {
  if (topicIds.length === 0) return [];
  const sb = getSupabase();
  const { data } = await sb
    .from("content_items")
    .select("*")
    .eq("publication_status", "published")
    .in("primary_topic_id", topicIds)
    .order("published_at", { ascending: false });
  return (data || []) as ContentItem[];
}

/** Hand-picked, ordered tiles for the Home page hero rail. */
export async function fetchFeaturedHomeContent(): Promise<ContentItem[]> {
  const sb = getSupabase();
  const { data } = await sb
    .from("content_items")
    .select("*")
    .eq("is_home_featured", true)
    .eq("publication_status", "published")
    .order("home_featured_order", { ascending: true, nullsFirst: false });
  return (data || []) as ContentItem[];
}

export async function fetchContentByVideoIds(videoIds: string[]): Promise<ContentItem[]> {
  if (videoIds.length === 0) return [];
  const sb = getSupabase();
  const { data } = await sb
    .from("content_items")
    .select("*")
    .in("video_id", videoIds)
    .eq("publication_status", "published");
  return (data || []) as ContentItem[];
}

export async function fetchContentBySlug(slug: string): Promise<ContentWithRefs | null> {
  const sb = getSupabase();
  const { data: item } = await sb
    .from("content_items")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (!item) return null;
  const c = item as ContentItem;
  const [speaker, series, topic, institution] = await Promise.all([
    c.speaker_id
      ? sb.from("speakers").select("*").eq("id", c.speaker_id).maybeSingle()
      : Promise.resolve({ data: null }),
    c.series_id
      ? sb.from("series").select("*").eq("id", c.series_id).maybeSingle()
      : Promise.resolve({ data: null }),
    c.primary_topic_id
      ? sb.from("topics").select("*").eq("id", c.primary_topic_id).maybeSingle()
      : Promise.resolve({ data: null }),
    c.institution_id
      ? sb.from("institutions").select("*").eq("id", c.institution_id).maybeSingle()
      : Promise.resolve({ data: null }),
  ]);
  return {
    ...c,
    speaker: (speaker.data as Speaker | null) || null,
    series: (series.data as Series | null) || null,
    primary_topic: (topic.data as Topic | null) || null,
    institution: (institution.data as Institution | null) || null,
  };
}

export async function speakersByIds(ids: (string | null | undefined)[]) {
  const sb = getSupabase();
  const uniq = Array.from(new Set(ids.filter(Boolean) as string[]));
  if (uniq.length === 0) return new Map<string, Speaker>();
  const { data } = await sb.from("speakers").select("*").in("id", uniq);
  return new Map((data || []).map((s) => [(s as Speaker).id, s as Speaker]));
}

export async function topicsByIds(ids: (string | null | undefined)[]) {
  const sb = getSupabase();
  const uniq = Array.from(new Set(ids.filter(Boolean) as string[]));
  if (uniq.length === 0) return new Map<string, Topic>();
  const { data } = await sb.from("topics").select("*").in("id", uniq);
  return new Map((data || []).map((t) => [(t as Topic).id, t as Topic]));
}

export async function fetchSuggestions() {
  const sb = getSupabaseAdmin();
  const { data } = await sb
    .from("content_suggestions")
    .select("*")
    .order("created_at", { ascending: false });
  return (data || []) as ContentSuggestion[];
}

export async function fetchFlags() {
  const sb = getSupabaseAdmin();
  const { data } = await sb
    .from("content_flags")
    .select("*")
    .order("created_at", { ascending: false });
  return (data || []) as ContentFlag[];
}

export async function adminStats() {
  const sb = getSupabaseAdmin();
  const [published, needsReview, suggestions, flags, brokenLinks] = await Promise.all([
    sb.from("content_items").select("id", { count: "exact", head: true }).eq("publication_status", "published"),
    sb
      .from("content_items")
      .select("id", { count: "exact", head: true })
      .in("review_status", ["needs_review", "imported"])
      .neq("publication_status", "published"),
    sb.from("content_suggestions").select("id", { count: "exact", head: true }).eq("status", "new"),
    sb.from("content_flags").select("id", { count: "exact", head: true }).eq("status", "new"),
    sb.from("content_items").select("id", { count: "exact", head: true }).is("embed_url", null),
  ]);
  return {
    published: published.count || 0,
    needsReview: needsReview.count || 0,
    suggestions: suggestions.count || 0,
    flags: flags.count || 0,
    brokenLinks: brokenLinks.count || 0,
  };
}

export async function fetchHomeStats() {
  const sb = getSupabase();
  const [resources, speakers, institutions] = await Promise.all([
    sb.from("content_items").select("id", { count: "exact", head: true }).eq("publication_status", "published"),
    sb.from("speakers").select("id", { count: "exact", head: true }).eq("is_active", true),
    sb.from("institutions").select("id", { count: "exact", head: true }).eq("is_active", true),
  ]);
  return {
    resources: resources.count || 0,
    speakers: speakers.count || 0,
    institutions: institutions.count || 0,
  };
}

/**
 * Continue-watching feed for a given user, joined with content_items.
 * Returns most-recently-touched items first, excluding completed.
 */
export type ContinueWatchingRow = {
  content_item_id: string;
  position_seconds: number;
  duration_seconds: number | null;
  completed: boolean;
  updated_at: string;
  content: ContentItem;
  /** 0..1, how far into the video the user has watched. */
  progress: number;
};

// ─── Bookmarks ───────────────────────────────────────────────

export type BookmarkRow = {
  content_item_id: string | null;
  series_id: string | null;
  created_at: string;
  content: ContentItem | null;
  series: Series | null;
};

/** Returns true if the user has bookmarked this content item. */
export async function isContentBookmarked(userId: string, contentId: string): Promise<boolean> {
  const sb = getSupabase();
  const { data } = await sb
    .from("bookmarks")
    .select("user_id")
    .eq("user_id", userId)
    .eq("content_item_id", contentId)
    .maybeSingle();
  return !!data;
}

/** Returns true if the user has bookmarked this series. */
export async function isSeriesBookmarked(userId: string, seriesId: string): Promise<boolean> {
  const sb = getSupabase();
  const { data } = await sb
    .from("bookmarks")
    .select("user_id")
    .eq("user_id", userId)
    .eq("series_id", seriesId)
    .maybeSingle();
  return !!data;
}

/** Fetch all bookmarks for a user with full content/series rows attached. */
export async function fetchBookmarks(userId: string): Promise<BookmarkRow[]> {
  const sb = getSupabase();
  const { data } = await sb
    .from("bookmarks")
    .select(`content_item_id, series_id, created_at,
             content:content_items(*),
             series:series(*)`)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  return (data || []).map((r: {
    content_item_id: string | null;
    series_id: string | null;
    created_at: string;
    content: ContentItem | ContentItem[] | null;
    series: Series | Series[] | null;
  }) => ({
    content_item_id: r.content_item_id,
    series_id: r.series_id,
    created_at: r.created_at,
    content: Array.isArray(r.content) ? r.content[0] : r.content,
    series: Array.isArray(r.series) ? r.series[0] : r.series,
  }));
}

export async function fetchContinueWatching(
  userId: string,
  limit = 12
): Promise<ContinueWatchingRow[]> {
  const sb = getSupabase();
  const { data } = await sb
    .from("video_progress")
    .select(
      `content_item_id, position_seconds, duration_seconds, completed, updated_at,
       content:content_items(*)`
    )
    .eq("user_id", userId)
    .eq("completed", false)
    .gt("position_seconds", 5)
    .order("updated_at", { ascending: false })
    .limit(limit);
  const rows = (data || []) as Array<{
    content_item_id: string;
    position_seconds: number;
    duration_seconds: number | null;
    completed: boolean;
    updated_at: string;
    content: ContentItem | ContentItem[] | null;
  }>;
  return rows
    .map((r) => {
      // Supabase returns either an object or an array depending on the relationship.
      const c = Array.isArray(r.content) ? r.content[0] : r.content;
      if (!c) return null;
      const dur = r.duration_seconds || c.duration_seconds || 0;
      const progress = dur > 0 ? Math.min(1, r.position_seconds / dur) : 0;
      return {
        content_item_id: r.content_item_id,
        position_seconds: r.position_seconds,
        duration_seconds: dur || null,
        completed: r.completed,
        updated_at: r.updated_at,
        content: c,
        progress,
      } as ContinueWatchingRow;
    })
    .filter(Boolean) as ContinueWatchingRow[];
}
