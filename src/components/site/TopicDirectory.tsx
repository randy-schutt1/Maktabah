"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, BookOpenText, Sparkles, GraduationCap } from "lucide-react";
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

  return (
    <>
      <section className="relative">
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-cream via-cream to-paper" />
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h1 className="serif text-4xl text-ink mb-3">Explore by Topic</h1>
          <p className="text-ink-muted max-w-2xl">
            Eight bigger buckets, fifteen friendly topics. Whether you&apos;re brand new to Islam
            or going deeper, start anywhere — every door leads inward.
          </p>
          <div className="mt-6 max-w-xl relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics..."
              className="h-11 w-full rounded-md border border-line-strong bg-card pl-9 pr-4 text-sm placeholder:text-ink-faint focus:outline-none focus:border-forest"
            />
          </div>
        </div>
      </section>

      {!q && (
        <section className="mx-auto max-w-7xl px-6 mb-14">
          <h2 className="serif text-xl text-ink mb-4">Featured Topic Collections</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {featuredCollections.map((collection) => (
              <Link
                key={collection.title}
                href={collection.href}
                className="group rounded-xl border border-line bg-card p-5 hover:shadow-md hover:border-forest/30 transition"
              >
                <div className="h-10 w-10 grid place-items-center rounded-lg bg-forest-faint text-forest mb-3">
                  <CollectionIcon name={collection.iconName} />
                </div>
                <div className="font-medium text-ink">{collection.title}</div>
                <p className="text-sm text-ink-muted mt-1">{collection.body}</p>
                <div className="mt-4 inline-flex items-center gap-1.5">
                  <Badge tone={collection.tone}>
                    {collection.count} {collection.count === 1 ? "topic" : "topics"}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-6 mb-14">
        <div className="flex items-center justify-between mb-4">
          <h2 className="serif text-xl text-ink">
            {q ? `Topics matching "${query}"` : "Browse by Category"}
          </h2>
          {!q && (
            <Link href="#all" className="text-sm text-forest hover:text-forest-deep">
              View all categories →
            </Link>
          )}
        </div>
        {filteredGroups.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line-strong bg-paper px-6 py-12 text-center text-ink-muted">
            No topics match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGroups.map(([group, list]) => (
              <div
                key={group}
                id={group}
                className="rounded-xl border border-line bg-card p-5 scroll-mt-24"
              >
                <div className="serif text-lg text-ink leading-tight mb-1">{group}</div>
                <div className="text-xs text-ink-faint mb-4 uppercase tracking-wider">
                  {list.length} {list.length === 1 ? "topic" : "topics"}
                </div>
                <div className="space-y-1.5">
                  {list.map((topic) => (
                    <Link
                      key={topic.id}
                      href={`/topics/${topic.slug}`}
                      className="flex items-center justify-between gap-3 px-3 py-2 rounded-md hover:bg-forest-faint text-sm transition group"
                    >
                      <span>
                        <span className="text-ink font-medium group-hover:text-forest">
                          {topicLabel(topic)}
                        </span>
                        {topic.tagline && (
                          <span className="block text-[11px] text-ink-faint line-clamp-1">
                            {topic.tagline}
                          </span>
                        )}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-ink-faint">
                        {topic.content_count}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {!q && beginner.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 mb-16" id="all">
          <h2 className="serif text-xl text-ink mb-4">Beginner-Friendly Topics</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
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
  return <Icon size={20} />;
}
