"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Sparkles,
  ArrowRight,
  BookOpen,
  Compass,
  Users,
  Milestone,
  Sprout,
  Shield,
  Scale,
  BookMarked,
  type LucideIcon,
} from "lucide-react";
import { type Topic } from "@/lib/types";
import { CATEGORY_GROUP_DETAILS, categoryGroupToSlug, type CategoryGroup } from "@/lib/topic-taxonomy";

const categoryIcons: Record<string, LucideIcon> = {
  "Start Here": Compass,
  "Qur'an & Tafsir": BookOpen,
  "Prophet, Hadith & Companions": Milestone,
  "Belief & Creed": Shield,
  "Worship & Practice": Sprout,
  "Character & Spiritual Growth": Sparkles,
  "Family & Society": Users,
  "Daily Life & Finance": Scale,
  "Learning & Islamic Sciences": BookMarked,
};

export function TopicDirectory({
  groups,
}: {
  groups: [string, Topic[]][];
}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    if (!q) return groups;
    return groups.filter(([group, list]) =>
      [
        group,
        CATEGORY_GROUP_DETAILS[group as CategoryGroup]?.description,
        ...list.flatMap((topic) => [
          topic.name,
          topic.display_name,
          topic.tagline,
          topic.description,
        ]),
      ]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(q))
    );
  }, [groups, q]);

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
            <h1 className="serif text-4xl text-forest font-semibold mb-3">Explore by topic</h1>
            <p className="text-ink-muted max-w-xl leading-relaxed">
              Choose a category to see every video available in that area. No nested topic hunting,
              just the main doors into the library.
            </p>
            <div className="mt-6 max-w-xl relative shadow-sm">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search categories..."
                className="h-11 w-full rounded-lg border border-line-strong bg-card pl-10 pr-4 text-sm placeholder:text-ink-faint focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="mx-auto max-w-7xl px-6 my-14" id="all">
        <div className="flex items-center justify-between mb-5">
          <h2 className="serif text-2xl text-ink font-semibold">
            {q ? `Categories matching "${query}"` : "Browse by Category"}
          </h2>
        </div>
        {filteredGroups.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line-strong bg-paper px-6 py-12 text-center text-ink-muted">
            No categories match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGroups.map(([group, list]) => {
              const Icon = categoryIcons[group] || BookMarked;
              const totalResources = list.reduce((acc, t) => acc + (t.content_count || 0), 0);
              const slug = categoryGroupToSlug(group);
              const detail = CATEGORY_GROUP_DETAILS[group as CategoryGroup];
              return (
                <Link
                  key={group}
                  id={group}
                  href={`/topics/category/${slug}`}
                  className="group rounded-2xl border border-line bg-card p-6 scroll-mt-24 flex flex-col hover:shadow-md hover:border-forest/30 transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-11 w-11 rounded-full bg-cream-2 border border-line flex items-center justify-center text-forest shadow-sm shrink-0 group-hover:bg-forest group-hover:text-cream transition">
                        <Icon size={18} />
                      </div>
                      <div>
                        <div className="serif text-xl font-semibold text-ink leading-none group-hover:text-forest transition">{group}</div>
                        <div className="text-[10px] text-ink-faint mt-1 uppercase tracking-wider font-semibold">
                          {totalResources} {totalResources === 1 ? "video" : "videos"}
                        </div>
                      </div>
                    </div>
                    <ArrowRight size={16} className="text-ink-faint group-hover:text-forest group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                  {detail?.description && (
                    <p className="mt-4 text-sm text-ink-muted leading-relaxed line-clamp-2">
                      {detail.description}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
