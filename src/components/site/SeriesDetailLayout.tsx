"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Play,
  Bookmark,
  BookOpen,
  Globe,
  Layers,
  Clock,
  ExternalLink,
  ChevronRight,
  X,
  Maximize2,
  Minimize2,
  Youtube,
  User,
  BadgeCheck,
  ShieldCheck,
  Star,
  Info,
  Flag,
  PlayCircle,
  ArrowRight,
} from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Thumbnail } from "./Thumbnail";
import { fmtDuration, fmtDurationHuman } from "@/lib/utils";
import type { Series, Speaker } from "@/lib/types";
import { ReportIssueModal } from "./ReportIssueModal";

type Episode = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  embed_url: string | null;
  source_url: string;
  thumbnail_url: string | null;
  duration_seconds: number | null;
  episode_number: number | null;
  speaker_name?: string | null;
  content_type?: string | null;
};

type RecommendedSeries = {
  id: string;
  slug: string;
  title: string;
  thumbnail_url: string | null;
  speaker_name?: string | null;
};

export function SeriesDetailLayout({
  series,
  speaker,
  episodes,
  recommendations,
}: {
  series: Series;
  speaker: Speaker | null;
  episodes: Episode[];
  recommendations: RecommendedSeries[];
}) {
  const [activeTab, setActiveTab] = useState<"episodes" | "about" | "resources">("episodes");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeEpisode = useMemo(() => {
    return episodes.find((e) => e.id === playingId) || null;
  }, [playingId, episodes]);

  function playNext() {
    if (!activeEpisode) return;
    const idx = episodes.findIndex((e) => e.id === activeEpisode.id);
    const next = episodes[idx + 1];
    if (next) setPlayingId(next.id);
  }

  function playPrev() {
    if (!activeEpisode) return;
    const idx = episodes.findIndex((e) => e.id === activeEpisode.id);
    const prev = episodes[idx - 1];
    if (prev) setPlayingId(prev.id);
  }

  function getSpeakerCheckBadge(s: string | null) {
    const status = s || "pending_review";
    if (status === "official_channel") return <BadgeCheck size={14} className="text-green-600 inline shrink-0" />;
    if (status === "institution_verified") return <ShieldCheck size={14} className="text-blue-600 inline shrink-0" />;
    return null;
  }

  const totalDurationSeconds = useMemo(() => {
    return episodes.reduce((sum, e) => sum + (e.duration_seconds || 0), 0);
  }, [episodes]);

  return (
    <>
      {/* Hero Card */}
      <div className="relative overflow-hidden rounded-2xl border border-line bg-card shadow-sm mb-8 flex flex-col md:flex-row items-stretch">
        {/* Left Side Cover Image */}
        <div className="w-full md:w-[35%] aspect-video md:aspect-auto min-h-[220px] bg-cream-2 relative overflow-hidden shrink-0 border-b md:border-b-0 md:border-r border-line">
          <Thumbnail src={series.thumbnail_url} alt={series.title} seed={series.slug} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent" />
        </div>

        {/* Right Side Info */}
        <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-700 text-cream uppercase tracking-wider">
                FEATURED SERIES
              </span>
            </div>

            <h1 className="serif text-3xl lg:text-4xl text-forest font-bold mb-3 leading-tight">
              {series.title}
            </h1>

            {speaker && (
              <Link
                href={`/speakers/${speaker.slug}`}
                className="inline-flex items-center gap-2 text-ink-muted hover:text-forest transition mb-4 leading-none"
              >
                {speaker.avatar_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={speaker.avatar_url}
                    alt=""
                    className="h-6 w-6 rounded-full object-cover ring-2 ring-cream shadow-sm shrink-0"
                  />
                ) : (
                  <div className="h-6 w-6 rounded-full bg-forest text-cream flex items-center justify-center text-[10px] font-bold shrink-0">
                    {speaker.name.charAt(0)}
                  </div>
                )}
                <span className="font-semibold text-xs">{speaker.name}</span>
                {getSpeakerCheckBadge(speaker.status_label)}
              </Link>
            )}

            {series.description && (
              <p className="text-sm text-ink-muted leading-relaxed font-medium mb-5 max-w-2xl">
                {series.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2 items-center mb-6">
              <Badge tone="outline" className="text-[10px] py-0.5 px-2 font-medium">
                <BookOpen size={10} className="inline mr-1" /> Curated Series
              </Badge>
              {series.level && (
                <Badge tone="outline" className="text-[10px] py-0.5 px-2 font-medium">
                  {series.level}
                </Badge>
              )}
              {series.language && (
                <Badge tone="outline" className="text-[10px] py-0.5 px-2 font-medium">
                  <Globe size={10} className="inline mr-1" /> {series.language}
                </Badge>
              )}
              <Badge tone="green" className="bg-forest/10 border-forest/20 text-forest text-[10px] py-0.5 px-2 font-medium">
                <Layers size={10} className="inline mr-1" /> {episodes.length} episodes
              </Badge>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-4 border-t border-line/50 pt-4 w-full">
            <button
              onClick={() => episodes[0] && setPlayingId(episodes[0].id)}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-forest text-cream text-xs font-semibold hover:bg-forest-deep shadow-sm transition active:scale-95 cursor-pointer shrink-0"
            >
              <Play size={12} fill="currentColor" />
              <span>Start with Episode 1</span>
            </button>

            <button
              onClick={() => alert("Series added to your bookmarks!")}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-line-strong bg-card text-ink text-xs font-semibold hover:border-forest/30 hover:text-forest transition active:scale-95 cursor-pointer shrink-0"
            >
              <Bookmark size={12} />
              <span>Save Series</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-line mb-8 flex gap-6 text-sm font-semibold select-none">
        <button
          onClick={() => setActiveTab("episodes")}
          className={`py-3 relative transition ${
            activeTab === "episodes" ? "text-forest font-bold" : "text-ink-muted hover:text-ink"
          }`}
        >
          <span>Episodes</span>
          {activeTab === "episodes" && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest rounded-full" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("about")}
          className={`py-3 relative transition ${
            activeTab === "about" ? "text-forest font-bold" : "text-ink-muted hover:text-ink"
          }`}
        >
          <span>About the Series</span>
          {activeTab === "about" && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest rounded-full" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("resources")}
          className={`py-3 relative transition ${
            activeTab === "resources" ? "text-forest font-bold" : "text-ink-muted hover:text-ink"
          }`}
        >
          <span>Resources</span>
          {activeTab === "resources" && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest rounded-full" />
          )}
        </button>
      </div>

      {/* Tabs Content Columns */}
      {activeTab === "episodes" && (
        <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
          {/* Episodes List (Left Column) */}
          <div className="space-y-4">
            <h2 className="serif text-xl text-ink font-semibold mb-4">
              Episodes ({episodes.length})
            </h2>

            <div className="space-y-3">
              {episodes.map((e, idx) => (
                <div
                  key={e.id}
                  onClick={() => setPlayingId(e.id)}
                  className="group flex items-center gap-4 rounded-xl border border-line bg-card p-4 hover:shadow-md hover:border-forest/20 transition-all cursor-pointer select-none active:scale-[0.99]"
                >
                  {/* Square Index badge */}
                  <div className="h-10 w-10 rounded-lg bg-cream-2 border border-line flex items-center justify-center text-forest font-bold shrink-0 shadow-sm text-sm group-hover:bg-forest group-hover:text-cream transition duration-300">
                    {e.episode_number || idx + 1}
                  </div>

                  {/* Thumbnail */}
                  <div className="relative aspect-video w-32 rounded-lg bg-cream-2 overflow-hidden flex-shrink-0 border border-line shadow-sm">
                    <Thumbnail src={e.thumbnail_url} alt="" seed={e.id} />
                    <div className="absolute inset-0 bg-ink/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-cream">
                      <PlayCircle size={28} />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm text-ink group-hover:text-forest transition line-clamp-1 leading-snug">
                      {e.title}
                    </h3>
                    {e.description && (
                      <p className="text-xs text-ink-muted line-clamp-1 mt-1 leading-relaxed font-medium">
                        {e.description}
                      </p>
                    )}
                  </div>

                  {/* Duration on the right */}
                  {e.duration_seconds && (
                    <div className="flex items-center gap-1 text-xs text-ink-faint shrink-0 font-medium ml-2">
                      <Clock size={12} />
                      <span>{fmtDuration(e.duration_seconds)}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebars (Right Column) */}
          <aside className="space-y-6">
            {/* About the Speaker */}
            {speaker && (
              <div className="rounded-2xl border border-line bg-card p-5 shadow-sm">
                <div className="text-xs uppercase tracking-wider text-ink-faint font-semibold mb-3">
                  About the Speaker
                </div>
                <Link
                  href={`/speakers/${speaker.slug}`}
                  className="flex items-center gap-3.5 group mb-4"
                >
                  <div className="h-14 w-14 rounded-full overflow-hidden bg-cream-2 ring-4 ring-cream shadow-sm shrink-0">
                    {speaker.avatar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={speaker.avatar_url} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full bg-forest text-cream flex items-center justify-center text-lg font-serif font-bold">
                        {speaker.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-ink group-hover:text-forest flex items-center gap-1 transition leading-none mb-1">
                      {speaker.name}
                      {getSpeakerCheckBadge(speaker.status_label)}
                    </div>
                    <div className="text-xs text-ink-muted font-semibold truncate leading-none mt-0.5">
                      {speaker.short_role}
                    </div>
                  </div>
                </Link>
                {speaker.bio && (
                  <p className="text-xs text-ink-muted leading-relaxed line-clamp-4 font-medium">
                    {speaker.bio}
                  </p>
                )}
                <Link
                  href={`/speakers/${speaker.slug}`}
                  className="mt-4 pt-3 border-t border-line/60 text-xs font-semibold text-forest hover:text-forest-deep flex items-center gap-1 transition mt-auto"
                >
                  <span>View speaker profile</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            )}

            {/* About this Series */}
            <div className="rounded-2xl border border-line bg-card p-5 shadow-sm">
              <div className="text-xs uppercase tracking-wider text-ink-faint font-semibold mb-3">
                About this Series
              </div>
              <table className="w-full text-xs font-semibold text-ink-muted divide-y divide-line/60">
                <tbody>
                  <tr className="py-2.5 flex justify-between items-center">
                    <td className="text-ink-faint">Topic</td>
                    <td className="text-ink font-bold">Curated Series</td>
                  </tr>
                  <tr className="py-2.5 flex justify-between items-center">
                    <td className="text-ink-faint">Level</td>
                    <td className="text-ink font-bold">{series.level || "General"}</td>
                  </tr>
                  <tr className="py-2.5 flex justify-between items-center">
                    <td className="text-ink-faint">Language</td>
                    <td className="text-ink font-bold">{series.language || "English"}</td>
                  </tr>
                  <tr className="py-2.5 flex justify-between items-center">
                    <td className="text-ink-faint">Total Episodes</td>
                    <td className="text-ink font-bold">{episodes.length}</td>
                  </tr>
                  {totalDurationSeconds > 0 && (
                    <tr className="py-2.5 flex justify-between items-center">
                      <td className="text-ink-faint">Total Duration</td>
                      <td className="text-ink font-bold">
                        {fmtDurationHuman(totalDurationSeconds).replace("hours", "h").replace("mins", "m")}
                      </td>
                    </tr>
                  )}
                  <tr className="py-2.5 flex justify-between items-center">
                    <td className="text-ink-faint">Source</td>
                    <td className="text-ink font-bold flex items-center gap-0.5">
                      <span>YouTube</span>
                      <ExternalLink size={10} className="text-ink-faint" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* You might also like */}
            {recommendations.length > 0 && (
              <div className="rounded-2xl border border-line bg-card p-5 shadow-sm">
                <div className="text-xs uppercase tracking-wider text-ink-faint font-semibold mb-3">
                  You might also like
                </div>
                <div className="space-y-3">
                  {recommendations.map((item) => (
                    <Link
                      key={item.id}
                      href={`/series/${item.slug}`}
                      className="flex items-center gap-3 group select-none"
                    >
                      <div className="relative h-12 w-20 aspect-video rounded-lg overflow-hidden bg-cream-2 shrink-0 border border-line">
                        <Thumbnail src={item.thumbnail_url} alt="" seed={item.slug} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-semibold text-xs text-ink group-hover:text-forest line-clamp-1 leading-snug transition">
                          {item.title}
                        </h4>
                        <p className="text-[10px] text-ink-faint leading-none mt-1">
                          {item.speaker_name || "Multiple Speakers"}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/series"
                  className="mt-4 pt-3 border-t border-line/60 text-xs font-semibold text-forest hover:text-forest-deep flex items-center gap-1 transition mt-auto"
                >
                  <span>View all series</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            )}
          </aside>
        </div>
      )}

      {activeTab === "about" && (
        <div className="max-w-3xl rounded-2xl border border-line bg-card p-6 shadow-sm">
          <h2 className="serif text-xl text-forest font-semibold mb-3">About this series</h2>
          <p className="serif text-lg leading-relaxed text-ink-muted">
            {series.description || "No detailed description is available for this series."}
          </p>
        </div>
      )}

      {activeTab === "resources" && (
        <div className="max-w-3xl rounded-2xl border border-line bg-card p-6 shadow-sm text-center py-12">
          <div className="h-12 w-12 rounded-full bg-forest-faint text-forest flex items-center justify-center mx-auto mb-4">
            <Info size={22} />
          </div>
          <h3 className="serif text-xl font-semibold text-ink mb-2">No additional resources</h3>
          <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
            All primary lectures and media are indexed directly within the episodes tab. Check back later for curated PDF readings, transcripts, or notes.
          </p>
        </div>
      )}

      {/* Source Attribution footer banner */}
      <div className="rounded-2xl border border-line bg-paper p-5 flex items-center justify-between gap-6 shadow-sm mt-12">
        <div className="flex items-center gap-3.5">
          <div className="h-10 w-10 rounded-full bg-forest-faint text-forest flex items-center justify-center shadow-sm shrink-0">
            <Info size={18} />
          </div>
          <div>
            <div className="font-semibold text-sm text-ink">Source attribution</div>
            <div className="text-xs text-ink-muted mt-0.5 leading-relaxed">
              All content in this series is hosted on external platforms and is the property of the original creators. Maktabah links to and summarizes publicly available resources for educational purposes.
            </div>
          </div>
        </div>
        <button
          onClick={() => setReportOpen(true)}
          className="text-xs font-semibold text-ink-muted hover:text-rose transition flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <Flag size={13} />
          <span>Report an issue</span>
        </button>
      </div>

      {/* Floating Theater Mode Player Overlay */}
      {activeEpisode && (
        <div className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-md flex flex-col justify-between p-6">
          {/* Top header bar */}
          <div className="flex items-center justify-between gap-4 text-cream/90 max-w-7xl mx-auto w-full border-b border-cream/10 pb-4">
            <div className="min-w-0">
              <span className="text-[10px] uppercase tracking-[0.18em] text-gold-soft font-bold">
                Now Watching · Episode {activeEpisode.episode_number || 1} of {episodes.length}
              </span>
              <h2 className="serif text-lg md:text-xl font-bold text-cream truncate mt-0.5 max-w-2xl leading-tight">
                {activeEpisode.title}
              </h2>
            </div>
            <button
              onClick={() => setPlayingId(null)}
              className="h-10 w-10 grid place-items-center rounded-full bg-cream/10 text-cream/80 hover:bg-cream/20 hover:text-cream transition shadow-md active:scale-90 cursor-pointer"
              aria-label="Close player"
            >
              <X size={20} />
            </button>
          </div>

          {/* Center Main Player */}
          <div className="flex-1 w-full max-w-5xl mx-auto aspect-video grid place-items-center relative my-4">
            <div className="w-full h-full relative aspect-video rounded-2xl overflow-hidden bg-ink shadow-2xl border border-cream/10">
              {activeEpisode.embed_url ? (
                <iframe
                  src={`${activeEpisode.embed_url}?rel=0&modestbranding=1&autoplay=1`}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={activeEpisode.title}
                />
              ) : (
                <a
                  href={activeEpisode.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute inset-0 grid place-items-center text-cream"
                  style={
                    activeEpisode.thumbnail_url
                      ? {
                          backgroundImage: `linear-gradient(rgba(16,42,31,0.4), rgba(16,42,31,0.7)), url(${activeEpisode.thumbnail_url})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }
                      : undefined
                  }
                >
                  <div className="flex flex-col items-center gap-2 select-none">
                    <PlayCircle size={64} className="text-gold-soft" />
                    <span className="text-sm font-semibold tracking-wider">Watch on YouTube</span>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Bottom control bar */}
          <div className="max-w-7xl mx-auto w-full flex flex-wrap gap-4 items-center justify-between border-t border-cream/10 pt-4 select-none">
            <div className="flex gap-2">
              <button
                onClick={playPrev}
                disabled={episodes.findIndex((e) => e.id === activeEpisode.id) === 0}
                className="h-10 px-4 rounded-lg bg-cream/10 text-cream/90 hover:bg-cream/20 text-xs font-semibold transition active:scale-95 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                ← Previous
              </button>
              <button
                onClick={playNext}
                disabled={episodes.findIndex((e) => e.id === activeEpisode.id) === episodes.length - 1}
                className="h-10 px-4 rounded-lg bg-cream/10 text-cream/90 hover:bg-cream/20 text-xs font-semibold transition active:scale-95 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                Next →
              </button>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setPlayingId(null)}
                className="h-10 px-5 rounded-lg bg-gold-soft hover:bg-gold text-forest-deep text-xs font-semibold shadow-sm transition active:scale-95 cursor-pointer"
              >
                Exit Theater Mode
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {reportOpen && (
        <ReportIssueModal
          contentItemId={series.id}
          onClose={() => setReportOpen(false)}
        />
      )}
    </>
  );
}
