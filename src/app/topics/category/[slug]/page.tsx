import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Badge } from "@/components/ui/Badge";
import { SeriesCard } from "@/components/site/SeriesCard";
import { TopicFilters, type FilteredContent } from "@/components/site/TopicFilters";
import {
  fetchContentByTopicIds,
  fetchSeries,
  fetchTopics,
  speakersByIds,
} from "@/lib/queries";
import {
  CATEGORY_GROUP_DETAILS,
  categoryGroupFromSlug,
} from "@/lib/topic-taxonomy";

export const dynamic = "force-dynamic";

export default async function TopicCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categoryGroupFromSlug(slug);
  if (!category) notFound();

  const allTopics = await fetchTopics();
  const categoryTopics = allTopics.filter(
    (topic) => topic.category_group === category && (topic.content_count || 0) > 0
  );
  const categoryTopicIds = new Set(categoryTopics.map((t) => t.id));
  const [items, allSeries] = await Promise.all([
    fetchContentByTopicIds(categoryTopics.map((topic) => topic.id)),
    fetchSeries(),
  ]);

  // Series referenced by any content in this category, plus series whose
  // primary_topic lives in the category even if their episodes are tagged on a sibling topic.
  const seriesIdsInCategory = new Set<string>();
  for (const i of items) if (i.series_id) seriesIdsInCategory.add(i.series_id);
  for (const s of allSeries) {
    if (s.primary_topic_id && categoryTopicIds.has(s.primary_topic_id)) {
      seriesIdsInCategory.add(s.id);
    }
  }
  const seriesInCategory = allSeries
    .filter((s) => seriesIdsInCategory.has(s.id))
    .sort((a, b) => (b.total_episodes || 0) - (a.total_episodes || 0));

  const standaloneItems = items.filter((i) => !i.series_id);

  const speakerIdsToLoad = [
    ...standaloneItems.map((i) => i.speaker_id),
    ...seriesInCategory.map((s) => s.speaker_id),
  ];
  const speakerMap = await speakersByIds(speakerIdsToLoad);

  const filteredItems: FilteredContent[] = standaloneItems.map((item) => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    thumbnail_url: item.thumbnail_url,
    duration_seconds: item.duration_seconds,
    speaker_name: speakerMap.get(item.speaker_id || "")?.name,
    content_type: item.content_type,
    level: item.level,
    speaker_id: item.speaker_id,
  }));

  const speakerOpts = Array.from(
    new Map(
      standaloneItems
        .map((item) => speakerMap.get(item.speaker_id || ""))
        .filter(Boolean)
        .map((speaker) => [speaker!.id, { id: speaker!.id, name: speaker!.name }])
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
          <span className="text-ink">{category}</span>
        </nav>

        <div className="mb-10 rounded-2xl bg-forest text-cream p-8 md:p-10 relative overflow-hidden ring-1 ring-forest-deep/30">
          <div
            aria-hidden
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/15 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <Badge
              tone="gold"
              className="bg-cream/15 text-cream border-cream/20 mb-3"
            >
              Topic category
            </Badge>
            <h1 className="serif text-4xl md:text-5xl text-cream mb-3 leading-tight">
              {category}
            </h1>
            <p className="serif text-lg md:text-xl text-cream/85 leading-snug">
              {CATEGORY_GROUP_DETAILS[category].description}
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm text-cream/80">
              <span>{seriesInCategory.length} {seriesInCategory.length === 1 ? "series" : "series"}</span>
              <span>•</span>
              <span>{standaloneItems.length} standalone {standaloneItems.length === 1 ? "video" : "videos"}</span>
            </div>
          </div>
        </div>

        {seriesInCategory.length > 0 && (
          <section className="mb-12">
            <div className="flex items-end justify-between mb-4">
              <h2 className="serif text-2xl text-ink">Series in {category}</h2>
              <span className="text-xs text-ink-muted">
                {seriesInCategory.length} {seriesInCategory.length === 1 ? "series" : "series"}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {seriesInCategory.map((s) => (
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
              <h2 className="serif text-2xl text-ink">Individual videos</h2>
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

        {seriesInCategory.length === 0 && standaloneItems.length === 0 && (
          <div className="rounded-xl border border-dashed border-line-strong bg-paper px-6 py-12 text-center text-ink-muted">
            No videos yet in this category.
          </div>
        )}
      </Container>
    </SiteShell>
  );
}
