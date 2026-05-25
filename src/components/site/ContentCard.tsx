import Link from "next/link";
import { PlayCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { fmtDuration } from "@/lib/utils";

export type ContentCardData = {
  slug: string;
  title: string;
  thumbnail_url: string | null;
  duration_seconds: number | null;
  speaker_name?: string | null;
  content_type?: string | null;
  level?: string | null;
  source_platform?: string | null;
};

export function ContentCard({ item }: { item: ContentCardData }) {
  return (
    <Link
      href={`/content/${item.slug}`}
      className="group rounded-xl border border-line bg-card overflow-hidden hover:shadow-md transition-all"
    >
      <div className="relative aspect-video bg-cream-2 overflow-hidden">
        {item.thumbnail_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.thumbnail_url}
            alt=""
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
        <div className="absolute top-2 left-2 flex gap-1">
          {item.content_type && (
            <Badge tone="ink" className="bg-ink/80 backdrop-blur">
              {item.content_type}
            </Badge>
          )}
        </div>
        {item.duration_seconds && (
          <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-ink/80 px-1.5 py-0.5 text-[11px] text-cream font-medium">
            <Clock size={10} /> {fmtDuration(item.duration_seconds)}
          </div>
        )}
        <PlayCircle
          size={42}
          className="absolute inset-0 m-auto text-cream/90 opacity-0 group-hover:opacity-100 transition"
        />
      </div>
      <div className="p-4">
        <div className="font-medium text-ink leading-snug line-clamp-2 group-hover:text-forest">
          {item.title}
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-ink-muted">
          {item.speaker_name && <span>{item.speaker_name}</span>}
          {item.level && (
            <>
              <span>•</span>
              <span>{item.level}</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
