import { SiteShell } from "@/components/site/SiteShell";
import { TopicDirectory } from "@/components/site/TopicDirectory";
import { fetchTopics } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function TopicsPage() {
  const topics = await fetchTopics();
  const beginner = topics.filter((t) => t.beginner_friendly).slice(0, 6);

  const groups = topics.reduce<Record<string, typeof topics>>((acc, t) => {
    const k = t.category_group || "Other";
    if (!acc[k]) acc[k] = [];
    acc[k].push(t);
    return acc;
  }, {});

  const findTopicHref = (slug: string, fallbackIndex: number) => {
    const topic = topics.find((t) => t.slug === slug) || topics[fallbackIndex] || topics[0];
    return topic ? `/topics/${topic.slug}` : "/topics";
  };

  const featuredCollections = [
    {
      title: "Essential Foundations",
      body: "Building blocks every Muslim should know and revisit often.",
      iconName: "book" as const,
      tone: "green" as const,
      href: findTopicHref("aqeedah", 0),
      count: topics.filter((t) => t.category_group === "Foundations").length,
    },
    {
      title: "Daily Life & Practice",
      body: "Topics covering everyday Islamic ethics, worship, and habits.",
      iconName: "sparkles" as const,
      tone: "gold" as const,
      href: findTopicHref("ibadah", 1),
      count: topics.filter((t) => t.category_group === "Worship").length,
    },
    {
      title: "Beginner-Friendly",
      body: "Clear, accessible starting points for anyone new to learning Islam.",
      iconName: "graduation" as const,
      tone: "amber" as const,
      href: findTopicHref("new-muslim", 2),
      count: topics.filter((t) => t.beginner_friendly).length,
    },
  ];

  return (
    <SiteShell>
      <TopicDirectory
        topics={topics}
        beginner={beginner}
        groups={Object.entries(groups)}
        featuredCollections={featuredCollections}
      />
    </SiteShell>
  );
}
