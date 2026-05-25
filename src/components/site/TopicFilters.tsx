"use client";

import { useMemo, useState } from "react";
import { Filter, X } from "lucide-react";
import { ContentCard, type ContentCardData } from "./ContentCard";

export type FilteredContent = ContentCardData & {
  id: string;
  level?: string | null;
  content_type?: string | null;
  speaker_id?: string | null;
};

type SpeakerOpt = { id: string; name: string };

export function TopicFilters({
  items,
  speakers,
  totalEpisodes,
}: {
  items: FilteredContent[];
  speakers: SpeakerOpt[];
  totalEpisodes: number;
}) {
  const [activeLevels, setLevels] = useState<Set<string>>(new Set());
  const [activeTypes, setTypes] = useState<Set<string>>(new Set());
  const [activeSpeakerIds, setSpeakers] = useState<Set<string>>(new Set());
  const [beginnerOnly, setBeginnerOnly] = useState(false);
  const [showAllSpeakers, setShowAllSpeakers] = useState(false);

  const allTypes = useMemo(
    () =>
      Array.from(
        new Set(items.map((i) => i.content_type).filter(Boolean) as string[])
      ).sort(),
    [items]
  );
  const allLevels = useMemo(
    () =>
      Array.from(
        new Set(items.map((i) => i.level).filter(Boolean) as string[])
      ).sort(),
    [items]
  );

  const filtered = useMemo(() => {
    return items.filter((i) => {
      if (beginnerOnly && i.level !== "Beginner" && i.level !== "Children")
        return false;
      if (activeLevels.size && (!i.level || !activeLevels.has(i.level)))
        return false;
      if (
        activeTypes.size &&
        (!i.content_type || !activeTypes.has(i.content_type))
      )
        return false;
      if (
        activeSpeakerIds.size &&
        (!i.speaker_id || !activeSpeakerIds.has(i.speaker_id))
      )
        return false;
      return true;
    });
  }, [items, activeLevels, activeTypes, activeSpeakerIds, beginnerOnly]);

  const activeCount =
    activeLevels.size +
    activeTypes.size +
    activeSpeakerIds.size +
    (beginnerOnly ? 1 : 0);

  function toggle(set: Set<string>, value: string, setter: (s: Set<string>) => void) {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    setter(next);
  }

  function clearAll() {
    setLevels(new Set());
    setTypes(new Set());
    setSpeakers(new Set());
    setBeginnerOnly(false);
  }

  return (
    <div>
      <div className="rounded-xl border border-line bg-card p-4 mb-5">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-medium text-ink flex items-center gap-2">
            <Filter size={14} /> Filter content
          </div>
          <div className="flex items-center gap-3 text-xs text-ink-muted">
            <span>
              {filtered.length} of {totalEpisodes}
            </span>
            {activeCount > 0 && (
              <button
                onClick={clearAll}
                className="inline-flex items-center gap-1 text-forest hover:text-forest-deep"
              >
                <X size={12} /> Clear all
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          <FilterChip
            active={beginnerOnly}
            onClick={() => setBeginnerOnly(!beginnerOnly)}
            label="Beginner Friendly"
            count={items.filter((i) => i.level === "Beginner" || i.level === "Children").length}
          />
          {allLevels.map((lvl) => (
            <FilterChip
              key={lvl}
              active={activeLevels.has(lvl)}
              onClick={() => toggle(activeLevels, lvl, setLevels)}
              label={lvl}
              count={items.filter((i) => i.level === lvl).length}
            />
          ))}
        </div>

        {allTypes.length > 0 && (
          <div>
            <div className="text-[10px] uppercase tracking-wider text-ink-faint mb-1.5">
              Content Type
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {allTypes.map((t) => (
                <FilterChip
                  key={t}
                  active={activeTypes.has(t)}
                  onClick={() => toggle(activeTypes, t, setTypes)}
                  label={t}
                  count={items.filter((i) => i.content_type === t).length}
                />
              ))}
            </div>
          </div>
        )}

        {speakers.length > 0 && (
          <div>
            <div className="text-[10px] uppercase tracking-wider text-ink-faint mb-1.5">
              Speaker
            </div>
            <div className="flex flex-wrap gap-2">
              {(showAllSpeakers ? speakers : speakers.slice(0, 8)).map((sp) => (
                <FilterChip
                  key={sp.id}
                  active={activeSpeakerIds.has(sp.id)}
                  onClick={() => toggle(activeSpeakerIds, sp.id, setSpeakers)}
                  label={sp.name}
                  count={items.filter((i) => i.speaker_id === sp.id).length}
                />
              ))}
              {speakers.length > 8 && (
                <button
                  onClick={() => setShowAllSpeakers(!showAllSpeakers)}
                  className="text-xs text-forest hover:text-forest-deep px-2 py-1.5"
                >
                  {showAllSpeakers
                    ? "Show fewer"
                    : `+${speakers.length - 8} more`}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong bg-paper px-6 py-12 text-center text-ink-muted">
          No lectures match these filters.{" "}
          <button
            onClick={clearAll}
            className="text-forest hover:text-forest-deep ml-1"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((c) => (
            <ContentCard key={c.id} item={c} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      disabled={count === 0}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium border transition ${
        active
          ? "bg-forest text-cream border-forest shadow-sm"
          : "bg-card text-ink border-line hover:border-forest/40 hover:text-forest"
      } ${count === 0 ? "opacity-40 pointer-events-none" : ""}`}
    >
      {label}
      <span
        className={`text-[10px] font-normal ${
          active ? "text-cream/80" : "text-ink-faint"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
