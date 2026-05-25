import Link from "next/link";
import { Layers, Play, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { fmtDurationHuman } from "@/lib/utils";
import type { Series } from "@/lib/types";

export function SeriesCard({
  series,
  speaker_name,
}: {
  series: Series;
  speaker_name?: string | null;
}) {
  return (
    <Link
      href={`/series/${series.slug}`}
      className="group rounded-xl border border-line bg-card overflow-hidden hover:shadow-md transition-all flex flex-col"
    >
      <div className="relative aspect-[16/9] bg-cream-2">
        {series.thumbnail_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={series.thumbnail_url}
            alt=""
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
        <div className="absolute top-2 left-2">
          <Badge tone="ink" className="bg-ink/80 backdrop-blur">
            <Layers size={11} /> Series
          </Badge>
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="font-medium text-ink leading-snug group-hover:text-forest line-clamp-2">
          {series.title}
        </div>
        {speaker_name && (
          <div className="mt-1 text-xs text-ink-muted">{speaker_name}</div>
        )}
        <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
          {series.level && <Badge tone="green">{series.level}</Badge>}
          {series.language && <Badge tone="gray">{series.language}</Badge>}
        </div>
        <div className="mt-3 flex items-center gap-3 text-xs text-ink-faint">
          <span className="inline-flex items-center gap-1">
            <Play size={11} /> {series.total_episodes} episodes
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={11} /> {fmtDurationHuman(series.estimated_total_duration_seconds)}
          </span>
        </div>
        <div className="mt-4 pt-3 border-t border-line text-sm font-medium text-forest group-hover:text-forest-deep inline-flex items-center justify-between">
          Start series <span>→</span>
        </div>
      </div>
    </Link>
  );
}
