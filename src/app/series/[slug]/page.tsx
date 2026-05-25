import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { SeriesDetailLayout } from "@/components/site/SeriesDetailLayout";
import {
  fetchSeriesBySlug,
  fetchContent,
  speakersByIds,
} from "@/lib/queries";
import { getSupabase } from "@/lib/supabase";
import type { Speaker } from "@/lib/types";
import { fetchPlaylistItems, isPlaylistId, type PlaylistVideo } from "@/lib/youtube";
import { getCuratedSeries } from "@/lib/curated";
import { CuratedSeriesPage } from "./curated-page";

export const dynamic = "force-dynamic";

export default async function SeriesDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Curated, hand-authored series (not stored in the DB) get a dedicated renderer.
  const curated = getCuratedSeries(slug);
  if (curated) return <CuratedSeriesPage series={curated} />;

  const series = await fetchSeriesBySlug(slug);
  if (!series) notFound();

  const items = (await fetchContent({ seriesId: series.id })).sort(
    (a, b) => (a.episode_number ?? 0) - (b.episode_number ?? 0)
  );
  const speakerMap = await speakersByIds(items.map((i) => i.speaker_id));

  let speaker: Speaker | null = null;
  if (series.speaker_id) {
    const sb = getSupabase();
    const { data } = await sb
      .from("speakers")
      .select("*")
      .eq("id", series.speaker_id)
      .maybeSingle();
    speaker = (data as Speaker) || null;
  }

  const otherSeries = await (async () => {
    if (!series.primary_topic_id) return [];
    const sb = getSupabase();
    const { data } = await sb
      .from("series")
      .select("*")
      .neq("id", series.id)
      .eq("primary_topic_id", series.primary_topic_id)
      .limit(3);
    return data || [];
  })();
  const otherSpeakers = await speakersByIds(
    otherSeries.map((s) => (s as { speaker_id: string | null }).speaker_id)
  );

  // If any item in this series is a YouTube playlist row, expand it dynamically
  // via the YouTube Data API (or mock when YOUTUBE_API_KEY is unset).
  const playlistSource = items.find(
    (i) => i.format === "Playlist" && isPlaylistId(i.video_id)
  );

  let dynamicVideos: PlaylistVideo[] = [];
  let playlistSource_mode: "youtube_api" | "mock" | null = null;
  let playlistError: string | undefined;
  if (playlistSource?.video_id) {
    const r = await fetchPlaylistItems(playlistSource.video_id, {
      fallbackTitle: series.title,
    });
    dynamicVideos = r.videos;
    playlistSource_mode = r.source;
    playlistError = r.error;
  }

  // Build the episodes that feed the playlist sidebar:
  //   • prefer dynamically-fetched playlist videos when available
  //   • otherwise use the static rows from content_items
  const speakerName =
    speakerMap.get(playlistSource?.speaker_id || "")?.name ||
    speakerMap.get(items[0]?.speaker_id || "")?.name;

  const episodes =
    dynamicVideos.length > 0
      ? dynamicVideos.map((v) => ({
          id: v.id,
          slug: playlistSource!.slug, // link back to the content row for "Open lecture page"
          title: v.title,
          description: v.description,
          embed_url: v.embed_url || null,
          source_url: v.source_url,
          thumbnail_url: v.thumbnail_url,
          duration_seconds: v.duration_seconds,
          episode_number: v.position + 1,
          speaker_name: v.channel_title || speakerName,
          content_type: v.is_mock ? "Mock Preview" : "Episode",
        }))
      : items.map((i) => ({
          id: i.id,
          slug: i.slug,
          title: i.title,
          description: i.description,
          embed_url: i.embed_url,
          source_url: i.source_url,
          thumbnail_url: i.thumbnail_url,
          duration_seconds: i.duration_seconds,
          episode_number: i.episode_number,
          speaker_name: speakerMap.get(i.speaker_id || "")?.name,
          content_type: i.content_type,
        }));

  const recommendations = otherSeries.map((s) => ({
    id: s.id,
    slug: s.slug,
    title: s.title,
    thumbnail_url: s.thumbnail_url,
    speaker_name: otherSpeakers.get((s as { speaker_id: string | null }).speaker_id || "")?.name || "Multiple Speakers",
  }));

  return (
    <SiteShell>
      <Container className="pt-6 pb-16">
        <nav className="text-xs text-ink-muted flex items-center gap-1 mb-5">
          <Link href="/series" className="hover:text-forest">
            Series
          </Link>
          <ChevronRight size={12} />
          <span className="text-ink truncate">{series.title}</span>
        </nav>

        {/* Playlist source banner */}
        {playlistSource_mode && (
          <div
            className={`mb-4 rounded-lg px-4 py-2.5 text-xs flex items-center justify-between gap-3 border ${
              playlistSource_mode === "youtube_api"
                ? "bg-forest-faint text-forest border-forest/15"
                : "bg-amber-50 text-amber border-amber/30"
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  playlistSource_mode === "youtube_api" ? "bg-forest" : "bg-amber"
                }`}
              />
              <span>
                {playlistSource_mode === "youtube_api" ? (
                  <>
                    Loaded live from YouTube playlist{" "}
                    <code className="font-mono text-[11px] opacity-80">
                      {playlistSource?.video_id}
                    </code>{" "}
                    · {episodes.length} videos
                  </>
                ) : (
                  <>
                    Mock preview — set <code className="font-mono text-[11px]">YOUTUBE_API_KEY</code>{" "}
                    in <code className="font-mono text-[11px]">.env.local</code> to load the live
                    playlist
                    {playlistError ? ` (last error: ${playlistError})` : ""}
                  </>
                )}
              </span>
            </div>
            {playlistSource && (
              <a
                href={`https://www.youtube.com/playlist?list=${playlistSource.video_id}`}
                target="_blank"
                rel="noreferrer"
                className="underline hover:opacity-80"
              >
                Open playlist ↗
              </a>
            )}
          </div>
        )}

        {/* Premium Layout */}
        <SeriesDetailLayout
          series={series}
          speaker={speaker}
          episodes={episodes}
          recommendations={recommendations}
        />
      </Container>
    </SiteShell>
  );
}
