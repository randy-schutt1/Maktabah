import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Clock,
  Layers,
  Languages,
  BadgeCheck,
} from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Badge } from "@/components/ui/Badge";
import { SeriesPlaylist, type PlaylistEpisode } from "@/components/site/SeriesPlaylist";
import {
  fetchSeriesBySlug,
  fetchContent,
  speakersByIds,
} from "@/lib/queries";
import { getSupabase } from "@/lib/supabase";
import { fmtDurationHuman } from "@/lib/utils";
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

  const episodes: PlaylistEpisode[] =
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

  // Unique speakers featured in this series
  const featuredSpeakers = Array.from(
    new Map(
      items
        .map((i) => speakerMap.get(i.speaker_id || ""))
        .filter(Boolean)
        .map((sp) => [(sp as Speaker).id, sp as Speaker])
    ).values()
  );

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

        {/* Hero */}
        <div className="relative overflow-hidden rounded-2xl bg-forest text-cream mb-8 ring-1 ring-forest-deep/30">
          {series.thumbnail_url && (
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: `url(${series.thumbnail_url})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              aria-hidden
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/95 to-forest"
            aria-hidden
          />
          <div className="relative p-8 md:p-10 flex flex-col lg:flex-row gap-8 items-start">
            {series.thumbnail_url && (
              <div className="hidden lg:block w-56 aspect-video rounded-xl overflow-hidden flex-shrink-0 ring-2 ring-cream/15 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={series.thumbnail_url}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <Badge tone="gold" className="bg-cream/15 text-cream border-cream/20 mb-3">
                Curated Series
              </Badge>
              <h1 className="serif text-4xl md:text-5xl text-cream leading-tight mb-3">
                {series.title}
              </h1>
              {speaker && (
                <Link
                  href={`/speakers/${speaker.slug}`}
                  className="inline-flex items-center gap-2 text-cream/85 hover:text-cream"
                >
                  {speaker.avatar_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={speaker.avatar_url}
                      alt=""
                      className="h-6 w-6 rounded-full ring-2 ring-cream/20"
                    />
                  )}
                  <span className="font-medium">{speaker.name}</span>
                  {speaker.status_label === "institution_verified" && (
                    <BadgeCheck size={13} className="text-cream" />
                  )}
                </Link>
              )}
              {series.description && (
                <p className="serif text-lg md:text-xl text-cream/85 leading-snug mt-4 max-w-2xl">
                  {series.description}
                </p>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {series.level && (
                  <Badge tone="ink" className="bg-cream/15 text-cream border-cream/20">
                    {series.level}
                  </Badge>
                )}
                {series.language && (
                  <Badge tone="ink" className="bg-cream/15 text-cream border-cream/20">
                    <Languages size={11} /> {series.language}
                  </Badge>
                )}
                <Badge tone="gold" className="bg-gold/85 border-gold text-white">
                  <Layers size={11} /> {episodes.length} episodes
                </Badge>
                {series.estimated_total_duration_seconds && (
                  <Badge tone="ink" className="bg-cream/15 text-cream border-cream/20">
                    <Clock size={11} />{" "}
                    {fmtDurationHuman(series.estimated_total_duration_seconds)}
                  </Badge>
                )}
                {featuredSpeakers.length > 1 && (
                  <Badge tone="ink" className="bg-cream/15 text-cream border-cream/20">
                    {featuredSpeakers.length} speakers featured
                  </Badge>
                )}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#series-player"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-cream text-forest-deep font-medium hover:bg-cream/90 transition shadow-sm"
                >
                  Start with Episode 1 →
                </a>
              </div>
            </div>
          </div>
        </div>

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

        {/* Interactive Playlist */}
        <SeriesPlaylist
          seriesTitle={series.title}
          episodes={episodes}
        />

        {/* Related */}
        {(otherSeries.length > 0 || featuredSpeakers.length > 0) && (
          <section className="mt-14 grid lg:grid-cols-2 gap-5">
            {otherSeries.length > 0 && (
              <div className="rounded-xl border border-line bg-card p-5">
                <div className="text-xs uppercase tracking-wider text-ink-faint mb-3">
                  You might also like
                </div>
                <ul className="space-y-3">
                  {otherSeries.map((s) => {
                    const o = s as {
                      id: string;
                      slug: string;
                      title: string;
                      thumbnail_url: string | null;
                      speaker_id: string | null;
                    };
                    return (
                      <li key={o.id}>
                        <Link
                          href={`/series/${o.slug}`}
                          className="flex items-center gap-3 group"
                        >
                          {o.thumbnail_url && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={o.thumbnail_url}
                              alt=""
                              className="h-14 w-24 object-cover rounded-md"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-ink group-hover:text-forest line-clamp-1">
                              {o.title}
                            </div>
                            <div className="text-xs text-ink-muted">
                              {otherSpeakers.get(o.speaker_id || "")?.name}
                            </div>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {featuredSpeakers.length > 0 && (
              <div className="rounded-xl border border-line bg-card p-5">
                <div className="text-xs uppercase tracking-wider text-ink-faint mb-3">
                  Speakers in this series
                </div>
                <ul className="space-y-3">
                  {featuredSpeakers.map((sp) => (
                    <li key={sp.id}>
                      <Link
                        href={`/speakers/${sp.slug}`}
                        className="flex items-center gap-3 group"
                      >
                        <div className="h-10 w-10 rounded-full bg-cream-2 overflow-hidden">
                          {sp.avatar_url && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={sp.avatar_url}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-ink group-hover:text-forest line-clamp-1">
                            {sp.name}
                          </div>
                          <div className="text-xs text-ink-muted">
                            {sp.short_role}
                          </div>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}
      </Container>
    </SiteShell>
  );
}
