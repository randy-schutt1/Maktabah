import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpenText, ChevronRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Badge } from "@/components/ui/Badge";
import { TopicFilters, type FilteredContent } from "@/components/site/TopicFilters";
import {
  fetchContentByTopicIds,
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
  const items = await fetchContentByTopicIds(categoryTopics.map((topic) => topic.id));
  const speakerMap = await speakersByIds(items.map((item) => item.speaker_id));

  const filteredItems: FilteredContent[] = items.map((item) => ({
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
      items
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
              <span className="flex items-center gap-1.5">
                <BookOpenText size={14} /> {items.length} videos
              </span>
              <span>•</span>
              <span>{speakerOpts.length} speakers</span>
            </div>
          </div>
        </div>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="serif text-2xl text-ink">All videos in this category</h2>
          </div>
          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line-strong bg-paper px-6 py-12 text-center text-ink-muted">
              No videos yet in this category.
            </div>
          ) : (
            <TopicFilters
              items={filteredItems}
              speakers={speakerOpts}
              totalEpisodes={items.length}
            />
          )}
        </section>
      </Container>
    </SiteShell>
  );
}
