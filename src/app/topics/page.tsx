import { SiteShell } from "@/components/site/SiteShell";
import { TopicDirectory } from "@/components/site/TopicDirectory";
import { fetchTopics } from "@/lib/queries";
import { CATEGORY_GROUP_ORDER } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function TopicsPage() {
  const topics = await fetchTopics();
  const visibleTopics = topics.filter((t) => (t.content_count || 0) > 0 || t.slug === "new-muslim");
  const beginner = visibleTopics.filter((t) => t.beginner_friendly);

  const groups = visibleTopics.reduce<Record<string, typeof visibleTopics>>((acc, t) => {
    const k = t.category_group || "Going Deeper";
    if (!acc[k]) acc[k] = [];
    acc[k].push(t);
    return acc;
  }, {});

  // Order groups per the balanced library taxonomy, with unknowns trailing.
  const orderedGroups = (
    CATEGORY_GROUP_ORDER.filter((g) => groups[g])
      .map((g) => [g, groups[g]] as [string, typeof topics])
      .concat(
        Object.entries(groups).filter(
          ([g]) => !(CATEGORY_GROUP_ORDER as readonly string[]).includes(g)
        )
      )
  );

  const findTopicHref = (slug: string, fallbackIndex: number) => {
    const topic = visibleTopics.find((t) => t.slug === slug) || visibleTopics[fallbackIndex] || visibleTopics[0];
    return topic ? `/topics/${topic.slug}` : "/topics";
  };

  const featuredCollections = [
    {
      title: "Start Here",
      body: "Brand new to Islam? Start with our hand-built new Muslim roadmap.",
      iconName: "sparkles" as const,
      tone: "green" as const,
      href: "/series/start-here-new-muslim",
      count: 20,
      countLabel: "lessons",
    },
    {
      title: "How to Worship",
      body: "Prayer, wudu, fasting — your daily practice, walked through step by step.",
      iconName: "book" as const,
      tone: "gold" as const,
      href: findTopicHref("ibadah", 1),
      count: topics.filter((t) => t.category_group === "Worship & Practice").length,
    },
    {
      title: "Beginner-Friendly Topics",
      body: "Clear, accessible introductions across the deen.",
      iconName: "graduation" as const,
      tone: "amber" as const,
      href: findTopicHref("new-muslim", 2),
      count: beginner.length,
    },
  ];

  return (
    <SiteShell>
      <TopicDirectory
        topics={visibleTopics}
        beginner={beginner.slice(0, 6)}
        groups={orderedGroups}
        featuredCollections={featuredCollections}
      />
    </SiteShell>
  );
}
