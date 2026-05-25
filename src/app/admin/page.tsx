import Link from "next/link";
import type { ComponentType } from "react";
import {
  Files,
  CheckSquare,
  CheckCircle2,
  Flag,
  Sparkles,
  Link2,
  Plus,
  ListChecks,
  Tags,
  Layers,
  Activity,
  AlertTriangle,
  Eye,
  CircleDot,
} from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { AdminKpi } from "@/components/admin/AdminKpi";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { adminStats, fetchSuggestions, fetchFlags, fetchContent } from "@/lib/queries";
import { fmtDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [stats, suggestions, flags, recent] = await Promise.all([
    adminStats(),
    fetchSuggestions(),
    fetchFlags(),
    fetchContent({ limit: 6 }),
  ]);

  return (
    <>
      <AdminTopbar subtitle="Dashboard" />
      <div className="pb-12">
        <div className="mb-6">
          <h1 className="serif text-2xl text-ink">Dashboard</h1>
          <p className="text-sm text-ink-muted">
            Welcome back. Here&apos;s what&apos;s happening with your library.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-7">
          <AdminKpi label="Total Content Items" value="2,458" icon={Files} tone="green" delta="+12" />
          <AdminKpi label="Needs Review" value={stats.needsReview} icon={CheckSquare} tone="amber" subtitle="Pending review" />
          <AdminKpi label="Published" value={stats.published} icon={CheckCircle2} tone="green" subtitle="This month" />
          <AdminKpi label="Flagged" value={stats.flags} icon={Flag} tone="rose" subtitle="Needs attention" />
          <AdminKpi label="Suggested Resources" value={stats.suggestions} icon={Sparkles} tone="blue" subtitle="From community" />
          <AdminKpi label="Broken Links" value={stats.brokenLinks} icon={Link2} tone="rose" subtitle="Missing embeds" />
        </div>

        <div className="grid lg:grid-cols-[2fr_1fr] gap-5 mb-7">
          <div className="rounded-xl border border-line bg-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-medium text-ink">Content Overview</div>
              <div className="flex items-center gap-3 text-xs text-ink-muted">
                <span className="flex items-center gap-1.5"><CircleDot size={10} className="text-forest" /> Published</span>
                <span className="flex items-center gap-1.5"><CircleDot size={10} className="text-amber" /> Needs Review</span>
                <span className="flex items-center gap-1.5"><CircleDot size={10} className="text-rose" /> Flagged</span>
              </div>
            </div>
            <FakeAreaChart />
          </div>
          <div className="rounded-xl border border-line bg-card p-5">
            <div className="font-medium text-ink mb-1">Content by Type</div>
            <div className="text-xs text-ink-muted mb-4">Total: 2,458</div>
            <FakeDonut />
          </div>
        </div>

        <div className="rounded-xl border border-line bg-card p-5 mb-7">
          <div className="font-medium text-ink mb-3">Quick Actions</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <QuickAction href="/admin/content/new" icon={Plus} title="Add Content" subtitle="Import a new resource" tone="green" />
            <QuickAction href="/admin/review" icon={ListChecks} title="Review Queue" subtitle={`${stats.needsReview} pending`} tone="amber" />
            <QuickAction href="/admin/topics" icon={Tags} title="Manage Topics" subtitle="Edit taxonomy" tone="blue" />
            <QuickAction href="/admin/series" icon={Layers} title="Manage Series" subtitle="Curate collections" tone="green" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-5 mb-12">
          <div className="rounded-xl border border-line bg-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-medium text-ink flex items-center gap-2">
                <Activity size={15} /> Recent Activity
              </div>
              <Link href="/admin/content" className="text-xs text-forest hover:underline">View all</Link>
            </div>
            <ul className="divide-y divide-line">
              {recent.map((r) => (
                <li key={r.id} className="py-2.5 flex items-center gap-3">
                  <div className="h-8 w-8 grid place-items-center rounded-full bg-forest-faint text-forest">
                    <CheckCircle2 size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/admin/content/${r.id}/edit`} className="text-sm text-ink hover:text-forest line-clamp-1">{r.title}</Link>
                    <div className="text-xs text-ink-faint">Published • {fmtDate(r.published_at)}</div>
                  </div>
                  <Badge tone="green">Published</Badge>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="font-medium text-ink flex items-center gap-2">
                <AlertTriangle size={15} /> Needs Your Attention
              </div>
              <Link href="/admin/flagged" className="text-xs text-forest hover:underline">View all</Link>
            </div>
            <ul className="divide-y divide-line">
              {suggestions.slice(0, 3).map((s) => (
                <li key={s.id} className="py-2.5 flex items-center gap-3">
                  <div className="h-8 w-8 grid place-items-center rounded-full bg-info/10 text-info">
                    <Sparkles size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-ink line-clamp-1">{s.suggested_title || s.url}</div>
                    <div className="text-xs text-ink-faint">Suggested by {s.submitter_name || "Anonymous"} • {fmtDate(s.created_at)}</div>
                  </div>
                  <ButtonLink href="/admin/suggestions" variant="secondary" size="sm"><Eye size={12} /> Review</ButtonLink>
                </li>
              ))}
              {flags.slice(0, 2).map((f) => (
                <li key={f.id} className="py-2.5 flex items-center gap-3">
                  <div className="h-8 w-8 grid place-items-center rounded-full bg-rose-50 text-rose">
                    <Flag size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-ink line-clamp-1">{f.issue_type.replace(/_/g, " ")}</div>
                    <div className="text-xs text-ink-faint">{f.details?.slice(0, 60) || "Reported issue"}</div>
                  </div>
                  <ButtonLink href="/admin/flagged" variant="secondary" size="sm"><Eye size={12} /> Review</ButtonLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

function QuickAction({
  href,
  icon: Icon,
  title,
  subtitle,
  tone,
}: {
  href: string;
  icon: ComponentType<{ size?: number }>;
  title: string;
  subtitle: string;
  tone: "green" | "amber" | "blue";
}) {
  const accent = {
    green: "bg-forest-faint text-forest",
    amber: "bg-amber-50 text-amber",
    blue: "bg-info/10 text-info",
  }[tone];
  return (
    <Link
      href={href}
      className="flex items-start gap-3 rounded-lg border border-line p-3 hover:border-forest/30 hover:bg-cream-2/40 transition"
    >
      <div className={`h-9 w-9 grid place-items-center rounded-md ${accent}`}>
        <Icon size={16} />
      </div>
      <div>
        <div className="font-medium text-sm text-ink">{title}</div>
        <div className="text-xs text-ink-faint">{subtitle}</div>
      </div>
    </Link>
  );
}

function FakeAreaChart() {
  const points = [12, 18, 16, 24, 22, 30, 28, 36, 34, 40, 38, 46];
  const max = Math.max(...points);
  const w = 100 / (points.length - 1);
  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${i * w},${100 - (p / max) * 90}`)
    .join(" ");
  return (
    <div className="relative h-52">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(27,67,50)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="rgb(27,67,50)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${pathD} L100,100 L0,100 Z`} fill="url(#grad)" />
        <path d={pathD} stroke="rgb(27,67,50)" strokeWidth="0.8" fill="none" />
        {points.map((p, i) => (
          <circle key={i} cx={i * w} cy={100 - (p / max) * 90} r="1" fill="rgb(27,67,50)" />
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex justify-between text-[10px] text-ink-faint">
        {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}

function FakeDonut() {
  const segments = [
    { label: "Lectures", value: 980, color: "#1b4332" },
    { label: "Series Episodes", value: 720, color: "#2d6a4f" },
    { label: "Reminders", value: 420, color: "#b88a3e" },
    { label: "Khutbahs", value: 220, color: "#c98e2c" },
    { label: "Q&A", value: 118, color: "#2c6ea1" },
  ];
  const total = segments.reduce((a, s) => a + s.value, 0);
  let offset = 0;
  const r = 38;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-5">
      <svg viewBox="0 0 100 100" className="h-32 w-32 -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#efe7d7" strokeWidth="14" />
        {segments.map((s) => {
          const len = (s.value / total) * c;
          const el = (
            <circle
              key={s.label}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="14"
              strokeDasharray={`${len} ${c - len}`}
              strokeDashoffset={-offset}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <ul className="flex-1 space-y-1.5 text-xs">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />
              {s.label}
            </span>
            <span className="text-ink-muted">{s.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
