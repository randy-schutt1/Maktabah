import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Badge } from "@/components/ui/Badge";
import { SeriesCard } from "@/components/site/SeriesCard";
import { TopicFilters, type FilteredContent } from "@/components/site/TopicFilters";
import {
  fetchTopicBySlug,
  fetchContent,
  fetchSeries,
  speakersByIds,
} from "@/lib/queries";
import { topicLabel } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function TopicDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = await fetchTopicBySlug(slug);
  if (!topic) notFound();

  const [items, allSeries] = await Promise.all([
    fetchContent({ topicId: topic.id }),
    fetchSeries(),
  ]);

  // Series referenced by any content_item in this topic, plus any series whose
  // primary_topic matches even if its episodes are tagged under a sibling topic.
  const seriesIdsInTopic = new Set<string>();
  for (const i of items) if (i.series_id) seriesIdsInTopic.add(i.series_id);
  for (const s of allSeries) {
    if (s.primary_topic_id === topic.id) seriesIdsInTopic.add(s.id);
  }
  const seriesInTopic = allSeries
    .filter((s) => seriesIdsInTopic.has(s.id))
    .sort((a, b) => (b.total_episodes || 0) - (a.total_episodes || 0));

  // Standalone videos: items in this topic that don't belong to a series.
  const standaloneItems = items.filter((i) => !i.series_id);

  const speakerIdsToLoad = [
    ...standaloneItems.map((i) => i.speaker_id),
    ...seriesInTopic.map((s) => s.speaker_id),
  ];
  const speakerMap = await speakersByIds(speakerIdsToLoad);

  const filteredItems: FilteredContent[] = standaloneItems.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    thumbnail_url: c.thumbnail_url,
    duration_seconds: c.duration_seconds,
    speaker_name: speakerMap.get(c.speaker_id || "")?.name,
    content_type: c.content_type,
    level: c.level,
    speaker_id: c.speaker_id,
  }));

  const speakerOpts = Array.from(
    new Map(
      standaloneItems
        .map((i) => speakerMap.get(i.speaker_id || ""))
        .filter(Boolean)
        .map((sp) => [sp!.id, { id: sp!.id, name: sp!.name }])
    ).values()
  ).sort((a, b) => a.name.localeCompare(b.name));

  return (
    <SiteShell>
      <Container className="pt-6 pb-16">
        <nav className="text-xs text-ink-muted flex items-center gap-1 mb-5">
          <Link href="/" className="hover:text-forest">
            Home
          </Link>
          <ChevronRight size={12} />
          <Link href="/topics" className="hover:text-forest">
            Topics
          </Link>
          <ChevronRight size={12} />
          <span className="text-ink">{topicLabel(topic)}</span>
        </nav>

        <div className="mb-10 rounded-2xl bg-forest text-cream p-8 md:p-10 relative overflow-hidden ring-1 ring-forest-deep/30">
          <div
            aria-hidden
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
          />
          <div className="relative max-w-2xl">
            {topic.category_group && (
              <Badge
                tone="gold"
                className="bg-cream/15 text-cream border-cream/20 mb-3"
              >
                {topic.category_group}
              </Badge>
            )}
            <h1 className="serif text-4xl md:text-5xl text-cream mb-3 leading-tight">
              {topicLabel(topic)}
            </h1>
            {(topic.tagline || topic.description) && (
              <p className="serif text-lg md:text-xl text-cream/85 leading-snug">
                {topic.tagline || topic.description}
              </p>
            )}
            <div className="mt-6 flex items-center gap-4 text-sm text-cream/80">
              <span>{seriesInTopic.length} {seriesInTopic.length === 1 ? "series" : "series"}</span>
              <span>•</span>
              <span>{standaloneItems.length} standalone {standaloneItems.length === 1 ? "lecture" : "lectures"}</span>
            </div>
          </div>
        </div>

        {seriesInTopic.length > 0 && (
          <section className="mb-12">
            <div className="flex items-end justify-between mb-4">
              <h2 className="serif text-2xl text-ink">
                Series in {topicLabel(topic)}
              </h2>
              <span className="text-xs text-ink-muted">
                {seriesInTopic.length} {seriesInTopic.length === 1 ? "series" : "series"}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {seriesInTopic.map((s) => (
                <SeriesCard
                  key={s.id}
                  series={s}
                  speaker_name={speakerMap.get(s.speaker_id || "")?.name}
                />
              ))}
            </div>
          </section>
        )}

        {standaloneItems.length > 0 && (
          <section>
            <div className="flex items-end justify-between mb-4">
              <h2 className="serif text-2xl text-ink">Individual lectures</h2>
              <span className="text-xs text-ink-muted">
                {standaloneItems.length} {standaloneItems.length === 1 ? "video" : "videos"}
              </span>
            </div>
            <TopicFilters
              items={filteredItems}
              speakers={speakerOpts}
              totalEpisodes={standaloneItems.length}
            />
          </section>
        )}

        {seriesInTopic.length === 0 && standaloneItems.length === 0 && (
          <div className="rounded-xl border border-dashed border-line-strong bg-paper px-6 py-12 text-center text-ink-muted">
            No content yet on this topic.
          </div>
        )}
      </Container>
    </SiteShell>
  );
}
