import { SiteShell } from "@/components/site/SiteShell";
import { TopicDirectory } from "@/components/site/TopicDirectory";
import { fetchTopics } from "@/lib/queries";
import { CATEGORY_GROUP_ORDER } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function TopicsPage() {
  const topics = await fetchTopics();
  const visibleTopics = topics.filter((t) => (t.content_count || 0) > 0 || t.slug === "new-muslim");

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

  return (
    <SiteShell>
      <TopicDirectory
        groups={orderedGroups}
      />
    </SiteShell>
  );
}
