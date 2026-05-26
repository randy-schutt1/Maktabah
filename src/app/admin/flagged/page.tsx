import { Flag, AlertTriangle, Eye, CheckCircle2, MoreHorizontal, ListChecks } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { AdminKpi } from "@/components/admin/AdminKpi";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { fetchFlags } from "@/lib/queries";
import { getSupabaseAdmin } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin-guard";
import { fmtDate } from "@/lib/utils";
import type { ContentItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function Flagged() {
  const flags = await fetchFlags();
  await requireAdmin();
  const sb = getSupabaseAdmin();
  const { data } = await sb
    .from("content_items")
    .select("*")
    .in("id", flags.map((f) => f.content_item_id));
  const itemMap = new Map<string, ContentItem>(
    (data || []).map((i) => [(i as ContentItem).id, i as ContentItem])
  );

  return (
    <>
      <AdminTopbar subtitle="Flagged Content Queue" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="serif text-2xl text-ink">Flagged Content Queue</h1>
          <p className="text-sm text-ink-muted">Review content that has been reported for potential issues.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">Export</Button>
          <Button variant="primary" size="sm">Filters</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        <AdminKpi label="Total Flagged" value={flags.length} icon={Flag} tone="rose" subtitle="All time" />
        <AdminKpi label="Newly Flagged" value={flags.filter(f => f.status === 'new').length} icon={AlertTriangle} tone="amber" subtitle="Submitted recently" />
        <AdminKpi label="Under Review" value={flags.filter(f => f.status === 'in_review').length} icon={Eye} tone="blue" subtitle="Being reviewed" />
        <AdminKpi label="Resolved" value={flags.filter(f => f.status === 'resolved').length} icon={CheckCircle2} tone="green" subtitle="Issues fixed" />
        <AdminKpi label="Dismissed" value={2} icon={ListChecks} tone="rose" subtitle="Not an issue" />
      </div>

      <div className="rounded-xl border border-line bg-card p-4 mb-3 flex flex-wrap gap-2">
        <Input placeholder="Search by content..." className="max-w-sm" />
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Issue Type: All</option></select>
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Source Platform: All</option></select>
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Status: All</option></select>
        <button className="ml-auto text-sm text-forest hover:underline">Clear Filters</button>
      </div>

      <div className="rounded-xl border border-line bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
              <th className="text-left px-4 py-3">Content</th>
              <th className="text-left px-3 py-3">Issue Type</th>
              <th className="text-left px-3 py-3">Reported By</th>
              <th className="text-left px-3 py-3">Reason / Details</th>
              <th className="text-left px-3 py-3">Flagged On</th>
              <th className="text-left px-3 py-3">Status</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {flags.map((f) => {
              const c = itemMap.get(f.content_item_id);
              return (
                <tr key={f.id} className="hover:bg-cream-2/40">
                  <td className="px-4 py-3 max-w-md">
                    <div className="flex items-center gap-3">
                      {c?.thumbnail_url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.thumbnail_url} alt="" className="h-10 w-16 rounded object-cover" />
                      )}
                      <div className="min-w-0">
                        <div className="font-medium text-ink line-clamp-1">{c?.title || "—"}</div>
                        <div className="text-xs text-ink-muted">{c?.content_type}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3"><Badge tone="rose">{f.issue_type.replace(/_/g, " ")}</Badge></td>
                  <td className="px-3 py-3 text-ink-muted">{f.reporter_email || "Anonymous"}</td>
                  <td className="px-3 py-3 text-ink-muted line-clamp-2 max-w-xs">{f.details}</td>
                  <td className="px-3 py-3 text-xs text-ink-muted">{fmtDate(f.created_at)}</td>
                  <td className="px-3 py-3">
                    <Badge tone={f.status === "new" ? "amber" : f.status === "resolved" ? "green" : "blue"}>{f.status.replace(/_/g, " ")}</Badge>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1">
                      <Button variant="secondary" size="sm"><Eye size={12}/> Review</Button>
                      <button className="h-8 w-8 grid place-items-center rounded hover:bg-cream-2 text-ink-muted"><MoreHorizontal size={14}/></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-3 rounded-lg border border-rose/20 bg-rose-50 px-3 py-2 text-xs text-ink-muted flex items-center justify-between">
        <span><strong className="text-rose">Review with care</strong> — Please review all details before taking action. If unsure, contact the team for further investigation.</span>
        <button className="text-rose hover:underline">View Guidelines</button>
      </div>
    </>
  );
}
