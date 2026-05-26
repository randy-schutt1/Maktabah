"use client";

import { useMemo, useState, useTransition } from "react";
import { Star, Search } from "lucide-react";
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
};

export function FeaturedTable({
  rows,
  kind,
  bulkAction,
}: {
  rows: FeaturedRow[];
  kind: "videos" | "series";
  bulkAction: (formData: FormData) => Promise<void>;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "featured" | "unfeatured">("all");
  const [isPending, startTransition] = useTransition();

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter === "featured" && !r.is_featured) return false;
      if (filter === "unfeatured" && r.is_featured) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        (r.speaker_name?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [rows, query, filter]);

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
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {filteredRows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-ink-muted">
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
