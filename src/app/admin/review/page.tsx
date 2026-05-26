import { CheckSquare, Eye, MoreHorizontal, ListChecks, AlertCircle, UserCheck, Edit3 } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { AdminKpi } from "@/components/admin/AdminKpi";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { getSupabaseAdmin } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin-guard";
import { speakersByIds, topicsByIds } from "@/lib/queries";
import { fmtDate, fmtDuration } from "@/lib/utils";
import type { ContentItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function ReviewQueue() {
  await requireAdmin();
  const sb = getSupabaseAdmin();
  const { data } = await sb
    .from("content_items")
    .select("*")
    .in("review_status", ["needs_review", "imported"])
    .neq("publication_status", "published")
    .order("created_at", { ascending: false })
    .limit(50);
  const items = (data || []) as ContentItem[];
  const speakers = await speakersByIds(items.map((i) => i.speaker_id));
  const topics = await topicsByIds(items.map((i) => i.primary_topic_id));

  return (
    <>
      <AdminTopbar subtitle="Review Queue" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="serif text-2xl text-ink">Review Queue</h1>
          <p className="text-sm text-ink-muted">Review and approve content before it is published.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">Export</Button>
          <Button variant="primary" size="sm">Filters</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
        <AdminKpi label="Total in Queue" value={items.length} icon={ListChecks} tone="green" subtitle="All items" />
        <AdminKpi label="New" value={items.filter((i) => i.review_status === "imported").length} icon={AlertCircle} tone="amber" subtitle="Recently added" />
        <AdminKpi label="In Review" value={items.filter((i) => i.review_status === "needs_review").length} icon={Eye} tone="blue" subtitle="Assigned to you" />
        <AdminKpi label="Pending Changes" value={0} icon={Edit3} tone="amber" subtitle="Awaiting edit" />
        <AdminKpi label="Ready to Publish" value={0} icon={UserCheck} tone="green" subtitle="Approved" />
      </div>

      <div className="rounded-xl border border-line bg-card p-4 mb-3 flex flex-wrap gap-2 items-center">
        <Input placeholder="Search content..." className="max-w-sm" />
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Content Type: All</option></select>
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Topic: All</option></select>
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Source Platform: All</option></select>
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Assigned To: All</option></select>
        <button className="ml-auto text-sm text-forest hover:underline">Clear Filters</button>
      </div>

      <div className="rounded-xl border border-line bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
              <th className="text-left px-4 py-3">Content</th>
              <th className="text-left px-3 py-3">Speaker</th>
              <th className="text-left px-3 py-3">Type</th>
              <th className="text-left px-3 py-3">Topic</th>
              <th className="text-left px-3 py-3">Source</th>
              <th className="text-left px-3 py-3">Assigned</th>
              <th className="text-left px-3 py-3">Date</th>
              <th className="text-left px-3 py-3">Status</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((c) => (
              <tr key={c.id} className="hover:bg-cream-2/40">
                <td className="px-4 py-3 max-w-sm">
                  <div className="flex items-center gap-3">
                    {c.thumbnail_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.thumbnail_url} alt="" className="h-10 w-16 rounded object-cover" />
                    )}
                    <div className="min-w-0">
                      <div className="font-medium text-ink line-clamp-1">{c.title}</div>
                      <div className="text-xs text-ink-muted">{fmtDuration(c.duration_seconds)}</div>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-ink">{speakers.get(c.speaker_id || "")?.name || "—"}</td>
                <td className="px-3 py-3"><Badge tone="gray">{c.content_type}</Badge></td>
                <td className="px-3 py-3"><Badge tone="green">{topics.get(c.primary_topic_id || "")?.name || "—"}</Badge></td>
                <td className="px-3 py-3"><Badge tone="rose">{c.source_platform}</Badge></td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 grid place-items-center rounded-full bg-forest text-cream text-[10px]">MA</span>
                    <span className="text-xs text-ink-muted">Maktabah Admin</span>
                  </div>
                </td>
                <td className="px-3 py-3 text-xs text-ink-muted">{fmtDate(c.created_at)}</td>
                <td className="px-3 py-3"><Badge tone="amber">{c.review_status.replace(/_/g, " ")}</Badge></td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1">
                    <ButtonLink href={`/admin/content/${c.id}/edit`} variant="secondary" size="sm"><CheckSquare size={12}/> Review</ButtonLink>
                    <button className="h-8 w-8 grid place-items-center rounded hover:bg-cream-2 text-ink-muted"><MoreHorizontal size={14}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 text-xs text-ink-muted px-2">
        All content must be reviewed for accuracy, appropriateness, and quality before publication.
      </div>
    </>
  );
}
