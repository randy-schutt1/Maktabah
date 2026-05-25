import Link from "next/link";
import { BadgeCheck, Play, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Thumbnail } from "./Thumbnail";
import { fmtDurationHuman } from "@/lib/utils";
import type { Series } from "@/lib/types";

export function SeriesCard({
  series,
  speaker_name,
}: {
  series: Series;
  speaker_name?: string | null;
}) {
  // Determine badge type
  let badgeLabel = "NEW";
  let badgeColor = "bg-blue-600 text-cream";
  if (series.is_featured) {
    badgeLabel = "FEATURED";
    badgeColor = "bg-emerald-700 text-cream";
  } else if (series.total_episodes > 15) {
    badgeLabel = "POPULAR";
    badgeColor = "bg-amber-600 text-cream";
  } else if (series.estimated_total_duration_seconds && series.estimated_total_duration_seconds > 30000) {
    badgeLabel = "TRENDING";
    badgeColor = "bg-teal-600 text-cream";
  }

  return (
    <Link
      href={`/series/${series.slug}`}
      className="group rounded-2xl border border-line bg-card overflow-hidden hover:shadow-lg hover:border-forest/20 transition-all flex flex-col active:scale-[0.99] w-full"
    >
      <div className="relative aspect-[16/10] bg-cream-2 overflow-hidden border-b border-line">
        <Thumbnail
          src={series.thumbnail_url}
          alt={series.title}
          seed={series.slug}
          className="group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badge Top Left */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${badgeColor}`}>
            {badgeLabel}
          </span>
        </div>
        
        {/* Badge Bottom Right */}
        <div className="absolute bottom-3 right-3">
          <Badge tone="green" className="bg-forest text-cream border-none font-medium px-2 py-0.5 rounded text-[10px] tracking-wider uppercase shadow-sm">
            {series.total_episodes} {series.total_episodes === 1 ? "Episode" : "Episodes"}
          </Badge>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="serif text-base font-bold text-forest group-hover:text-forest-deep transition line-clamp-1 mb-1 leading-snug">
            {series.title}
          </h3>
          
          {speaker_name && (
            <div className="flex items-center gap-1 text-xs font-semibold text-ink-muted mb-1.5 leading-none">
              <span>{speaker_name}</span>
              <BadgeCheck size={13} className="text-forest shrink-0" />
            </div>
          )}
          
          <div className="flex items-center gap-1.5 text-[11px] text-ink-faint mb-4 leading-none font-medium">
            <BookOpen size={11} className="shrink-0" />
            <span>Curated Series</span>
          </div>
          
          {/* Metadata Grid */}
          <div className="grid grid-cols-4 gap-1 py-2 px-1 rounded-lg bg-paper border border-line/60 text-center mb-4">
            <div>
              <div className="text-[9px] uppercase tracking-wider text-ink-faint leading-none font-semibold scale-90">Level</div>
              <div className="text-[10px] font-bold text-ink mt-1 truncate">{series.level || "General"}</div>
            </div>
            <div className="border-l border-line/60">
              <div className="text-[9px] uppercase tracking-wider text-ink-faint leading-none font-semibold scale-90">Episodes</div>
              <div className="text-[10px] font-bold text-ink mt-1">{series.total_episodes}</div>
            </div>
            <div className="border-l border-line/60">
              <div className="text-[9px] uppercase tracking-wider text-ink-faint leading-none font-semibold scale-90">Duration</div>
              <div className="text-[10px] font-bold text-ink mt-1 truncate px-0.5">
                {series.estimated_total_duration_seconds
                  ? fmtDurationHuman(series.estimated_total_duration_seconds)
                      .replace("hours", "h")
                      .replace("hour", "h")
                      .replace("mins", "m")
                      .replace("min", "m")
                  : "N/A"}
              </div>
            </div>
            <div className="border-l border-line/60">
              <div className="text-[9px] uppercase tracking-wider text-ink-faint leading-none font-semibold scale-90">Language</div>
              <div className="text-[10px] font-bold text-ink mt-1 truncate">{series.language || "English"}</div>
            </div>
          </div>
          
          {series.description && (
            <p className="text-xs text-ink-muted leading-relaxed line-clamp-2 mb-4 font-medium">
              {series.description}
            </p>
          )}
        </div>
        
        {/* Play Button */}
        <div className="h-10 w-full rounded-lg bg-forest text-cream font-semibold text-xs flex items-center justify-center gap-2 group-hover:bg-forest-deep transition active:scale-[0.97] cursor-pointer shadow-sm mt-auto">
          <Play size={12} fill="currentColor" />
          <span>Start Series</span>
        </div>
      </div>
    </Link>
  );
}

