import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { fetchTopics } from "@/lib/queries";
import { Plus } from "lucide-react";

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
          <p className="text-sm text-ink-muted">Curate and organize your topic taxonomy.</p>
        </div>
        <Button variant="primary"><Plus size={14}/> Add Topic</Button>
      </div>
      <div className="grid md:grid-cols-2 gap-4 pb-12">
        {Object.entries(groups).map(([group, list]) => (
          <div key={group} className="rounded-xl border border-line bg-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-medium text-ink">{group}</div>
              <Badge tone="gray">{list.length} topics</Badge>
            </div>
            <ul className="divide-y divide-line">
              {list.map((t) => (
                <li key={t.id} className="flex items-center justify-between py-2.5">
                  <div>
                    <div className="text-sm text-ink">{t.name}</div>
                    <div className="text-xs text-ink-faint line-clamp-1">{t.description}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone="green">{t.content_count} items</Badge>
                    <ButtonLink href="#" variant="ghost" size="sm">Edit</ButtonLink>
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
