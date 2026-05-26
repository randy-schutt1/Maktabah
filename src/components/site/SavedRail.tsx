import Link from "next/link";
import { Bookmark, PlayCircle, Layers } from "lucide-react";
import { Thumbnail } from "./Thumbnail";
import { fmtDate } from "@/lib/utils";
import { fetchBookmarks, speakersByIds } from "@/lib/queries";

/**
 * Profile section that lists everything the user has saved (videos + series).
 * Renders nothing if the user has zero bookmarks.
 */
export async function SavedRail({ userId }: { userId: string }) {
  const rows = await fetchBookmarks(userId);
  if (rows.length === 0) {
    return (
      <section className="mb-10">
        <div className="flex items-end justify-between mb-3">
          <h2 className="serif text-2xl text-ink flex items-center gap-2">
            <Bookmark size={20} className="text-forest" /> Saved for later
          </h2>
        </div>
        <div className="rounded-xl border border-dashed border-line-strong bg-paper px-6 py-12 text-center text-ink-muted text-sm">
          Nothing saved yet. Tap the{" "}
          <Bookmark size={12} className="inline-block align-text-bottom" /> on any
          lecture or series to save it for later.
        </div>
      </section>
    );
  }

  // Resolve speaker names for the rows that need them.
  const speakerIds = rows.flatMap((r) => [
    r.content?.speaker_id ?? null,
    r.series?.speaker_id ?? null,
  ]);
  const speakers = await speakersByIds(speakerIds);

  return (
    <section className="mb-10">
      <div className="flex items-end justify-between mb-3">
        <h2 className="serif text-2xl text-ink flex items-center gap-2">
          <Bookmark size={20} className="text-forest" fill="currentColor" /> Saved for later
        </h2>
        <span className="text-xs text-ink-muted">
          {rows.length} {rows.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {rows.map((r) => {
          if (r.content) {
            const c = r.content;
            const speakerName = speakers.get(c.speaker_id || "")?.name;
            return (
              <Link
                key={`c-${c.id}`}
                href={`/content/${c.slug}`}
                className="group rounded-xl border border-line bg-card overflow-hidden hover:shadow-md transition-all"
              >
                <div className="relative aspect-video bg-cream-2 overflow-hidden">
                  <Thumbnail
                    src={c.thumbnail_url}
                    alt={c.title}
                    seed={c.slug}
                    className="group-hover:scale-105 transition-transform"
                  />
                  <PlayCircle
                    size={42}
                    className="absolute inset-0 m-auto text-cream/90 opacity-0 group-hover:opacity-100 transition"
                  />
                  <div className="absolute top-2 left-2 inline-flex items-center gap-1 rounded bg-ink/80 px-1.5 py-0.5 text-[10px] text-cream uppercase tracking-wider font-semibold">
                    Lecture
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="font-medium text-ink leading-snug line-clamp-2 group-hover:text-forest text-sm">
                    {c.title}
                  </div>
                  <div className="mt-1.5 text-[11px] text-ink-muted flex items-center justify-between">
                    <span className="truncate">{speakerName || "—"}</span>
                    <span className="text-ink-faint">{fmtDate(r.created_at)}</span>
                  </div>
                </div>
              </Link>
            );
          }
          if (r.series) {
            const s = r.series;
            const speakerName = speakers.get(s.speaker_id || "")?.name;
            return (
              <Link
                key={`s-${s.id}`}
                href={`/series/${s.slug}`}
                className="group rounded-xl border border-line bg-card overflow-hidden hover:shadow-md transition-all"
              >
                <div className="relative aspect-video bg-cream-2 overflow-hidden">
                  <Thumbnail
                    src={s.thumbnail_url}
                    alt={s.title}
                    seed={s.slug}
                    className="group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-2 left-2 inline-flex items-center gap-1 rounded bg-forest text-cream px-1.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold">
                    <Layers size={10} /> Series
                  </div>
                  <div className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-ink/80 px-1.5 py-0.5 text-[11px] text-cream font-medium">
                    {s.total_episodes} episodes
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="font-medium text-ink leading-snug line-clamp-2 group-hover:text-forest text-sm">
                    {s.title}
                  </div>
                  <div className="mt-1.5 text-[11px] text-ink-muted flex items-center justify-between">
                    <span className="truncate">{speakerName || "—"}</span>
                    <span className="text-ink-faint">{fmtDate(r.created_at)}</span>
                  </div>
                </div>
              </Link>
            );
          }
          return null;
        })}
      </div>
    </section>
  );
}
