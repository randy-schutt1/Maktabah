import Link from "next/link";
import { BadgeCheck, Play, Globe, BookOpen, FileText, Tv, Mic, BarChart2, Youtube, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Thumbnail } from "./Thumbnail";
import { fmtDurationHuman } from "@/lib/utils";

export type ResultRowItem = {
  slug: string;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  duration_seconds: number | null;
  speaker_name?: string | null;
  topics?: string[];
  level?: string | null;
  content_type?: string | null;
  source_platform?: string | null;
};

function FormatIcon({ type }: { type: string | null | undefined }) {
  const t = type?.toLowerCase() || "";
  if (t.includes("course") || t.includes("series")) {
    return <BookOpen size={11} className="shrink-0" />;
  }
  if (t.includes("khutbah")) return <Mic size={11} className="shrink-0" />;
  if (t.includes("reminder")) return <FileText size={11} className="shrink-0" />;
  return <Tv size={11} className="shrink-0" />;
}

export function ResultRow({ item }: { item: ResultRowItem }) {
  const topics = Array.from(new Set(item.topics || []));

  return (
    <Link
      href={`/content/${item.slug}`}
      className="group flex flex-col sm:flex-row gap-5 rounded-2xl border border-line bg-card overflow-hidden p-4 hover:shadow-lg hover:border-forest/20 transition-all active:scale-[0.99] w-full relative"
    >
      {/* Thumbnail Left */}
      <div className="relative aspect-video w-full sm:w-48 md:w-56 flex-shrink-0 rounded-xl bg-cream-2 overflow-hidden border border-line shadow-sm">
        <Thumbnail
          src={item.thumbnail_url}
          alt={item.title}
          seed={item.slug}
          className="group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Content Type badge top left */}
        {item.content_type && (
          <div className="absolute top-2 left-2">
            <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-ink/80 backdrop-blur text-cream uppercase tracking-wider">
              {item.content_type}
            </span>
          </div>
        )}
        
        {/* Duration bottom right */}
        {item.duration_seconds && (
          <div className="absolute bottom-2 right-2 rounded bg-ink/80 px-1.5 py-0.5 text-[10px] text-cream font-medium">
            {fmtDurationHuman(item.duration_seconds).replace("hours", "h").replace("mins", "m")}
          </div>
        )}
      </div>

      {/* Details Right */}
      <div className="flex-1 min-w-0 py-0.5 flex flex-col justify-between">
        <div>
          <h3 className="serif text-base font-bold text-forest group-hover:text-forest-deep transition leading-snug line-clamp-1 mb-1">
            {item.title}
          </h3>
          
          {item.speaker_name && (
            <div className="flex items-center gap-1 text-xs font-semibold text-ink-muted mb-2 leading-none">
              <span>{item.speaker_name}</span>
              <BadgeCheck size={13} className="text-forest shrink-0" />
            </div>
          )}

          {/* Meta capsules list */}
          <div className="flex flex-wrap items-center gap-3 text-[10px] text-ink-faint leading-none mb-3 font-semibold">
            {item.content_type && (
              <span className="flex items-center gap-1">
                <FormatIcon type={item.content_type} />
                <span>{item.content_type}</span>
              </span>
            )}
            {item.level && (
              <span className="flex items-center gap-1 border-l border-line/60 pl-3">
                <BarChart2 size={11} className="shrink-0" />
                <span>{item.level}</span>
              </span>
            )}
            {item.source_platform && (
              <span className="flex items-center gap-1 border-l border-line/60 pl-3">
                <Globe size={11} className="shrink-0" />
                <span>{item.source_platform}</span>
              </span>
            )}
          </div>
          
          {/* Topic Tags */}
          {topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {topics.slice(0, 3).map((t) => (
                <Badge key={t} tone="outline" className="bg-paper text-ink-muted text-[9px] py-0 px-2 rounded-full font-medium">
                  {t}
                </Badge>
              ))}
            </div>
          )}

          {item.description && (
            <p className="text-xs text-ink-muted leading-relaxed line-clamp-2 font-medium mb-1">
              {item.description}
            </p>
          )}
        </div>

        {/* Bottom Play bar */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-line/50 text-xs font-semibold text-forest mt-auto">
          <span className="flex items-center gap-1">
            <Play size={11} fill="currentColor" />
            <span>Open lecture page</span>
          </span>
          {item.source_platform === "YouTube" ? (
            <span className="text-[10px] text-red-600 font-bold flex items-center gap-1 shrink-0 bg-red-50 border border-red-200/30 px-1.5 py-0.5 rounded">
              <Youtube size={11} className="text-red-600 shrink-0" />
              <span>YouTube</span>
            </span>
          ) : (
            <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          )}
        </div>
      </div>
    </Link>
  );
}
