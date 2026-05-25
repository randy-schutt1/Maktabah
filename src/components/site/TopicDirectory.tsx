"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpenText,
  Sparkles,
  GraduationCap,
  ArrowRight,
  BookOpen,
  Compass,
  Users,
  Milestone,
  Sprout,
  Shield,
  Scale,
  BookMarked,
  ChevronRight,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { TopicCard } from "@/components/site/TopicCard";
import { type Topic, topicLabel } from "@/lib/types";

type FeaturedCollection = {
  title: string;
  body: string;
  href: string;
  count: number;
  tone: "green" | "gold" | "amber";
  iconName: "book" | "sparkles" | "graduation";
};

export function TopicDirectory({
  topics,
  beginner,
  groups,
  featuredCollections,
}: {
  topics: Topic[];
  beginner: Topic[];
  groups: [string, Topic[]][];
  featuredCollections: FeaturedCollection[];
}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredTopics = useMemo(() => {
    if (!q) return topics;
    return topics.filter((topic) =>
      [topic.name, topic.display_name, topic.tagline, topic.description, topic.category_group]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(q))
    );
  }, [q, topics]);

  const filteredGroups = useMemo(() => {
    if (!q) return groups;
    return groups
      .map(([group, list]) => [
        group,
        list.filter((topic) => filteredTopics.some((match) => match.id === topic.id)),
      ] as [string, Topic[]])
      .filter(([, list]) => list.length > 0);
  }, [filteredTopics, groups, q]);

  function getCategoryIcon(groupName: string) {
    const g = groupName.toLowerCase();
    if (g.includes("start here")) return Compass;
    if (g.includes("qur'an") || g.includes("quran")) return BookOpen;
    if (g.includes("prophet")) return Milestone;
    if (g.includes("worship")) return Sprout;
    if (g.includes("belief") || g.includes("faith") || g.includes("knowing")) return Shield;
    if (g.includes("family")) return Users;
    if (g.includes("daily") || g.includes("life")) return Scale;
    return BookMarked;
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cream via-cream to-paper/30">
        <div className="mx-auto max-w-7xl px-6 py-14 relative z-10">
          {/* Right Arch Alcove decoration */}
          <div className="hidden lg:block absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 w-48 xl:w-56 h-[260px] xl:h-[300px] select-none pointer-events-none opacity-90 transition-all hover:opacity-100 duration-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero_arch_right.png"
              alt=""
              className="w-full h-full object-contain filter drop-shadow-md"
            />
          </div>

          <div className="max-w-2xl">
            <h1 className="serif text-4xl text-forest font-semibold mb-3">Explore by Topic</h1>
            <p className="text-ink-muted max-w-xl leading-relaxed">
              Eight bigger buckets, fifteen friendly topics. Whether you&apos;re brand new to Islam
              or going deeper, start anywhere — every door leads inward.
            </p>
            <div className="mt-6 max-w-xl relative shadow-sm">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search topics..."
                className="h-11 w-full rounded-lg border border-line-strong bg-card pl-10 pr-4 text-sm placeholder:text-ink-faint focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10"
              />
            </div>
            
            {/* Green promo card */}
            {!q && (
              <div className="mt-6 p-4 rounded-xl border border-forest/15 bg-forest-faint flex items-center justify-between gap-4 max-w-xl shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-forest text-cream flex items-center justify-center flex-shrink-0 shadow-sm">
                    <GraduationCap size={18} />
                  </div>
                  <div>
                    <div className="font-semibold text-forest text-sm">New to learning?</div>
                    <div className="text-xs text-ink-muted leading-none mt-0.5">Start with our beginner-friendly topics.</div>
                  </div>
                </div>
                <Link
                  href="#beginner-topics"
                  className="text-xs font-semibold text-forest hover:text-forest-deep flex items-center gap-1 shrink-0 transition"
                >
                  View beginner topics <ArrowRight size={12} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Topic Collections */}
      {!q && (
        <section className="mx-auto max-w-7xl px-6 my-14">
          <div className="flex items-center justify-between mb-5">
            <h2 className="serif text-2xl text-ink font-semibold">Featured Topic Collections</h2>
            <Link href="#all" className="text-sm text-forest font-semibold hover:text-forest-deep transition flex items-center gap-1">
              View all collections <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredCollections.map((collection) => (
              <Link
                key={collection.title}
                href={collection.href}
                className="group rounded-2xl border border-line bg-card p-6 hover:shadow-lg hover:border-forest/30 transition duration-300"
              >
                <div className="h-10 w-10 grid place-items-center rounded-xl bg-forest-faint text-forest mb-4 shadow-sm">
                  <CollectionIcon name={collection.iconName} />
                </div>
                <div className="font-semibold text-ink group-hover:text-forest text-base leading-none transition">
                  {collection.title}
                </div>
                <p className="text-xs text-ink-muted mt-2 leading-relaxed h-10 line-clamp-2">
                  {collection.body}
                </p>
                <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-xs font-semibold text-forest mt-auto">
                  <span>{collection.count} topics</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Browse by Category */}
      <section className="mx-auto max-w-7xl px-6 mb-14" id="all">
        <div className="flex items-center justify-between mb-5">
          <h2 className="serif text-2xl text-ink font-semibold">
            {q ? `Topics matching "${query}"` : "Browse by Category"}
          </h2>
        </div>
        {filteredGroups.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line-strong bg-paper px-6 py-12 text-center text-ink-muted">
            No topics match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGroups.map(([group, list]) => {
              const Icon = getCategoryIcon(group);
              const totalResources = list.reduce((acc, t) => acc + (t.content_count || 0), 0);
              return (
                <div
                  key={group}
                  id={group}
                  className="rounded-2xl border border-line bg-card p-6 scroll-mt-24 flex flex-col hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-cream-2 border border-line flex items-center justify-center text-forest shadow-sm shrink-0">
                        <Icon size={18} />
                      </div>
                      <div>
                        <div className="serif text-lg font-semibold text-ink leading-none">{group}</div>
                        <div className="text-[10px] text-ink-faint mt-1 uppercase tracking-wider font-semibold">
                          {list.length} {list.length === 1 ? "topic" : "topics"} · {totalResources} resources
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 flex-1">
                    {list.map((topic) => (
                      <Link
                        key={topic.id}
                        href={`/topics/${topic.slug}`}
                        className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg hover:bg-forest-faint text-sm transition group"
                      >
                        <span className="min-w-0">
                          <span className="text-ink font-semibold group-hover:text-forest block truncate transition">
                            {topicLabel(topic)}
                          </span>
                          {topic.tagline && (
                            <span className="block text-[11px] text-ink-faint line-clamp-1 mt-0.5">
                              {topic.tagline}
                            </span>
                          )}
                        </span>
                        <ChevronRight size={14} className="text-ink-faint group-hover:text-forest group-hover:translate-x-0.5 transition-all shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Beginner-Friendly Topics */}
      {!q && beginner.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 mb-16" id="beginner-topics">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <h2 className="serif text-2xl text-ink font-semibold">Beginner-Friendly Topics</h2>
              <Badge tone="green" className="bg-forest text-cream border-none font-medium px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">Start here</Badge>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {beginner.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function CollectionIcon({ name }: { name: FeaturedCollection["iconName"] }) {
  const Icon =
    name === "book" ? BookOpenText : name === "sparkles" ? Sparkles : GraduationCap;
  return <Icon size={22} />;
}
