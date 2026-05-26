import Link from "next/link";
import {
  Compass,
  ArrowRight,
  BookOpen,
  Users,
  Milestone,
  Sprout,
  Shield,
  Scale,
  BookMarked,
  Bookmark,
} from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container, SectionHead } from "@/components/site/Container";
import { SearchBar } from "@/components/site/SearchBar";
import { TrustPillars } from "@/components/site/TrustPillars";
import {
  fetchSeries,
  speakersByIds,
  fetchHomeStats,
  fetchFeaturedHomeContent,
} from "@/lib/queries";
import { FeaturedContentCard } from "@/components/site/FeaturedContentCard";
import { fetchSiteContent } from "@/lib/site-content";
import { getCurrentUser } from "@/lib/supabase-server";
import { ContinueWatchingRail } from "@/components/site/ContinueWatchingRail";
import { getCuratedSeries } from "@/lib/curated";
import { fmtDurationHuman } from "@/lib/utils";
import { Thumbnail } from "@/components/site/Thumbnail";
import { Badge } from "@/components/ui/Badge";


const suggestions = ["Salah", "Quran", "Seerah", "Tawbah", "Marriage", "Riba"];

const circularCategories = [
  {
    name: "Belief",
    sub: "Aqidah, creed",
    icon: BookMarked,
    href: "/topics/category/belief-and-creed",
  },
  {
    name: "Worship",
    sub: "Salah, Ramadan, Hajj",
    icon: Sprout,
    href: "/topics/category/worship-and-practice",
  },
  {
    name: "Quran & Tafsir",
    sub: "Understanding the Quran",
    icon: BookOpen,
    href: "/topics/category/quran-and-tafsir",
  },
  {
    name: "Seerah",
    sub: "Life of the Prophet ﷺ",
    icon: Compass,
    href: "/topics/category/prophet-hadith-and-companions",
  },
  {
    name: "Family",
    sub: "Marriage, Parenting",
    icon: Users,
    href: "/topics/category/family-and-society",
  },
  {
    name: "Personal Growth",
    sub: "Tazkiyah, Mindset",
    icon: Milestone,
    href: "/topics/category/character-and-spiritual-growth",
  },
  {
    name: "Society",
    sub: "Community, Ethics",
    icon: Shield,
    href: "/topics/category/daily-life-and-finance",
  },
  {
    name: "Finance & Work",
    sub: "Halal Living, Tools",
    icon: Scale,
    href: "/topics/category/daily-life-and-finance",
  },
];

