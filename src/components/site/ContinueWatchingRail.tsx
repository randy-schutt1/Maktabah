import Link from "next/link";
import { PlayCircle, Clock } from "lucide-react";
import { Thumbnail } from "./Thumbnail";
import { fmtDuration } from "@/lib/utils";
import { fetchContinueWatching, speakersByIds } from "@/lib/queries";

/**
 * Renders a horizontal rail of "Continue Watching" cards for a signed-in user.
 * Renders nothing if the user has no in-progress items.
 */
export async function ContinueWatchingRail({
  userId,
  variant = "rail",
  limit = 8,
}: {
  userId: string;
  variant?: "rail" | "grid";
  limit?: number;
}) {
  const rows = await fetchContinueWatching(userId, limit);
  if (rows.length === 0) return null;

  const speakers = await speakersByIds(rows.map((r) => r.content.speaker_id));

  const containerClass =
    variant === "grid"
      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      : "flex gap-4 overflow-x-auto pb-2 -mx-1 px-1 snap-x snap-mandatory";

  return (
    <section className="mb-10">
      <div className="flex items-end justify-between mb-3">
        <h2 className="serif text-2xl text-ink">Continue watching</h2>
        <span className="text-xs text-ink-muted">
          {rows.length} {rows.length === 1 ? "lecture" : "lectures"} in progress
        </span>
      </div>

      <div className={containerClass}>
        {rows.map((r) => {
          const speaker = speakers.get(r.content.speaker_id || "")?.name;
          const remaining =
            r.duration_seconds != null
              ? Math.max(0, r.duration_seconds - r.position_seconds)
              : null;
          const pct = Math.round(r.progress * 100);
          return (
            <Link
              key={r.content_item_id}
              href={`/content/${r.content.slug}`}
              className={`group rounded-xl border border-line bg-card overflow-hidden hover:shadow-md transition-all ${
                variant === "rail"
                  ? "snap-start shrink-0 w-[260px] sm:w-[300px]"
                  : ""
              }`}
            >
              <div className="relative aspect-video bg-cream-2 overflow-hidden">
                <Thumbnail
                  src={r.content.thumbnail_url}
                  alt={r.content.title}
                  seed={r.content.slug}
                  className="group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
                <PlayCircle
                  size={42}
                  className="absolute inset-0 m-auto text-cream/90 opacity-0 group-hover:opacity-100 transition"
                />

                {/* Progress bar */}
                <div className="absolute bottom-0 inset-x-0 h-1 bg-ink/30">
                  <div
                    className="h-full bg-gold"
                    style={{ width: `${pct}%` }}
                    aria-label={`${pct}% watched`}
                  />
                </div>

                {remaining != null && remaining > 0 && (
                  <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-ink/80 px-1.5 py-0.5 text-[11px] text-cream font-medium">
                    <Clock size={10} /> {fmtDuration(remaining)} left
                  </div>
                )}
              </div>
              <div className="p-3.5">
                <div className="font-medium text-ink leading-snug line-clamp-2 group-hover:text-forest text-sm">
                  {r.content.title}
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[11px] text-ink-muted">
                  {speaker && <span className="truncate">{speaker}</span>}
                  {speaker && <span>•</span>}
                  <span className="text-forest font-semibold">{pct}% watched</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
