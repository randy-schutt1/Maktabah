import Link from "next/link";
import { Plus, Edit3, Trash2, ArrowUpDown } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { fetchTopics } from "@/lib/queries";
import { deleteTopic } from "@/lib/admin-actions";
import { topicLabel } from "@/lib/types";

export const dynamic = "force-dynamic";

const TOPIC_SORTS = {
  name: { label: "Name (A→Z)", cmp: (a: Topic, b: Topic) => a.name.localeCompare(b.name) },
  name_desc: { label: "Name (Z→A)", cmp: (a: Topic, b: Topic) => b.name.localeCompare(a.name) },
  content_desc: {
    label: "Most content first",
    cmp: (a: Topic, b: Topic) => (b.content_count ?? 0) - (a.content_count ?? 0),
  },
  content_asc: {
    label: "Least content first",
    cmp: (a: Topic, b: Topic) => (a.content_count ?? 0) - (b.content_count ?? 0),
  },
  curator: {
    label: "Curator order (default)",
    cmp: (a: Topic, b: Topic) =>
      (a.sort_order ?? 999) - (b.sort_order ?? 999) ||
      a.name.localeCompare(b.name),
  },
} as const;
type TopicSortKey = keyof typeof TOPIC_SORTS;

// Imported lazily — keep at bottom of imports above.
type Topic = Awaited<ReturnType<typeof fetchTopics>>[number];

export default async function AdminTopicsPage({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string }>;
}) {
  const raw = await searchParams;
  const sortKey: TopicSortKey =
    raw.sort && raw.sort in TOPIC_SORTS ? (raw.sort as TopicSortKey) : "curator";
  const cmp = TOPIC_SORTS[sortKey].cmp;

  const topics = await fetchTopics();
  const groups = topics.reduce<Record<string, typeof topics>>((acc, t) => {
    const k = t.category_group || "Other";
    if (!acc[k]) acc[k] = [];
    acc[k].push(t);
    return acc;
  }, {});
  // Apply the selected sort within each group.
  for (const list of Object.values(groups)) list.sort(cmp);

  return (
    <>
      <AdminTopbar subtitle="Manage Topics" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="serif text-2xl text-ink">Topics</h1>
          <p className="text-sm text-ink-muted">
            Curate and organize your topic taxonomy. {topics.length} topics across{" "}
            {Object.keys(groups).length} groups.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1 text-xs text-ink-muted px-2">
            <ArrowUpDown size={12} /> Sort within group
          </div>
          <div className="inline-flex rounded-md border border-line bg-card overflow-hidden">
            {(
              Object.entries(TOPIC_SORTS) as [TopicSortKey, { label: string }][]
            ).map(([key, { label }]) => {
              const active = sortKey === key;
              return (
                <Link
                  key={key}
                  href={key === "curator" ? "/admin/topics" : `/admin/topics?sort=${key}`}
                  className={`px-2.5 py-1.5 text-[11px] font-medium transition ${
                    active
                      ? "bg-forest text-cream"
                      : "text-ink-muted hover:text-ink hover:bg-cream-2"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
          <ButtonLink href="/admin/topics/new" variant="primary">
            <Plus size={14} /> Add Topic
          </ButtonLink>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4 pb-12">
        {Object.entries(groups).map(([group, list]) => (
          <div key={group} className="rounded-xl border border-line bg-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-medium text-ink">{group}</div>
              <Badge tone="gray">
                {list.length} {list.length === 1 ? "topic" : "topics"}
              </Badge>
            </div>
            <ul className="divide-y divide-line">
              {list.map((t) => (
                <li
                  key={t.id}
                  className="flex items-center justify-between py-2.5 gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-ink">
                      {topicLabel(t)}
                    </div>
                    {t.tagline && (
                      <div className="text-xs text-ink-faint line-clamp-1">
                        {t.tagline}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Badge tone="green">{t.content_count}</Badge>
                    <ButtonLink
                      href={`/admin/topics/${t.id}/edit`}
                      variant="ghost"
                      size="sm"
                    >
                      <Edit3 size={12} /> Edit
                    </ButtonLink>
                    <form action={deleteTopic}>
                      <input type="hidden" name="id" value={t.id} />
                      <Button
                        type="submit"
                        variant="ghost"
                        size="icon"
                        title="Delete topic"
                      >
                        <Trash2 size={14} className="text-rose" />
                      </Button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
