import { Star } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { FeaturedTable, type FeaturedRow } from "@/components/admin/FeaturedTable";
import { getSupabaseAdmin } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin-guard";
import { speakersByIds } from "@/lib/queries";
import {
  bulkSetContentFeatured,
  bulkSetSeriesFeatured,
  moveFeaturedContent,
  moveFeaturedSeries,
  reorderFeaturedContent,
  reorderFeaturedSeries,
} from "@/lib/admin-actions";
import { fmtDuration } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminFeaturedPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab: rawTab } = await searchParams;
  const tab: "videos" | "series" = rawTab === "series" ? "series" : "videos";

  await requireAdmin();
  const sb = getSupabaseAdmin();

  // ── Videos (content_items) ─────────────────────────────────
  const { data: videoRows } = await sb
    .from("content_items")
    .select(
      "id,title,slug,thumbnail_url,speaker_id,content_type,duration_seconds,is_home_featured,home_featured_order,publication_status"
    )
    .eq("publication_status", "published")
    .order("is_home_featured", { ascending: false })
    .order("home_featured_order", { ascending: true, nullsFirst: false })
    .order("updated_at", { ascending: false })
    .limit(500);

  const videos = videoRows || [];

  // ── Series ─────────────────────────────────────────────────
  const { data: seriesRows } = await sb
    .from("series")
    .select(
      "id,title,slug,thumbnail_url,speaker_id,total_episodes,is_featured,featured_order,language,level,is_active"
    )
    .eq("is_active", true)
    .order("is_featured", { ascending: false })
    .order("featured_order", { ascending: true, nullsFirst: false })
    .order("title");

  const series = seriesRows || [];

  const speakerIds = [
    ...videos.map((v: { speaker_id: string | null }) => v.speaker_id),
    ...series.map((s: { speaker_id: string | null }) => s.speaker_id),
  ];
  const speakerMap = await speakersByIds(speakerIds);

  const videoTable: FeaturedRow[] = videos.map(
    (v: {
      id: string;
      title: string;
      slug: string;
      thumbnail_url: string | null;
      speaker_id: string | null;
      content_type: string | null;
      duration_seconds: number | null;
      is_home_featured: boolean | null;
      home_featured_order: number | null;
    }) => ({
      id: v.id,
      title: v.title,
      slug: v.slug,
      thumbnail_url: v.thumbnail_url,
      speaker_name: speakerMap.get(v.speaker_id || "")?.name || null,
      meta: [v.content_type, fmtDuration(v.duration_seconds)]
        .filter(Boolean)
        .join(" · ") || null,
      is_featured: !!v.is_home_featured,
      featured_order: v.home_featured_order ?? null,
    })
  );

  const seriesTable: FeaturedRow[] = series.map(
    (s: {
      id: string;
      title: string;
      slug: string;
      thumbnail_url: string | null;
      speaker_id: string | null;
      total_episodes: number | null;
      is_featured: boolean | null;
      featured_order: number | null;
      level: string | null;
      language: string | null;
    }) => ({
      id: s.id,
      title: s.title,
      slug: s.slug,
      thumbnail_url: s.thumbnail_url,
      speaker_name: speakerMap.get(s.speaker_id || "")?.name || null,
      meta: [
        s.total_episodes ? `${s.total_episodes} episodes` : null,
        s.level,
        s.language,
      ]
        .filter(Boolean)
        .join(" · ") || null,
      is_featured: !!s.is_featured,
      featured_order: s.featured_order ?? null,
    })
  );

  const videoFeaturedCount = videoTable.filter((r) => r.is_featured).length;
  const seriesFeaturedCount = seriesTable.filter((r) => r.is_featured).length;

  return (
    <>
      <AdminTopbar subtitle="Featured" />
      <div className="mb-6">
        <h1 className="serif text-2xl text-ink flex items-center gap-2">
          <Star size={20} className="text-gold" fill="currentColor" /> Featured Content
        </h1>
        <p className="text-sm text-ink-muted">
          Toggle videos and series shown in the home rail and topic-page
          highlights. Select multiple rows and use the bulk actions on the right.
        </p>
      </div>

      <div className="mb-5 inline-flex rounded-xl border border-line bg-card p-1">
        <TabLink
          href="/admin/featured?tab=videos"
          active={tab === "videos"}
          label="Videos"
          count={videoFeaturedCount}
          total={videoTable.length}
        />
        <TabLink
          href="/admin/featured?tab=series"
          active={tab === "series"}
          label="Series"
          count={seriesFeaturedCount}
          total={seriesTable.length}
        />
      </div>

      {tab === "videos" ? (
        <FeaturedTable
          rows={videoTable}
          kind="videos"
          bulkAction={bulkSetContentFeatured}
          moveAction={moveFeaturedContent}
          reorderAction={reorderFeaturedContent}
        />
      ) : (
        <FeaturedTable
          rows={seriesTable}
          kind="series"
          bulkAction={bulkSetSeriesFeatured}
          moveAction={moveFeaturedSeries}
          reorderAction={reorderFeaturedSeries}
        />
      )}
    </>
  );
}

function TabLink({
  href,
  active,
  label,
  count,
  total,
}: {
  href: string;
  active: boolean;
  label: string;
  count: number;
  total: number;
}) {
  return (
    <a
      href={href}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
        active
          ? "bg-forest text-cream"
          : "text-ink-muted hover:text-ink"
      }`}
    >
      {label}{" "}
      <span
        className={`ml-1 text-[11px] ${active ? "text-cream/80" : "text-ink-faint"}`}
      >
        {count}/{total}
      </span>
    </a>
  );
}
