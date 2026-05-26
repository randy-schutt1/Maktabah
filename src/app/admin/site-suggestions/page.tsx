import { MessageSquare, Flag, ExternalLink, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { AdminKpi } from "@/components/admin/AdminKpi";
import { Badge } from "@/components/ui/Badge";
import { getSupabaseAdmin } from "@/lib/supabase";
import { requireAdmin } from "@/lib/admin-guard";
import { fmtDate } from "@/lib/utils";
import { setSiteSuggestionStatus } from "@/lib/admin-actions";

export const dynamic = "force-dynamic";

type SiteSuggestion = {
  id: string;
  category: "improvement" | "issue" | "other";
  subject: string | null;
  details: string;
  page_url: string | null;
  submitter_name: string | null;
  submitter_email: string | null;
  status: "new" | "reviewing" | "planned" | "done" | "dismissed";
  admin_notes: string | null;
  created_at: string;
};

const STATUS_OPTIONS: SiteSuggestion["status"][] = [
  "new",
  "reviewing",
  "planned",
  "done",
  "dismissed",
];

export default async function SiteSuggestionsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; status?: string }>;
}) {
  const { tab: rawTab, status: rawStatus } = await searchParams;
  const tab: "improvement" | "issue" =
    rawTab === "issue" ? "issue" : "improvement";
  const statusFilter = (rawStatus as SiteSuggestion["status"] | undefined) || null;

  await requireAdmin();
  const sb = getSupabaseAdmin();
  let q = sb
    .from("site_suggestions")
    .select("*")
    .eq("category", tab)
    .order("created_at", { ascending: false });
  if (statusFilter) q = q.eq("status", statusFilter);
  const { data } = await q;
  const items = (data || []) as SiteSuggestion[];

  // KPIs derived from ALL rows (not filtered) so the counts make sense
  const { data: allRows } = await sb
    .from("site_suggestions")
    .select("category,status");
  const all = (allRows || []) as Pick<SiteSuggestion, "category" | "status">[];
  const inCategory = all.filter((r) => r.category === tab);
  const kpis = {
    total: inCategory.length,
    new: inCategory.filter((r) => r.status === "new").length,
    reviewing: inCategory.filter((r) => r.status === "reviewing").length,
    planned: inCategory.filter((r) => r.status === "planned").length,
    done: inCategory.filter((r) => r.status === "done").length,
  };

  const heading =
    tab === "improvement" ? "Site Improvement Suggestions" : "Issue Reports";
  const blurb =
    tab === "improvement"
      ? "Ideas submitted by users for making Maktabah better."
      : "Issues users have reported with the site, content, or experience.";

  return (
    <>
      <AdminTopbar subtitle={heading} />
      <div className="mb-6">
        <h1 className="serif text-2xl text-ink flex items-center gap-2">
          {tab === "improvement" ? (
            <MessageSquare size={20} className="text-forest" />
          ) : (
            <Flag size={20} className="text-rose" />
          )}{" "}
          {heading}
        </h1>
        <p className="text-sm text-ink-muted">{blurb}</p>
      </div>

      <div className="mb-5 inline-flex rounded-xl border border-line bg-card p-1">
        <TabLink
          href="/admin/site-suggestions?tab=improvement"
          active={tab === "improvement"}
          label="Improvements"
        />
        <TabLink
          href="/admin/site-suggestions?tab=issue"
          active={tab === "issue"}
          label="Issues"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <AdminKpi label="Total" value={kpis.total} icon={Sparkles} tone="green" subtitle="In this category" />
        <AdminKpi label="New" value={kpis.new} icon={Clock} tone="amber" subtitle="Awaiting triage" />
        <AdminKpi label="Reviewing" value={kpis.reviewing} icon={MessageSquare} tone="blue" subtitle="Being assessed" />
        <AdminKpi label="Planned" value={kpis.planned} icon={CheckCircle2} tone="green" subtitle="On the roadmap" />
        <AdminKpi label="Done" value={kpis.done} icon={CheckCircle2} tone="green" subtitle="Shipped or fixed" />
      </div>

      <div className="rounded-xl border border-line bg-card p-3 mb-3 flex flex-wrap gap-2 items-center">
        <div className="text-xs text-ink-muted px-2">Status:</div>
        <StatusFilterLink tab={tab} value={null} active={!statusFilter} label="All" />
        {STATUS_OPTIONS.map((s) => (
          <StatusFilterLink
            key={s}
            tab={tab}
            value={s}
            active={statusFilter === s}
            label={s[0].toUpperCase() + s.slice(1)}
          />
        ))}
      </div>

      <div className="rounded-xl border border-line bg-card overflow-hidden">
        {items.length === 0 ? (
          <div className="px-6 py-16 text-center text-ink-muted text-sm">
            Nothing here yet.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
                <th className="text-left px-4 py-3">Submission</th>
                <th className="text-left px-3 py-3">Submitter</th>
                <th className="text-left px-3 py-3">Page</th>
                <th className="text-left px-3 py-3">Date</th>
                <th className="text-left px-3 py-3">Status</th>
                <th className="px-3 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {items.map((s) => (
                <tr key={s.id} className="hover:bg-cream-2/40 align-top">
                  <td className="px-4 py-3 max-w-lg">
                    {s.subject && (
                      <div className="font-medium text-ink line-clamp-2 mb-1">{s.subject}</div>
                    )}
                    <div className="text-xs text-ink-muted whitespace-pre-wrap line-clamp-4">
                      {s.details}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-ink text-xs">
                    <div className="font-medium">{s.submitter_name || "Anonymous"}</div>
                    {s.submitter_email && (
                      <a
                        href={`mailto:${s.submitter_email}`}
                        className="text-ink-muted hover:text-forest text-[11px]"
                      >
                        {s.submitter_email}
                      </a>
                    )}
                  </td>
                  <td className="px-3 py-3 text-xs">
                    {s.page_url ? (
                      <a
                        href={s.page_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-forest hover:underline inline-flex items-center gap-1"
                      >
                        <ExternalLink size={11} />
                        <span className="truncate max-w-[140px] inline-block align-middle">
                          {s.page_url.replace(/^https?:\/\//, "")}
                        </span>
                      </a>
                    ) : (
                      <span className="text-ink-faint">—</span>
                    )}
                  </td>
                  <td className="px-3 py-3 text-xs text-ink-muted whitespace-nowrap">
                    {fmtDate(s.created_at)}
                  </td>
                  <td className="px-3 py-3">
                    <Badge
                      tone={
                        s.status === "new"
                          ? "amber"
                          : s.status === "reviewing"
                            ? "blue"
                            : s.status === "planned"
                              ? "green"
                              : s.status === "done"
                                ? "green"
                                : "gray"
                      }
                    >
                      {s.status}
                    </Badge>
                  </td>
                  <td className="px-3 py-3">
                    <form action={setSiteSuggestionStatus} className="flex items-center gap-1">
                      <input type="hidden" name="id" value={s.id} />
                      <select
                        name="status"
                        defaultValue={s.status}
                        className="h-8 rounded-md border border-line-strong bg-card px-2 text-xs"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      <button
                        type="submit"
                        className="h-8 px-2 rounded-md bg-forest text-cream text-xs font-medium hover:bg-forest-deep"
                      >
                        Save
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

function TabLink({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <a
      href={href}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
        active ? "bg-forest text-cream" : "text-ink-muted hover:text-ink"
      }`}
    >
      {label}
    </a>
  );
}

function StatusFilterLink({
  tab,
  value,
  active,
  label,
}: {
  tab: "improvement" | "issue";
  value: string | null;
  active: boolean;
  label: string;
}) {
  const params = new URLSearchParams({ tab });
  if (value) params.set("status", value);
  return (
    <a
      href={`/admin/site-suggestions?${params.toString()}`}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium border transition ${
        active
          ? "bg-forest text-cream border-forest"
          : "bg-card text-ink border-line hover:border-forest/40"
      }`}
    >
      {label}
    </a>
  );
}

