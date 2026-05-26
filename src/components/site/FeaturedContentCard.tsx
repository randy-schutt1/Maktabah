import Link from "next/link";
import { PlayCircle, Layers } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Thumbnail } from "./Thumbnail";
import { fmtDuration } from "@/lib/utils";

export type FeaturedTile = {
  slug: string;
  title: string;
  thumbnail_url: string | null;
  speaker_name?: string | null;
  content_type?: string | null;
  level?: string | null;
  duration_seconds?: number | null;
  format?: string | null;
  /** Custom eyebrow label, e.g. "Live now" or "Start here" */
  eyebrow?: string | null;
  /** Override the link destination — e.g. send playlist tiles to /series/<slug> */
  href?: string;
};

export function FeaturedContentCard({
  item,
  large = false,
}: {
  item: FeaturedTile;
  large?: boolean;
}) {
  const href = item.href || `/content/${item.slug}`;
  return (
    <Link
      href={href}
      className={`group relative rounded-2xl border border-line bg-card overflow-hidden hover:shadow-lg hover:border-forest/30 transition-all ${
        large ? "lg:col-span-2 lg:row-span-2" : ""
      }`}
    >
      <div className={`relative ${large ? "aspect-[16/10]" : "aspect-video"} bg-cream-2 overflow-hidden`}>
        <Thumbnail
          src={item.thumbnail_url}
          alt={item.title}
          seed={item.slug}
          className="group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {item.eyebrow && (
            <Badge tone="gold" className="bg-gold/90 border-gold text-white">
              {item.eyebrow}
            </Badge>
          )}
          {item.format === "Playlist" && (
            <Badge tone="ink" className="bg-ink/85 backdrop-blur text-cream">
              <Layers size={11} /> Playlist
            </Badge>
          )}
        </div>
        {/* Suppress the duration badge on series/playlists — cumulative
            durations like "42h" can discourage visitors. Single-video
            content keeps the badge so viewers know it's a short watch. */}
        {item.duration_seconds && item.format !== "Playlist" && (
          <div className="absolute top-3 right-3 rounded bg-ink/80 px-1.5 py-0.5 text-[11px] text-cream font-medium">
            {fmtDuration(item.duration_seconds)}
          </div>
        )}
        <PlayCircle
          size={large ? 64 : 50}
          className="absolute inset-0 m-auto text-cream/90 opacity-0 group-hover:opacity-100 transition drop-shadow-lg"
        />
        <div className={`absolute inset-x-0 bottom-0 p-4 ${large ? "md:p-6" : ""}`}>
          {item.content_type && (
            <div className="text-[10px] uppercase tracking-[0.18em] text-cream/75 mb-1">
              {item.content_type}
            </div>
          )}
          <div
            className={`serif text-cream font-medium leading-tight ${
              large ? "text-2xl md:text-3xl" : "text-lg"
            } line-clamp-2`}
          >
            {item.title}
          </div>
          {item.speaker_name && (
            <div className="mt-1 text-xs text-cream/80">{item.speaker_name}</div>
          )}
        </div>
      </div>
    </Link>
  );
}
