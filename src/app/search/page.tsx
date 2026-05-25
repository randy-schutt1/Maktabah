import Link from "next/link";
import { Search as SearchIcon, RotateCcw, BookOpen, Compass, HelpCircle } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { SearchBar } from "@/components/site/SearchBar";
import { FilterSidebar } from "@/components/site/FilterSidebar";
import { ResultRow } from "@/components/site/ResultRow";
import { fetchContent, speakersByIds, topicsByIds, fetchTopics, fetchSpeakers } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Search = {
  q?: string;
  type?: string;
  level?: string;
  lang?: string;
  platform?: string;
  topic?: string;
  speaker?: string;
  sort?: "recent" | "relevant" | "shortest" | "longest";
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const sp = await searchParams;
  
  // Load topics & speakers for the accordion filters sidebar
  const [topics, speakers] = await Promise.all([
    fetchTopics(),
    fetchSpeakers()
  ]);

  // Execute database query with dynamic accordion filters applied
  const items = await fetchContent({
    search: sp.q,
    type: sp.type,
    level: sp.level,
    language: sp.lang,
    platform: sp.platform,
    topicId: sp.topic,
    speakerId: sp.speaker,
    sort: sp.sort,
  });

  const speakerMap = await speakersByIds(items.map((i) => i.speaker_id));
  const topicMap = await topicsByIds(items.map((i) => i.primary_topic_id));

  // Determine active filtering labels to show breadcrumb or tag indicators if needed
  const activeFiltersCount = [sp.type, sp.level, sp.lang, sp.platform, sp.topic, sp.speaker].filter(Boolean).length;

  return (
    <SiteShell>
      <Container className="pt-8 pb-16">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-xs font-bold text-forest uppercase tracking-widest leading-none mb-1 block">
                Discovery Engine
              </span>
              <h1 className="serif text-3xl md:text-4xl text-ink font-bold leading-tight">
                {sp.q ? (
                  <>Search results for &ldquo;<span className="text-forest italic">{sp.q}</span>&rdquo;</>
                ) : (
                  "Explore Islamic Knowledge"
                )}
              </h1>
            </div>
            {activeFiltersCount > 0 && (
              <Link
                href={sp.q ? `/search?q=${encodeURIComponent(sp.q)}` : "/search"}
                className="text-xs font-bold text-ink-muted hover:text-red-500 flex items-center gap-1.5 self-start md:self-auto border border-line px-3 py-1.5 rounded-full bg-paper hover:bg-red-50/20 transition-all shadow-sm"
              >
                <RotateCcw size={12} />
                <span>Clear {activeFiltersCount} active filter{activeFiltersCount > 1 ? "s" : ""}</span>
              </Link>
            )}
          </div>
          
          <SearchBar defaultValue={sp.q || ""} size="md" />
          
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-ink-muted border-b border-line pb-4">
            <span className="font-semibold text-ink-faint">
              Showing {items.length} dynamic result{items.length === 1 ? "" : "s"}
            </span>
            <form className="flex items-center gap-2 self-end sm:self-auto">
              <label className="text-[11px] font-bold text-ink-faint uppercase tracking-wider">Sort by</label>
              <select
                name="sort"
                defaultValue={sp.sort || "relevant"}
                className="h-9 rounded-xl border border-line-strong bg-card px-3 text-xs font-semibold focus:outline-none focus:border-forest/50 transition-colors shadow-sm"
              >
                <option value="relevant">Most relevant</option>
                <option value="recent">Recently added</option>
                <option value="shortest">Shortest duration</option>
                <option value="longest">Longest duration</option>
              </select>
              {sp.q && <input type="hidden" name="q" value={sp.q} />}
              {sp.type && <input type="hidden" name="type" value={sp.type} />}
              {sp.level && <input type="hidden" name="level" value={sp.level} />}
              {sp.lang && <input type="hidden" name="lang" value={sp.lang} />}
              {sp.platform && <input type="hidden" name="platform" value={sp.platform} />}
              {sp.topic && <input type="hidden" name="topic" value={sp.topic} />}
              {sp.speaker && <input type="hidden" name="speaker" value={sp.speaker} />}
              <button 
                type="submit" 
                className="h-9 px-4 rounded-xl text-xs font-bold bg-forest text-cream hover:bg-forest-deep shadow-md shadow-forest/10 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Apply
              </button>
            </form>
          </div>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Collapsible Accordion Filters Sidebar */}
          <FilterSidebar topics={topics} speakers={speakers} />
          
          <div className="space-y-4">
            {items.length === 0 ? (
              <EmptyState query={sp.q} hasFilters={activeFiltersCount > 0} />
            ) : (
              <div className="space-y-4 animate-fade-in">
                {items.map((i) => (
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
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}

function EmptyState({ query, hasFilters }: { query?: string; hasFilters: boolean }) {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong bg-card/60 backdrop-blur px-8 py-16 text-center max-w-2xl mx-auto shadow-md">
      {/* Decorative Book-stand Alcove illustration/icon */}
      <div className="relative h-28 w-28 mx-auto mb-6 flex items-center justify-center">
        {/* Arched backdrop background */}
        <div className="absolute inset-0 bg-cream border border-line rounded-t-full rounded-b-lg opacity-80 shadow-inner flex items-center justify-center">
          <div className="absolute inset-2 border border-dashed border-line rounded-t-full rounded-b-md" />
        </div>
        
        {/* Core stand icon */}
        <div className="relative z-10 p-4 rounded-full bg-forest text-cream shadow-md shadow-forest/20 animate-pulse">
          <BookOpen size={36} />
        </div>
        
        {/* Small floating sparkles/compass elements */}
        <div className="absolute top-2 right-2 text-gold">
          <Compass size={16} />
        </div>
        <div className="absolute bottom-2 left-2 text-forest-deep opacity-60">
          <HelpCircle size={14} />
        </div>
      </div>

      <h3 className="serif text-2xl font-bold text-ink mb-3 leading-tight">
        No Islamic Lectures Found
      </h3>
      <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed mb-8">
        {query ? (
          <>We couldn&rsquo;t find anything matching &ldquo;<span className="text-forest font-semibold italic">{query}</span>&rdquo; in our curated database.</>
        ) : (
          "No content items matched the selected combination of search filters."
        )}
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {hasFilters ? (
          <Link
            href="/search"
            className="w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-bold bg-forest text-cream hover:bg-forest-deep transition-all shadow-md shadow-forest/10 hover:scale-[1.02] active:scale-95 inline-flex items-center justify-center gap-2"
          >
            <RotateCcw size={14} />
            <span>Reset All Filters</span>
          </Link>
        ) : (
          <Link
            href="/suggest"
            className="w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-bold bg-forest text-cream hover:bg-forest-deep transition-all shadow-md shadow-forest/10 hover:scale-[1.02] active:scale-95 inline-flex items-center justify-center gap-2"
          >
            <span>Suggest a Lecture</span>
          </Link>
        )}
        <Link
          href="/"
          className="w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-bold border border-line bg-paper text-ink-muted hover:bg-cream-2 hover:text-forest transition-all hover:scale-[1.02] active:scale-95 inline-flex items-center justify-center"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
