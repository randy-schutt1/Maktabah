"use client";

import { useMemo, useState, useTransition } from "react";
import { Star, Search, ArrowUp, ArrowDown } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Thumbnail } from "@/components/site/Thumbnail";

export type FeaturedRow = {
  id: string;
  title: string;
  slug: string;
  thumbnail_url: string | null;
  speaker_name: string | null;
  meta: string | null; // e.g. "37 episodes" or "Lecture · 32m"
  is_featured: boolean;
  featured_order: number | null;
};

export function FeaturedTable({
  rows,
  kind,
  bulkAction,
  moveAction,
}: {
  rows: FeaturedRow[];
  kind: "videos" | "series";
  bulkAction: (formData: FormData) => Promise<void>;
  moveAction: (formData: FormData) => Promise<void>;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "featured" | "unfeatured">("all");
  const [isPending, startTransition] = useTransition();

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = rows.filter((r) => {
      if (filter === "featured" && !r.is_featured) return false;
      if (filter === "unfeatured" && r.is_featured) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        (r.speaker_name?.toLowerCase().includes(q) ?? false)
      );
    });
    // When the "featured" filter is on, sort by curator order so the
    // reorder arrows operate on a stable, visible sequence.
    if (filter === "featured") {
      return [...matched].sort(
        (a, b) =>
          (a.featured_order ?? Number.MAX_SAFE_INTEGER) -
          (b.featured_order ?? Number.MAX_SAFE_INTEGER)
      );
    }
    return matched;
  }, [rows, query, filter]);

  function move(id: string, direction: "up" | "down") {
    const fd = new FormData();
    fd.set("id", id);
    fd.set("direction", direction);
    startTransition(async () => {
      await moveAction(fd);
    });
  }

  const featuredVisible =
    filter === "featured"
      ? filteredRows
      : filteredRows.filter((r) => r.is_featured);
  function neighborInfo(id: string) {
    const idx = featuredVisible.findIndex((r) => r.id === id);
    return {
      isFirst: idx === 0,
      isLast: idx === featuredVisible.length - 1,
      visible: idx >= 0,
    };
  }

  const allVisibleSelected =
    filteredRows.length > 0 &&
    filteredRows.every((r) => selected.has(r.id));

  function toggleOne(id: string) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  }

  function toggleAllVisible() {
    const next = new Set(selected);
    if (allVisibleSelected) {
      for (const r of filteredRows) next.delete(r.id);
    } else {
      for (const r of filteredRows) next.add(r.id);
    }
    setSelected(next);
  }

  function submit(action: "feature" | "unfeature") {
    if (!selected.size) return;
    const fd = new FormData();
    fd.set("ids", Array.from(selected).join(","));
    fd.set("action", action);
    startTransition(async () => {
      await bulkAction(fd);
      setSelected(new Set());
    });
  }

  const featuredCount = rows.filter((r) => r.is_featured).length;
  const totalSelected = selected.size;

  return (
    <div>
      <div className="rounded-xl border border-line bg-card p-3 mb-3 flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[240px]">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${kind === "videos" ? "videos" : "series"}…`}
            className="pl-8"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as typeof filter)}
          className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"
        >
          <option value="all">All ({rows.length})</option>
          <option value="featured">Featured ({featuredCount})</option>
          <option value="unfeatured">Not featured ({rows.length - featuredCount})</option>
        </select>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-ink-muted px-2">
            {totalSelected} selected
          </span>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={!totalSelected || isPending}
            onClick={() => submit("unfeature")}
          >
            Remove from featured
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={!totalSelected || isPending}
            onClick={() => submit("feature")}
          >
            <Star size={14} fill="currentColor" /> Mark featured
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
              <th className="px-3 py-3 w-10">
                <input
                  type="checkbox"
                  aria-label="Select all visible"
                  checked={allVisibleSelected}
                  onChange={toggleAllVisible}
                  className="h-4 w-4 rounded border-line-strong text-forest focus:ring-forest"
                />
              </th>
              <th className="text-left px-3 py-3">{kind === "videos" ? "Video" : "Series"}</th>
              <th className="text-left px-3 py-3">Speaker</th>
              <th className="text-left px-3 py-3">Details</th>
              <th className="text-left px-3 py-3">Featured</th>
              <th className="text-right px-3 py-3 w-28">Order</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filteredRows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-ink-muted">
                  Nothing matches these filters.
                </td>
              </tr>
            ) : (
              filteredRows.map((r) => {
                const checked = selected.has(r.id);
                return (
                  <tr
                    key={r.id}
                    className={`hover:bg-cream-2/40 cursor-pointer ${checked ? "bg-cream-2/60" : ""}`}
                    onClick={() => toggleOne(r.id)}
                  >
                    <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleOne(r.id)}
                        aria-label={`Select ${r.title}`}
                        className="h-4 w-4 rounded border-line-strong text-forest focus:ring-forest"
                      />
                    </td>
                    <td className="px-3 py-3 max-w-md">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-16 rounded overflow-hidden bg-cream-2 shrink-0">
                          <Thumbnail
                            src={r.thumbnail_url}
                            alt={r.title}
                            seed={r.slug}
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-ink line-clamp-1">{r.title}</div>
                          <div className="text-[11px] text-ink-faint">{r.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-ink-muted text-xs">
                      {r.speaker_name || "—"}
                    </td>
                    <td className="px-3 py-3 text-ink-muted text-xs">{r.meta || "—"}</td>
                    <td className="px-3 py-3">
                      {r.is_featured ? (
                        <span className="inline-flex items-center gap-1 text-gold text-xs font-medium">
                          <Star size={12} fill="currentColor" /> Featured
                        </span>
                      ) : (
                        <span className="text-ink-faint text-xs">—</span>
                      )}
                    </td>
                    <td
                      className="px-3 py-3 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {(() => {
                        if (!r.is_featured) {
                          return <span className="text-ink-faint text-xs">—</span>;
                        }
                        const { isFirst, isLast, visible } = neighborInfo(r.id);
                        const showArrows = visible && filter === "featured";
                        return (
                          <div className="inline-flex items-center gap-1.5">
                            <span className="text-[11px] tabular-nums text-ink-muted min-w-[20px] text-right">
                              {r.featured_order ?? "—"}
                            </span>
                            <button
                              type="button"
                              aria-label="Move up"
                              disabled={!showArrows || isFirst || isPending}
                              onClick={() => move(r.id, "up")}
                              className="h-7 w-7 grid place-items-center rounded border border-line-strong bg-card text-ink hover:bg-cream-2 disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                              <ArrowUp size={13} />
                            </button>
                            <button
                              type="button"
                              aria-label="Move down"
                              disabled={!showArrows || isLast || isPending}
                              onClick={() => move(r.id, "down")}
                              className="h-7 w-7 grid place-items-center rounded border border-line-strong bg-card text-ink hover:bg-cream-2 disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                              <ArrowDown size={13} />
                            </button>
                          </div>
                        );
                      })()}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
