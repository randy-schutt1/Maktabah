"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Info, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SeriesCard } from "@/components/site/SeriesCard";
import { Container } from "./Container";
import type { Series } from "@/lib/types";

type SeriesWithSpeaker = Series & { speaker_name?: string };

const LEVELS = ["All Levels", "Beginner", "Intermediate", "Advanced", "General"] as const;
const LANGUAGES = ["All Languages", "English", "Arabic", "Urdu"] as const;

export function SeriesDirectory({ series }: { series: SeriesWithSpeaker[] }) {
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("All Levels");
  const [language, setLanguage] = useState<(typeof LANGUAGES)[number]>("All Languages");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return series.filter((item) => {
      if (level !== "All Levels" && item.level !== level) return false;
      if (language !== "All Languages" && item.language !== language) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const titleMatch = item.title.toLowerCase().includes(q);
        const descMatch = (item.description || "").toLowerCase().includes(q);
        const speakerMatch = (item.speaker_name || "").toLowerCase().includes(q);
        if (!titleMatch && !descMatch && !speakerMatch) return false;
      }
      return true;
    });
  }, [language, level, searchQuery, series]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cream via-cream to-paper/30">
        <div className="mx-auto max-w-7xl px-6 py-14 relative z-10">
          {/* Right Arch Alcove decoration */}
          <div className="hidden lg:block absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 w-48 xl:w-56 h-[260px] xl:h-[300px] select-none pointer-events-none opacity-90 transition-all hover:opacity-100 duration-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero_arch_right.png"
              alt=""
              className="w-full h-full object-contain filter drop-shadow-md"
            />
          </div>

          <div className="max-w-2xl">
            <h1 className="serif text-4xl text-forest font-semibold mb-3">Series Directory</h1>
            <p className="text-ink-muted max-w-xl leading-relaxed">
              Discover structured collections of lectures and lessons from trusted speakers and sources.
            </p>
            
            <div className="mt-6 space-y-3 max-w-xl">
              <div className="relative shadow-sm">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search series by title, topic, or speaker..."
                  className="h-11 w-full rounded-lg border border-line-strong bg-card pl-10 pr-4 text-sm placeholder:text-ink-faint focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10"
                />
              </div>

              <div className="flex flex-wrap gap-2 items-center">
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as (typeof LEVELS)[number])}
                  className="h-9 rounded-lg border border-line bg-card px-3 text-xs font-semibold text-ink-muted focus:outline-none focus:border-forest"
                >
                  <option value="All Levels">All Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="General">General</option>
                </select>
                
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as (typeof LANGUAGES)[number])}
                  className="h-9 rounded-lg border border-line bg-card px-3 text-xs font-semibold text-ink-muted focus:outline-none focus:border-forest"
                >
                  <option value="All Languages">All Languages</option>
                  <option value="English">English</option>
                  <option value="Arabic">Arabic</option>
                  <option value="Urdu">Urdu</option>
                </select>

                <button
                  type="button"
                  className="h-9 px-4 rounded-lg bg-forest hover:bg-forest-deep text-cream text-xs font-semibold shadow-sm transition flex items-center gap-1.5 ml-auto sm:ml-0 cursor-pointer active:scale-95"
                >
                  <SlidersHorizontal size={12} />
                  <span>More Filters</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of Series */}
      <section className="mx-auto max-w-7xl px-6 my-10">
        <div className="text-xs uppercase tracking-wider text-ink-faint mb-4 font-semibold">
          {filtered.length} {filtered.length === 1 ? "series" : "series"} found
        </div>
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line-strong bg-paper py-16 text-center text-ink-muted">
            No series match these criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <SeriesCard key={item.id} series={item} speaker_name={item.speaker_name} />
            ))}
          </div>
        )}
      </section>

      {/* Info Banner at the bottom */}
      <Container className="mb-14">
        <div className="rounded-2xl border border-line bg-paper p-5 flex items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="h-10 w-10 rounded-full bg-forest-faint text-forest flex items-center justify-center shadow-sm shrink-0">
              <Info size={18} />
            </div>
            <div>
              <div className="font-semibold text-sm text-ink">About Series on Maktabah</div>
              <div className="text-xs text-ink-muted mt-0.5 leading-relaxed">
                Series are curated from trusted external sources. All content is owned by the respective platforms and speakers. We organize them to help you learn in a structured way.
              </div>
            </div>
          </div>
          <Link
            href="/about"
            className="text-xs font-semibold text-forest hover:text-forest-deep transition flex items-center gap-1 shrink-0"
          >
            <span>Learn more about our approach</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </Container>
    </>
  );
}
