"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Filter } from "lucide-react";
import { CONTENT_TYPES, LANGUAGES, LEVELS, SOURCE_PLATFORMS } from "@/lib/types";

type Group = { label: string; param: string; options: readonly string[] };

const groups: Group[] = [
  { label: "Content Type", param: "type", options: CONTENT_TYPES },
  { label: "Level", param: "level", options: LEVELS },
  { label: "Language", param: "lang", options: LANGUAGES },
  { label: "Source Platform", param: "platform", options: SOURCE_PLATFORMS },
];

export function FilterSidebar() {
  const sp = useSearchParams();
  const router = useRouter();

  function set(param: string, value: string | null) {
    const params = new URLSearchParams(sp.toString());
    if (!value) params.delete(param);
    else params.set(param, value);
    router.push(`/search?${params.toString()}`);
  }

  function clear() {
    const q = sp.get("q");
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  return (
    <aside className="rounded-xl border border-line bg-card p-5 text-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="font-medium text-ink flex items-center gap-2">
          <Filter size={14} /> Filters
        </div>
        <button
          onClick={clear}
          className="text-xs text-forest hover:text-forest-deep"
        >
          Clear All
        </button>
      </div>
      <div className="space-y-5">
        {groups.map((g) => {
          const current = sp.get(g.param);
          return (
            <div key={g.param}>
              <div className="text-xs uppercase tracking-wider text-ink-faint mb-2">
                {g.label}
              </div>
              <div className="space-y-1.5">
                {g.options.map((opt) => (
                  <label
                    key={opt}
                    className="flex items-center gap-2 cursor-pointer hover:text-forest"
                  >
                    <input
                      type="radio"
                      name={g.param}
                      checked={current === opt}
                      onChange={() => set(g.param, opt)}
                      className="accent-forest"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
                {current && (
                  <button
                    onClick={() => set(g.param, null)}
                    className="text-[11px] text-ink-faint hover:text-forest"
                  >
                    Clear {g.label}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
