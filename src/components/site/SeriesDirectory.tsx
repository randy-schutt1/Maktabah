"use client";

import { useMemo, useState } from "react";
import { SeriesCard } from "@/components/site/SeriesCard";
import type { Series } from "@/lib/types";

type SeriesWithSpeaker = Series & { speaker_name?: string };

const LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced", "General"] as const;
const LANGUAGES = ["All Languages", "English", "Arabic", "Urdu"] as const;

export function SeriesDirectory({ series }: { series: SeriesWithSpeaker[] }) {
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("All Levels");
  const [language, setLanguage] = useState<(typeof LANGUAGES)[number]>("All Languages");

  const filtered = useMemo(() => {
    return series.filter((item) => {
      if (level !== "All Levels" && item.level !== level) return false;
      if (language !== "All Languages" && item.language !== language) return false;
      return true;
    });
  }, [language, level, series]);

  return (
    <>
      <section className="relative">
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-cream via-cream to-paper" />
        <div className="mx-auto max-w-7xl px-6 py-12">
          <h1 className="serif text-4xl text-ink mb-3">Series Directory</h1>
          <p className="text-ink-muted max-w-2xl">
            Discover structured collections of lectures and lessons from trusted speakers and sources.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {LEVELS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLevel(option)}
                className={`px-3 py-1.5 rounded-full text-sm border transition ${
                  level === option
                    ? "bg-forest text-cream border-forest"
                    : "bg-card border-line hover:border-forest/30 hover:text-forest"
                }`}
              >
                {option}
              </button>
            ))}
            {LANGUAGES.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLanguage(option)}
                className={`px-3 py-1.5 rounded-full text-sm border transition ${
                  language === option
                    ? "bg-forest text-cream border-forest"
                    : "bg-card border-line hover:border-forest/30 hover:text-forest"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 mb-16">
        <div className="text-sm text-ink-muted mb-4">
          {filtered.length} of {series.length} series found
        </div>
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line-strong bg-paper px-6 py-12 text-center text-ink-muted">
            No series match these filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <SeriesCard key={item.id} series={item} speaker_name={item.speaker_name} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
