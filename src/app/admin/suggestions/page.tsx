import { Sparkles, CheckCircle2, X, Eye, MoreHorizontal, AlertCircle } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { AdminKpi } from "@/components/admin/AdminKpi";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { fetchSuggestions } from "@/lib/queries";
import { fmtDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function Suggestions() {
  const items = await fetchSuggestions();
  const newCount = items.filter((i) => i.status === "new").length;
  const inReview = items.filter((i) => i.status === "in_review").length;
  const approved = items.filter((i) => i.status === "approved").length;
  const rejected = items.filter((i) => i.status === "rejected").length;

  return (
    <>
      <AdminTopbar subtitle="Suggested Resources Queue" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="serif text-2xl text-ink">Suggested Resources Queue</h1>
          <p className="text-sm text-ink-muted">Review community suggestions before adding to the library.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">Export</Button>
          <Button variant="primary" size="sm">Filters</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        <AdminKpi label="Total Suggestions" value={items.length} icon={Sparkles} tone="green" subtitle="All time" />
        <AdminKpi label="New" value={newCount} icon={AlertCircle} tone="amber" subtitle="Submitted recently" />
        <AdminKpi label="In Review" value={inReview} icon={Eye} tone="blue" subtitle="Being reviewed" />
        <AdminKpi label="Approved" value={approved} icon={CheckCircle2} tone="green" subtitle="Ready to add" />
        <AdminKpi label="Rejected" value={rejected} icon={X} tone="rose" subtitle="Not approved" />
      </div>

      <div className="rounded-xl border border-line bg-card p-4 mb-3 flex flex-wrap gap-2">
        <Input placeholder="Search suggestions..." className="max-w-sm" />
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Status: All</option></select>
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Topic: All</option></select>
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Language: All</option></select>
        <select className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"><option>Source: All</option></select>
        <button className="ml-auto text-sm text-forest hover:underline">Clear Filters</button>
      </div>

      <div className="rounded-xl border border-line bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
              <th className="text-left px-4 py-3">Suggested Resource</th>
              <th className="text-left px-3 py-3">Submitted By</th>
              <th className="text-left px-3 py-3">Topic</th>
              <th className="text-left px-3 py-3">Language</th>
              <th className="text-left px-3 py-3">Source</th>
              <th className="text-left px-3 py-3">Date</th>
              <th className="text-left px-3 py-3">Status</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((s) => (
              <tr key={s.id} className="hover:bg-cream-2/40">
                <td className="px-4 py-3 max-w-md">
                  <div className="font-medium text-ink line-clamp-1">{s.suggested_title || s.url}</div>
                  <a href={s.url} target="_blank" rel="noreferrer" className="text-xs text-forest hover:underline truncate block">{s.url}</a>
                </td>
                <td className="px-3 py-3 text-ink text-xs">
                  <div className="font-medium flex items-center gap-1.5">
                    {s.submitter_name || (s.submitter_user_id ? "Signed-in user" : "Anonymous")}
                    {s.submitter_user_id && (
                      <span
                        className="text-[9px] uppercase tracking-wider bg-forest/10 text-forest px-1.5 py-0.5 rounded font-bold"
                        title={`User ID: ${s.submitter_user_id}`}
                      >
                        Signed in
                      </span>
                    )}
                  </div>
                  {s.submitter_email && (
                    <a href={`mailto:${s.submitter_email}`} className="text-ink-muted hover:text-forest text-[11px]">
                      {s.submitter_email}
                    </a>
                  )}
                </td>
                <td className="px-3 py-3"><Badge tone="green">{s.suggested_topic || "—"}</Badge></td>
                <td className="px-3 py-3 text-ink-muted">{s.language || "—"}</td>
                <td className="px-3 py-3"><Badge tone="rose">YouTube</Badge></td>
                <td className="px-3 py-3 text-xs text-ink-muted">{fmtDate(s.created_at)}</td>
                <td className="px-3 py-3">
                  <Badge tone={s.status === "new" ? "amber" : s.status === "in_review" ? "blue" : s.status === "approved" ? "green" : "rose"}>
                    {s.status.replace(/_/g, " ")}
                  </Badge>
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1">
                    <Button variant="secondary" size="sm"><Eye size={12}/> Review</Button>
                    <button className="h-8 w-8 grid place-items-center rounded hover:bg-cream-2 text-ink-muted"><MoreHorizontal size={14}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 text-xs text-ink-muted px-2">
        Suggestions are reviewed by our team for relevance, accuracy, and quality before being added to the library.
      </div>
    </>
  );
}
