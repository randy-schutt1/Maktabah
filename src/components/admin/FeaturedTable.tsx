"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import {
  Star,
  Search,
  ArrowUp,
  ArrowDown,
  GripVertical,
} from "lucide-react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Thumbnail } from "@/components/site/Thumbnail";

export type FeaturedRow = {
  id: string;
  title: string;
  slug: string;
  thumbnail_url: string | null;
  speaker_name: string | null;
  meta: string | null;
  is_featured: boolean;
  featured_order: number | null;
};

type Filter = "all" | "featured" | "unfeatured";

export function FeaturedTable({
  rows,
  kind,
  bulkAction,
  moveAction,
  reorderAction,
}: {
  rows: FeaturedRow[];
  kind: "videos" | "series";
  bulkAction: (formData: FormData) => Promise<void>;
  moveAction: (formData: FormData) => Promise<void>;
  reorderAction: (formData: FormData) => Promise<void>;
}) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  // Default to the Featured view — this page is primarily for curation,
  // and the reorder controls only make sense among featured rows.
  const [filter, setFilter] = useState<Filter>("featured");
  const [isPending, startTransition] = useTransition();

  // Local view of the featured order so the row reorders instantly on drop;
  // the server action then persists and revalidation refreshes `rows`.
  const initialFeaturedIds = useMemo(
    () =>
      rows
        .filter((r) => r.is_featured)
        .sort(
          (a, b) =>
            (a.featured_order ?? Number.MAX_SAFE_INTEGER) -
            (b.featured_order ?? Number.MAX_SAFE_INTEGER)
        )
        .map((r) => r.id),
    [rows]
  );
  const [featuredIds, setFeaturedIds] = useState<string[]>(initialFeaturedIds);

  // Keep the local order in sync when the server refreshes data.
  useEffect(() => {
    setFeaturedIds(initialFeaturedIds);
  }, [initialFeaturedIds]);

  const rowById = useMemo(() => {
    const m = new Map<string, FeaturedRow>();
    for (const r of rows) m.set(r.id, r);
    return m;
  }, [rows]);

  // What the table actually renders.
  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (r: FeaturedRow) => {
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        (r.speaker_name?.toLowerCase().includes(q) ?? false)
      );
    };

    if (filter === "featured") {
      // Drag order trumps the database order for instant feedback.
      const ordered = featuredIds
        .map((id) => rowById.get(id))
        .filter((r): r is FeaturedRow => !!r);
      return ordered.filter(match);
    }
    if (filter === "unfeatured") return rows.filter((r) => !r.is_featured && match(r));
    return rows.filter(match);
  }, [rows, rowById, featuredIds, query, filter]);

  function move(id: string, direction: "up" | "down") {
    const fd = new FormData();
    fd.set("id", id);
    fd.set("direction", direction);
    startTransition(async () => {
      await moveAction(fd);
    });
  }

  function commitReorder(newOrder: string[]) {
    setFeaturedIds(newOrder); // instant
    const fd = new FormData();
    fd.set("ids", newOrder.join(","));
    startTransition(async () => {
      await reorderAction(fd);
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = featuredIds.indexOf(active.id as string);
    const newIndex = featuredIds.indexOf(over.id as string);
    if (oldIndex < 0 || newIndex < 0) return;
    commitReorder(arrayMove(featuredIds, oldIndex, newIndex));
  }

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function neighborInfo(id: string) {
    // Arrows work for any featured row, regardless of which filter view
    // the curator happens to be on — the reorder semantics are unambiguous
    // because we always swap within the featured-only sequence.
    const idx = featuredIds.indexOf(id);
    return {
      isFirst: idx === 0,
      isLast: idx === featuredIds.length - 1,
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
  const dragEnabled = filter === "featured" && !query.trim();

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
          onChange={(e) => setFilter(e.target.value as Filter)}
          className="h-10 rounded-md border border-line-strong bg-card px-3 text-sm"
        >
          <option value="all">All ({rows.length})</option>
          <option value="featured">Featured ({featuredCount})</option>
          <option value="unfeatured">Not featured ({rows.length - featuredCount})</option>
        </select>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-ink-muted px-2">{totalSelected} selected</span>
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

      {filter === "featured" && (
        <p className="text-[11px] text-ink-muted px-1 mb-2">
          Drag the <GripVertical size={11} className="inline -mt-0.5" /> handle on
          the left to reorder, or use the ↑ / ↓ arrows. Order saves automatically.
        </p>
      )}

      <div className="rounded-xl border border-line bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cream-2 text-ink-muted text-xs uppercase tracking-wider">
              <th className="px-2 py-3 w-8" aria-label="Drag handle" />
              <th className="px-3 py-3 w-10">
                <input
                  type="checkbox"
                  aria-label="Select all visible"
                  checked={allVisibleSelected}
                  onChange={toggleAllVisible}
                  className="h-4 w-4 rounded border-line-strong text-forest focus:ring-forest"
                />
              </th>
              <th className="text-left px-3 py-3">
                {kind === "videos" ? "Video" : "Series"}
              </th>
              <th className="text-left px-3 py-3">Speaker</th>
              <th className="text-left px-3 py-3">Details</th>
              <th className="text-left px-3 py-3">Featured</th>
              <th className="text-right px-3 py-3 w-28">Order</th>
            </tr>
          </thead>

          {dragEnabled ? (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={featuredIds}
                strategy={verticalListSortingStrategy}
              >
                <tbody className="divide-y divide-line">
                  {filteredRows.length === 0 ? (
                    <EmptyRow />
                  ) : (
                    filteredRows.map((r) => (
                      <SortableRow
                        key={r.id}
                        row={r}
                        checked={selected.has(r.id)}
                        onToggle={() => toggleOne(r.id)}
                        neighbor={neighborInfo(r.id)}
                        onMove={move}
                        isPending={isPending}
                      />
                    ))
                  )}
                </tbody>
              </SortableContext>
            </DndContext>
          ) : (
            <tbody className="divide-y divide-line">
              {filteredRows.length === 0 ? (
                <EmptyRow />
              ) : (
                filteredRows.map((r) => (
                  <StaticRow
                    key={r.id}
                    row={r}
                    checked={selected.has(r.id)}
                    onToggle={() => toggleOne(r.id)}
                    neighbor={neighborInfo(r.id)}
                    onMove={move}
                    isPending={isPending}
                    showDragHint={filter === "featured"}
                  />
                ))
              )}
            </tbody>
          )}
        </table>
      </div>
    </div>
  );
}

// ── Row presentational pieces ──────────────────────────────────────────────

type RowCommonProps = {
  row: FeaturedRow;
  checked: boolean;
  onToggle: () => void;
  neighbor: { isFirst: boolean; isLast: boolean; visible: boolean };
  onMove: (id: string, direction: "up" | "down") => void;
  isPending: boolean;
};

function EmptyRow() {
  return (
    <tr>
      <td colSpan={7} className="px-4 py-12 text-center text-ink-muted">
        Nothing matches these filters.
      </td>
    </tr>
  );
}

function SortableRow(props: RowCommonProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: props.row.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    background: isDragging ? "#efe7d7" : undefined,
    opacity: isDragging ? 0.85 : undefined,
  };

  return (
    <RowMarkup
      {...props}
      trRef={setNodeRef}
      trStyle={style}
      dragHandle={
        <button
          type="button"
          aria-label="Drag to reorder"
          className="h-7 w-7 grid place-items-center rounded text-ink-faint hover:text-ink hover:bg-cream-2 cursor-grab active:cursor-grabbing touch-none"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={14} />
        </button>
      }
    />
  );
}

function StaticRow(
  props: RowCommonProps & { showDragHint: boolean }
) {
  const { showDragHint, ...rest } = props;
  return (
    <RowMarkup
      {...rest}
      dragHandle={
        showDragHint ? (
          <span className="h-7 w-7 grid place-items-center text-ink-faint/40">
            <GripVertical size={14} />
          </span>
        ) : (
          <span aria-hidden className="h-7 w-7 inline-block" />
        )
      }
    />
  );
}

function RowMarkup({
  row: r,
  checked,
  onToggle,
  neighbor,
  onMove,
  isPending,
  dragHandle,
  trRef,
  trStyle,
}: RowCommonProps & {
  dragHandle: React.ReactNode;
  trRef?: (node: HTMLTableRowElement | null) => void;
  trStyle?: React.CSSProperties;
}) {
  const { isFirst, isLast, visible } = neighbor;
  const showArrows = visible;

  return (
    <tr
      ref={trRef}
      style={trStyle}
      className={`hover:bg-cream-2/40 ${checked ? "bg-cream-2/60" : ""}`}
    >
      <td className="px-2 py-3 align-middle">{dragHandle}</td>
      <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          aria-label={`Select ${r.title}`}
          className="h-4 w-4 rounded border-line-strong text-forest focus:ring-forest"
        />
      </td>
      <td className="px-3 py-3 max-w-md cursor-pointer" onClick={onToggle}>
        <div className="flex items-center gap-3">
          <div className="h-10 w-16 rounded overflow-hidden bg-cream-2 shrink-0">
            <Thumbnail src={r.thumbnail_url} alt={r.title} seed={r.slug} />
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
        {r.is_featured ? (
          <div className="inline-flex items-center gap-1.5">
            <span className="text-[11px] tabular-nums text-ink-muted min-w-[20px] text-right">
              {r.featured_order ?? "—"}
            </span>
            <button
              type="button"
              aria-label="Move up"
              disabled={!showArrows || isFirst || isPending}
              onClick={() => onMove(r.id, "up")}
              className="h-7 w-7 grid place-items-center rounded border border-line-strong bg-card text-ink hover:bg-cream-2 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowUp size={13} />
            </button>
            <button
              type="button"
              aria-label="Move down"
              disabled={!showArrows || isLast || isPending}
              onClick={() => onMove(r.id, "down")}
              className="h-7 w-7 grid place-items-center rounded border border-line-strong bg-card text-ink hover:bg-cream-2 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowDown size={13} />
            </button>
          </div>
        ) : (
          <span className="text-ink-faint text-xs">—</span>
        )}
      </td>
    </tr>
  );
}
