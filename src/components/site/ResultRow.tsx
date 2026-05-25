import Link from "next/link";
import { Clock, Youtube } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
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

export function ResultRow({ item }: { item: ResultRowItem }) {
  const topics = Array.from(new Set(item.topics || []));

  return (
    <Link
      href={`/content/${item.slug}`}
      className="group flex gap-4 rounded-xl border border-line bg-card overflow-hidden p-3 hover:shadow-md hover:border-forest/20 transition-all"
    >
      <div className="relative aspect-video w-56 flex-shrink-0 rounded-lg bg-cream-2 overflow-hidden">
        {item.thumbnail_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.thumbnail_url}
            alt=""
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
        {item.duration_seconds && (
          <div className="absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded bg-ink/80 px-1.5 py-0.5 text-[11px] text-cream font-medium">
            <Clock size={10} /> {fmtDurationHuman(item.duration_seconds)}
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0 py-1">
        <div className="font-medium text-ink leading-snug group-hover:text-forest line-clamp-2">
          {item.title}
        </div>
        {item.speaker_name && (
          <div className="mt-1 text-sm text-ink-muted">{item.speaker_name}</div>
        )}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {item.content_type && <Badge tone="green">{item.content_type}</Badge>}
          {item.level && <Badge tone="gray">{item.level}</Badge>}
          {topics.slice(0, 3).map((t) => (
            <Badge key={t} tone="outline">
              {t}
            </Badge>
          ))}
        </div>
        {item.description && (
          <p className="mt-2 text-sm text-ink-muted line-clamp-2">{item.description}</p>
        )}
      </div>
      {item.source_platform === "YouTube" && (
        <div className="flex items-center pr-3">
          <Badge tone="rose" className="bg-rose-50">
            <Youtube size={11} /> YouTube
          </Badge>
        </div>
      )}
    </Link>
  );
}
