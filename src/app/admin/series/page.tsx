import Link from "next/link";
import { Plus, Edit3, Trash2 } from "lucide-react";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { fetchSeries, speakersByIds } from "@/lib/queries";
import { deleteSeries } from "@/lib/admin-actions";

export const dynamic = "force-dynamic";

export default async function AdminSeriesPage() {
  const series = await fetchSeries();
  const speakerMap = await speakersByIds(series.map((s) => s.speaker_id));
  return (
    <>
      <AdminTopbar subtitle="Manage Series" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="serif text-2xl text-ink">Series</h1>
          <p className="text-sm text-ink-muted">
            Curate structured lecture collections. {series.length} series total.
          </p>
        </div>
        <ButtonLink href="/admin/series/new" variant="primary">
          <Plus size={14} /> Add Series
        </ButtonLink>
      </div>
      <div className="rounded-xl border border-line bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
              <th className="text-left px-4 py-3">Title</th>
              <th className="text-left px-3 py-3">Speaker</th>
              <th className="text-left px-3 py-3">Level</th>
              <th className="text-left px-3 py-3">Language</th>
              <th className="text-left px-3 py-3">Episodes</th>
              <th className="text-left px-3 py-3">Featured</th>
              <th className="px-3 py-3 w-px"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {series.map((s) => (
              <tr key={s.id} className="hover:bg-cream-2/40">
                <td className="px-4 py-3">
                  <Link href={`/series/${s.slug}`} className="font-medium text-ink hover:text-forest">
                    {s.title}
                  </Link>
                </td>
                <td className="px-3 py-3 text-ink-muted">
                  {speakerMap.get(s.speaker_id || "")?.name || "—"}
                </td>
                <td className="px-3 py-3"><Badge tone="green">{s.level || "—"}</Badge></td>
                <td className="px-3 py-3 text-ink-muted">{s.language || "—"}</td>
                <td className="px-3 py-3 text-ink-muted">{s.total_episodes}</td>
                <td className="px-3 py-3">
                  {s.is_featured && <Badge tone="gold">Featured</Badge>}
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-1">
                    <ButtonLink href={`/admin/series/${s.id}/edit`} variant="ghost" size="sm">
                      <Edit3 size={12} /> Edit
                    </ButtonLink>
                    <form action={deleteSeries}>
                      <input type="hidden" name="id" value={s.id} />
                      <Button type="submit" variant="ghost" size="icon" title="Delete series">
                        <Trash2 size={14} className="text-rose" />
                      </Button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
