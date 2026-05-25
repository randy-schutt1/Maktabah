import Link from "next/link";
import { Plus, Edit3, Trash2 } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { fetchTopics } from "@/lib/queries";
import { deleteTopic } from "@/lib/admin-actions";
import { topicLabel } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function AdminTopicsPage() {
  const topics = await fetchTopics();
  const groups = topics.reduce<Record<string, typeof topics>>((acc, t) => {
    const k = t.category_group || "Other";
    if (!acc[k]) acc[k] = [];
    acc[k].push(t);
    return acc;
  }, {});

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
        <ButtonLink href="/admin/topics/new" variant="primary">
          <Plus size={14} /> Add Topic
        </ButtonLink>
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
