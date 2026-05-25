import { Search as SearchIcon } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { SearchBar } from "@/components/site/SearchBar";
import { FilterSidebar } from "@/components/site/FilterSidebar";
import { ResultRow } from "@/components/site/ResultRow";
import { fetchContent, speakersByIds, topicsByIds } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Search = {
  q?: string;
  type?: string;
  level?: string;
  lang?: string;
  platform?: string;
  sort?: "recent" | "relevant" | "shortest" | "longest";
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const sp = await searchParams;
  const items = await fetchContent({
    search: sp.q,
    type: sp.type,
    level: sp.level,
    language: sp.lang,
    platform: sp.platform,
    sort: sp.sort,
  });
  const speakerMap = await speakersByIds(items.map((i) => i.speaker_id));
  const topicMap = await topicsByIds(items.map((i) => i.primary_topic_id));

  return (
    <SiteShell>
      <Container className="pt-8 pb-16">
        <div className="mb-6">
          <h1 className="serif text-3xl text-ink mb-3">
            {sp.q ? <>Search results for &ldquo;{sp.q}&rdquo;</> : "Browse all content"}
          </h1>
          <SearchBar defaultValue={sp.q || ""} size="md" />
          <div className="mt-3 flex items-center justify-between text-sm text-ink-muted">
            <span>{items.length} results found</span>
            <form className="flex items-center gap-2">
              <label className="text-xs uppercase tracking-wider">Sort by:</label>
              <select
                name="sort"
                defaultValue={sp.sort || "relevant"}
                className="h-8 rounded-md border border-line-strong bg-card px-2 text-sm"
              >
                <option value="relevant">Most relevant</option>
                <option value="recent">Recently added</option>
                <option value="shortest">Shortest duration</option>
                <option value="longest">Longest duration</option>
              </select>
              {sp.q && <input type="hidden" name="q" value={sp.q} />}
              <button type="submit" className="text-xs text-forest hover:underline">Apply</button>
            </form>
          </div>
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-6">
          <FilterSidebar />
          <div className="space-y-3">
            {items.length === 0 ? (
              <EmptyState query={sp.q} />
            ) : (
              items.map((i) => (
                <ResultRow
                  key={i.id}
                  item={{
                    slug: i.slug,
                    title: i.title,
                    description: i.description,
                    thumbnail_url: i.thumbnail_url,
                    duration_seconds: i.duration_seconds,
                    speaker_name: speakerMap.get(i.speaker_id || "")?.name,
                    topics: [topicMap.get(i.primary_topic_id || "")?.name || "", ...i.secondary_topics].filter(Boolean),
                    level: i.level,
                    content_type: i.content_type,
                    source_platform: i.source_platform,
                  }}
                />
              ))
            )}
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}

function EmptyState({ query }: { query?: string }) {
  return (
    <div className="rounded-xl border border-dashed border-line-strong bg-paper/60 px-6 py-14 text-center">
      <div className="h-12 w-12 grid place-items-center mx-auto rounded-full bg-cream-2 text-ink-muted mb-3">
        <SearchIcon size={20} />
      </div>
      <div className="serif text-xl text-ink">No results found</div>
      <p className="text-sm text-ink-muted mt-2">
        Try checking your spelling{query ? ` for "${query}"` : ""} or using different keywords.
      </p>
    </div>
  );
}
