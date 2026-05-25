import Link from "next/link";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { fetchSeries, speakersByIds } from "@/lib/queries";
import { Plus } from "lucide-react";
import { fmtDurationHuman } from "@/lib/utils";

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
          <p className="text-sm text-ink-muted">Curate structured lecture collections.</p>
        </div>
        <Button variant="primary"><Plus size={14}/> Add Series</Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
        {series.map((s) => (
          <Link key={s.id} href={`/series/${s.slug}`} className="rounded-xl border border-line bg-card overflow-hidden hover:shadow-md transition group">
            <div className="relative aspect-video bg-cream-2">
              {s.thumbnail_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.thumbnail_url} alt="" className="h-full w-full object-cover" />
              )}
            </div>
            <div className="p-4">
              <div className="font-medium text-ink group-hover:text-forest line-clamp-1">{s.title}</div>
              <div className="text-xs text-ink-muted mt-0.5">{speakerMap.get(s.speaker_id || "")?.name}</div>
              <div className="mt-2 flex gap-1.5 flex-wrap">
                <Badge tone="green">{s.level}</Badge>
                <Badge tone="gold">{s.total_episodes} episodes</Badge>
                <Badge tone="outline">{fmtDurationHuman(s.estimated_total_duration_seconds)}</Badge>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
