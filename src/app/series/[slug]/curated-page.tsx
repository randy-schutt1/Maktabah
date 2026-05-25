import Link from "next/link";
import {
  ChevronRight,
  Bookmark,
  BookOpen,
  Compass,
  Languages,
  Layers,
  Clock,
} from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Badge } from "@/components/ui/Badge";
import {
  SeriesPlaylist,
  type PlaylistEpisode,
} from "@/components/site/SeriesPlaylist";
import { fetchContentBySlugs, speakersByIds } from "@/lib/queries";
import { fmtDurationHuman } from "@/lib/utils";
import type { CuratedSeries } from "@/lib/curated";

/**
 * Renders a virtual "curated" series — its episode list is hand-authored in
 * src/lib/curated.ts and overlays existing content_items by slug. The series
 * itself is not a DB row.
 */
export async function CuratedSeriesPage({ series }: { series: CuratedSeries }) {
  const slugs = series.episodes.map((e) => e.slug);
  const items = await fetchContentBySlugs(slugs);
  const itemBySlug = new Map(items.map((i) => [i.slug, i]));
  const speakers = await speakersByIds(items.map((i) => i.speaker_id));

  // Preserve the curated order
  const episodes: PlaylistEpisode[] = series.episodes
    .map((curated, idx) => {
      const item = itemBySlug.get(curated.slug);
      if (!item) return null;
      return {
        id: item.id,
        slug: item.slug,
        title: curated.display_title,
        description: curated.teaser || item.description,
        embed_url: item.embed_url,
        source_url: item.source_url,
        thumbnail_url: item.thumbnail_url,
        duration_seconds: item.duration_seconds,
        episode_number: idx + 1,
        speaker_name: speakers.get(item.speaker_id || "")?.name,
        content_type: item.content_type,
      } satisfies PlaylistEpisode;
    })
    .filter((e): e is PlaylistEpisode => e !== null);

  const totalSeconds = episodes.reduce(
    (sum, e) => sum + (e.duration_seconds || 0),
    0
  );
  const heroThumb = `https://i.ytimg.com/vi/${series.thumbnail_video_id}/hqdefault.jpg`;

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
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-forest-deep via-forest to-forest-soft text-cream mb-8 ring-1 ring-forest-deep/40">
          <div
            aria-hidden
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url(${heroThumb})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/95 to-transparent"
          />
          <div
            aria-hidden
            className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
          />
          <div className="relative p-8 md:p-10 flex flex-col lg:flex-row gap-8 items-start">
            <div className="hidden lg:grid h-32 w-32 rounded-2xl bg-cream/15 ring-2 ring-cream/20 backdrop-blur place-items-center text-cream flex-shrink-0">
              <Compass size={56} />
            </div>
            <div className="flex-1 min-w-0">
              <Badge tone="gold" className="bg-cream/15 text-cream border-cream/20 mb-3">
                {series.hero_eyebrow}
              </Badge>
              <h1 className="serif text-4xl md:text-5xl text-cream leading-tight mb-3">
                {series.title}
              </h1>
              <p className="serif text-lg md:text-xl text-cream/85 leading-snug max-w-2xl">
                {series.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge tone="ink" className="bg-cream/15 text-cream border-cream/20">
                  {series.level}
                </Badge>
                <Badge tone="ink" className="bg-cream/15 text-cream border-cream/20">
                  <Languages size={11} /> {series.language}
                </Badge>
                <Badge tone="gold" className="bg-gold/85 border-gold text-white">
                  <Layers size={11} /> {episodes.length} steps
                </Badge>
                {totalSeconds > 0 && (
                  <Badge tone="ink" className="bg-cream/15 text-cream border-cream/20">
                    <Clock size={11} /> {fmtDurationHuman(totalSeconds)}
                  </Badge>
                )}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-cream text-forest-deep font-medium hover:bg-cream/90 transition shadow-sm"
                  type="button"
                >
                  <BookOpen size={15} /> Begin Step 1
                </button>
                <button
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-cream/30 bg-cream/10 text-cream font-medium hover:bg-cream/20 transition"
                  type="button"
                >
                  <Bookmark size={15} /> Save Path
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Curated source banner */}
        <div className="mb-4 rounded-lg px-4 py-2.5 text-xs flex items-center justify-between gap-3 border bg-gold-faint text-gold border-gold/30">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span>
              A hand-authored learning path — each step links to a vetted lecture from the Maktabah
              library.
            </span>
          </div>
          <Link href="/topics/new-muslim" className="underline hover:opacity-80">
            See all new-Muslim content →
          </Link>
        </div>

        <SeriesPlaylist
          seriesTitle={series.title}
          seriesDescription={series.description}
          episodes={episodes}
          level={series.level}
          language={series.language}
        />
      </Container>
    </SiteShell>
  );
}