export default async function Home() {
  const [featuredVideos, featuredSeriesAll, seriesFallback, stats, copy, user] =
    await Promise.all([
      fetchFeaturedHomeContent(),
      fetchSeries({ featured: true, limit: 8 }),
      fetchSeries({ limit: 8 }),
      fetchHomeStats(),
      fetchSiteContent(),
      getCurrentUser(),
    ]);

  // Prefer admin-curated featured series; fall back to first 4 alphabetical so
  // the rail isn't empty if the curator hasn't picked any yet.
  const seriesForRail =
    featuredSeriesAll.length > 0 ? featuredSeriesAll : seriesFallback;
  const featuredSeries = seriesForRail.slice(0, 4);

  const speakerIds = [
    ...featuredVideos.map((v) => v.speaker_id),
    ...seriesForRail.map((s) => s.speaker_id),
  ];
  const speakerMap = await speakersByIds(speakerIds);
  const roadmap = getCuratedSeries("start-here-new-muslim");

  const heroHeadline = copy["home.hero.headline"]?.value || "Islamic knowledge, curated for you.";
  const heroSubhead =
    copy["home.hero.subhead"]?.value ||
    "Discover reliable talks, lectures and series from trusted scholars and institutions. No algorithm. Just knowledge that benefits.";

  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cream via-cream to-paper/30">
        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
          {/* Left Arch Alcove */}
          <div className="hidden lg:block absolute left-4 xl:left-8 top-1/2 -translate-y-1/2 w-48 xl:w-56 h-[320px] xl:h-[380px] select-none pointer-events-none opacity-90 transition-all hover:opacity-100 duration-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero_arch_left.png"
              alt=""
              className="w-full h-full object-contain filter drop-shadow-xl"
            />
          </div>

          {/* Right Arch Alcove */}
          <div className="hidden lg:block absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 w-48 xl:w-56 h-[320px] xl:h-[380px] select-none pointer-events-none opacity-90 transition-all hover:opacity-100 duration-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero_arch_right.png"
              alt=""
              className="w-full h-full object-contain filter drop-shadow-xl"
            />
          </div>

          <div className="max-w-2xl mx-auto text-center relative z-10">
            <h1 className="serif text-4xl md:text-5xl lg:text-[54px] font-bold text-forest leading-tight mb-4">
              {heroHeadline}
            </h1>
            <p className="text-ink-muted text-base md:text-lg mb-8 leading-relaxed">
              {heroSubhead}
            </p>
            <SearchBar size="lg" />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-ink-muted">
              <span className="text-xs uppercase tracking-wider text-ink-faint">Try searching:</span>
              {suggestions.map((s) => (
                <Link
                  key={s}
                  href={`/search?q=${encodeURIComponent(s)}`}
                  className="text-xs px-3.5 py-1 rounded-full bg-card border border-line text-ink-muted hover:border-forest/40 hover:text-forest transition shadow-sm font-medium"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Continue watching (signed-in only) */}
      {user && (
        <Container className="mt-10">
          <ContinueWatchingRail userId={user.id} variant="rail" />
        </Container>
      )}

      {/* Featured videos (admin-curated bento rail) */}
      {featuredVideos.length > 0 && (
        <Container className="my-12">
          <SectionHead
            eyebrow="Hand-picked"
            title="Featured this week"
            action={
              <Link
                href="/search"
                className="text-sm text-forest font-semibold hover:text-forest-deep transition flex items-center gap-1"
              >
                Browse all <ArrowRight size={14} />
              </Link>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[minmax(0,1fr)]">
            {featuredVideos.map((v, i) => (
              <FeaturedContentCard
                key={v.id}
                large={i === 0 && featuredVideos.length >= 4}
                item={{
                  slug: v.slug,
                  title: v.title,
                  thumbnail_url: v.thumbnail_url,
                  speaker_name: speakerMap.get(v.speaker_id || "")?.name,
                  content_type: v.content_type,
                  duration_seconds: v.duration_seconds,
                  format: v.format,
                  href:
                    v.format === "Playlist" && v.series_id
                      ? undefined
                      : `/content/${v.slug}`,
                }}
              />
            ))}
          </div>
        </Container>
      )}

      {/* New-Muslim roadmap promo */}
      {roadmap && (
        <Container className="my-12">
          <Link
            href={`/series/${roadmap.slug}`}
            className="group relative block rounded-2xl overflow-hidden bg-gradient-to-br from-forest-deep via-forest to-forest-soft text-cream p-7 md:p-9 ring-1 ring-forest-deep/40 hover:ring-cream/30 transition duration-300"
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
                  <h2 className="serif text-2xl md:text-3xl leading-tight text-cream mb-1.5 font-semibold">
                    {roadmap.title}
                  </h2>
                  <p className="text-cream/80 text-sm md:text-base leading-snug">
                    {roadmap.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-cream text-forest-deep font-semibold hover:bg-cream/90 transition shadow-sm cursor-pointer">
                  Begin your journey <ArrowRight size={16} />
                </span>
              </div>
            </div>
          </Link>
        </Container>
      )}

      {/* Explore by Topic */}
      <Container className="mb-14 mt-8">
        <SectionHead
          eyebrow="Explore by Topic"
          title="Browse by what matters"
          action={
            <Link
              href="/topics"
              className="text-sm text-forest font-semibold hover:text-forest-deep transition flex items-center gap-1"
            >
              View all topics <ArrowRight size={14} />
            </Link>
          }
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-5 justify-items-center">
          {circularCategories.map((c) => {
            const IconComponent = c.icon;
            return (
              <Link
                key={c.name}
                href={c.href}
                className="group flex flex-col items-center text-center w-full max-w-[120px]"
              >
                <div className="h-16 w-16 md:h-20 md:w-20 rounded-full bg-cream-2 border border-line flex items-center justify-center text-forest group-hover:bg-forest group-hover:text-cream transition-all duration-300 shadow-sm relative active:scale-95">
                  <IconComponent size={24} className="md:size-7" />
                </div>
                <div className="font-semibold text-ink group-hover:text-forest text-xs md:text-sm mt-3 transition duration-200 line-clamp-1">
                  {c.name}
                </div>
                <div className="text-[10px] text-ink-faint mt-1 line-clamp-1 leading-none">
                  {c.sub}
                </div>
              </Link>
            );
          })}
        </div>
      </Container>

      {/* Start with these */}
      <Container className="mb-14">
        <SectionHead
          eyebrow="Start with these"
          title="Beginner friendly series and talks"
          action={
            <Link
              href="/series"
              className="text-sm text-forest font-semibold hover:text-forest-deep transition flex items-center gap-1"
            >
              View all <ArrowRight size={14} />
            </Link>
          }
        />
        {featuredSeries.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSeries.map((s) => (
              <Link
                key={s.id}
                href={`/series/${s.slug}`}
                className="group rounded-2xl border border-line bg-card overflow-hidden hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-cream-2 overflow-hidden">
                  <Thumbnail
                    src={s.thumbnail_url}
                    alt={s.title}
                    seed={s.slug}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge tone="green" className="bg-forest text-cream border-none font-medium px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">
                      {s.total_episodes} {s.total_episodes === 1 ? "Episode" : "Episodes"}
                    </Badge>
                  </div>
                  <div
                    className="absolute top-3 right-3 h-8 w-8 rounded-full bg-ink/75 hover:bg-forest text-cream flex items-center justify-center transition border border-cream/10 cursor-pointer"
                    aria-label="Bookmark"
                  >
                    <Bookmark size={13} />
                  </div>
                  {s.estimated_total_duration_seconds && (
                    <div className="absolute bottom-3 right-3 rounded bg-ink/80 px-1.5 py-0.5 text-[10px] text-cream font-medium">
                      {fmtDurationHuman(s.estimated_total_duration_seconds)}
                    </div>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="serif text-lg font-semibold text-ink group-hover:text-forest line-clamp-1 leading-snug">
                    {s.title}
                  </h3>
                  <div className="mt-1 text-xs text-ink-muted">
                    {speakerMap.get(s.speaker_id || "")?.name || "Multiple Speakers"}
                  </div>
                  <div className="mt-4 pt-3 border-t border-line text-xs font-semibold text-forest group-hover:text-forest-deep flex items-center justify-between mt-auto">
                    Start series <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>

      {/* Trust Pillars */}
      <Container className="mb-14">
        <TrustPillars />
      </Container>

      {/* Statistics & Hadith Banner */}
      <Container className="mb-14">
        <div className="rounded-2xl border border-line bg-card p-8 shadow-sm flex flex-col lg:flex-row gap-8 items-center">
          {/* Left side: Hadith */}
          <div className="flex-1 relative pr-0 lg:pr-8 border-b lg:border-b-0 lg:border-r border-line pb-6 lg:pb-0">
            <div className="text-4xl text-gold font-serif leading-none absolute -top-4 -left-2 opacity-20 select-none">&ldquo;</div>
            <p className="serif text-xl md:text-[22px] italic text-ink leading-relaxed max-w-xl pl-4">
              &ldquo;Whoever travels a path in search of knowledge, Allah will make easy for him a path to Paradise.&rdquo;
            </p>
            <p className="mt-3 text-xs text-ink-muted uppercase tracking-wider pl-4">— Hadith, Sahih Muslim</p>
          </div>
          
          {/* Right side: Statistics */}
          <div className="flex-1 w-full grid grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 rounded-full bg-cream-2 flex items-center justify-center text-forest mb-2">
                <BookOpen size={18} />
              </div>
              <div className="serif text-2xl md:text-3xl font-bold text-forest">
                {stats.resources.toLocaleString()}+
              </div>
              <div className="mt-1 text-[10px] text-ink-muted uppercase tracking-wider">Curated Resources</div>
            </div>
            
            <div className="flex flex-col items-center border-x border-line px-2">
              <div className="h-10 w-10 rounded-full bg-cream-2 flex items-center justify-center text-forest mb-2">
                <Users size={18} />
              </div>
              <div className="serif text-2xl md:text-3xl font-bold text-forest">
                {stats.speakers.toLocaleString()}+
              </div>
              <div className="mt-1 text-[10px] text-ink-muted uppercase tracking-wider">Trusted Scholars</div>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="h-10 w-10 rounded-full bg-cream-2 flex items-center justify-center text-forest mb-2">
                <Compass size={18} />
              </div>
              <div className="serif text-2xl md:text-3xl font-bold text-forest">
                {stats.institutions.toLocaleString()}+
              </div>
              <div className="mt-1 text-[10px] text-ink-muted uppercase tracking-wider">Institutions</div>
            </div>
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}
