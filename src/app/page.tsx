import Link from "next/link";
import { Compass, ArrowRight, BookOpen } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container, SectionHead } from "@/components/site/Container";
import { SearchBar } from "@/components/site/SearchBar";
import { TrustPillars } from "@/components/site/TrustPillars";
import { TopicCard } from "@/components/site/TopicCard";
import { FeaturedContentCard, type FeaturedTile } from "@/components/site/FeaturedContentCard";
import {
  fetchTopics,
  fetchFeaturedHomeContent,
  speakersByIds,
} from "@/lib/queries";
import { CATEGORY_GROUP_ORDER, topicLabel } from "@/lib/types";
import { getCuratedSeries } from "@/lib/curated";

const suggestions = ["How to pray", "Who is Allah?", "Story of the Prophet ﷺ", "Halal & haram", "My first Ramadan"];

export default async function Home() {
  const [topics, featured] = await Promise.all([
    fetchTopics(),
    fetchFeaturedHomeContent(),
  ]);
  const speakerMap = await speakersByIds(featured.map((r) => r.speaker_id));

  const tiles: FeaturedTile[] = featured.map((c, i) => ({
    slug: c.slug,
    title: c.title,
    thumbnail_url: c.thumbnail_url,
    speaker_name: speakerMap.get(c.speaker_id || "")?.name,
    content_type: c.content_type,
    level: c.level,
    duration_seconds: c.duration_seconds,
    format: c.format,
    // Featured tiles always link to their content detail — the content page handles
    // both single videos and full-playlist embeds gracefully.
    href: undefined,
    eyebrow:
      i === 0
        ? "Start here"
        : c.title.toLowerCase().includes("makkah live")
          ? "Live now"
          : c.format === "Playlist"
            ? null
            : null,
  }));

  // Group topics into the new 8 friendly buckets and order them.
  const groups = new Map<string, typeof topics>();
  for (const t of topics) {
    const k = t.category_group || "Going Deeper";
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(t);
  }
  const orderedGroups = CATEGORY_GROUP_ORDER.map((g) => [g, groups.get(g) || []] as const).filter(
    ([, list]) => list.length > 0
  );

  const featuredTopics = topics.filter((t) => t.is_featured).slice(0, 8);
  const roadmap = getCuratedSeries("start-here-new-muslim");

  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-cream via-cream to-paper"
        />

        <Container className="py-16 md:py-24 grid lg:grid-cols-[1fr_minmax(0,720px)_1fr] gap-8 items-center">
          <div
            className="hidden lg:block h-64 rounded-2xl bg-cover bg-center opacity-95"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80)",
            }}
          />
          <div className="text-center">
            <p className="text-sm text-forest font-medium tracking-wider uppercase mb-3">
              Islamic knowledge,
            </p>
            <h1 className="serif text-5xl md:text-6xl text-ink leading-[1.05] mb-5">
              curated for you.
            </h1>
            <p className="text-ink-muted max-w-xl mx-auto mb-8">
              Trusted lectures, talks, and series — organised so a new Muslim can find their
              footing and a lifelong student can keep digging. No algorithm, no clutter.
            </p>
            <SearchBar size="lg" />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {suggestions.map((s) => (
                <Link
                  key={s}
                  href={`/search?q=${encodeURIComponent(s)}`}
                  className="text-xs px-3 py-1.5 rounded-full bg-card border border-line text-ink-muted hover:border-forest/30 hover:text-forest transition"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
          <div
            className="hidden lg:block h-64 rounded-2xl bg-cover bg-center opacity-95"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1591030412437-9f3d1495bbb6?w=600&q=80)",
            }}
          />
        </Container>
      </section>

      {/* New-Muslim roadmap promo */}
      {roadmap && (
        <Container className="mb-12">
          <Link
            href={`/series/${roadmap.slug}`}
            className="group relative block rounded-2xl overflow-hidden bg-gradient-to-br from-forest-deep via-forest to-forest-soft text-cream p-7 md:p-9 ring-1 ring-forest-deep/40 hover:ring-cream/30 transition"
          >
            <div
              aria-hidden
              className="absolute -right-16 -bottom-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
            />
            <div
              aria-hidden
              className="absolute left-1/3 -top-20 h-56 w-56 rounded-full bg-cream/10 blur-3xl"
            />
            <div className="relative flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
              <div className="flex items-start gap-4 max-w-2xl">
                <div className="h-12 w-12 rounded-xl bg-cream/15 grid place-items-center text-cream backdrop-blur ring-1 ring-cream/20 flex-shrink-0">
                  <Compass size={22} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-cream/70 mb-1">
                    {roadmap.hero_eyebrow}
                  </div>
                  <h2 className="serif text-2xl md:text-3xl leading-tight text-cream mb-1.5">
                    {roadmap.title}
                  </h2>
                  <p className="text-cream/80 text-sm md:text-base leading-snug">
                    {roadmap.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cream/10 text-cream/85 text-xs">
                  <BookOpen size={12} /> {roadmap.episodes.length} steps
                </span>
                <span className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-cream text-forest-deep font-medium hover:bg-cream/90 transition shadow-sm">
                  Begin your journey <ArrowRight size={16} />
                </span>
              </div>
            </div>
          </Link>
        </Container>
      )}

      {/* Featured "Start with these" — 1 large + 6 small */}
      <Container className="mb-14">
        <SectionHead
          eyebrow="Hand-picked"
          title="Start with these"
          action={
            <Link
              href="/search?sort=recent"
              className="text-sm text-forest font-medium hover:text-forest-deep"
            >
              Browse the library →
            </Link>
          }
        />
        {tiles.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:auto-rows-[200px]">
            <div className="lg:col-span-2 lg:row-span-2">
              <FeaturedContentCard item={tiles[0]} large />
            </div>
            {tiles.slice(1).map((t) => (
              <FeaturedContentCard key={t.slug} item={t} />
            ))}
          </div>
        )}
      </Container>

      {/* Topic groups — friendly 8 buckets */}
      <Container className="mb-14">
        <SectionHead
          eyebrow="Explore the library"
          title="Browse by what matters"
          action={
            <Link
              href="/topics"
              className="text-sm text-forest font-medium hover:text-forest-deep"
            >
              All topics →
            </Link>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {orderedGroups.map(([group, list]) => (
            <Link
              key={group}
              href={`/topics#${encodeURIComponent(group)}`}
              className="group rounded-xl border border-line bg-card p-5 hover:shadow-md hover:border-forest/30 transition flex flex-col gap-2"
            >
              <div className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                {list.length} {list.length === 1 ? "topic" : "topics"}
              </div>
              <div className="serif text-xl text-ink group-hover:text-forest leading-tight">
                {group}
              </div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {list.slice(0, 3).map((t) => (
                  <span
                    key={t.id}
                    className="text-[11px] px-2 py-0.5 rounded-full bg-cream-2 border border-line text-ink-muted"
                  >
                    {topicLabel(t)}
                  </span>
                ))}
                {list.length > 3 && (
                  <span className="text-[11px] text-ink-faint">
                    +{list.length - 3}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </Container>

      {/* Featured topic chips for quick jumping */}
      {featuredTopics.length > 0 && (
        <Container className="mb-14">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-ink-faint mb-1">
                Most asked about
              </div>
              <h2 className="serif text-2xl text-ink">Popular topics</h2>
            </div>
            <Link
              href="/topics"
              className="text-sm text-forest font-medium hover:text-forest-deep"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {featuredTopics.map((t) => (
              <TopicCard key={t.id} topic={t} />
            ))}
          </div>
        </Container>
      )}

      <Container className="mb-14">
        <TrustPillars />
      </Container>

      <Container className="mb-14">
        <div className="rounded-2xl border border-line bg-forest text-cream relative overflow-hidden">
          <div className="relative grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-cream/15">
            <Stat label="Curated lectures" value="281" />
            <Stat label="Trusted speakers" value="110" />
            <Stat label="Topics" value="15" />
          </div>
          <div className="relative px-6 py-8 text-center border-t border-cream/15">
            <p className="serif text-2xl italic max-w-2xl mx-auto leading-snug">
              &ldquo;Whoever travels a path in search of knowledge, Allah will make easy for him a
              path to Paradise.&rdquo;
            </p>
            <p className="mt-3 text-sm text-cream/65">— Hadith, Sahih Muslim</p>
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-6 py-8 text-center">
      <div className="serif text-4xl text-cream">{value}</div>
      <div className="mt-1 text-sm text-cream/60 uppercase tracking-wider">{label}</div>
    </div>
  );
}
