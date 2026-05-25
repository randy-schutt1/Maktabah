"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import {
  PlayCircle,
  Search,
  ExternalLink,
  Maximize2,
  Minimize2,
  ListVideo,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Thumbnail } from "./Thumbnail";
import { fmtDuration, fmtDurationHuman } from "@/lib/utils";
import { getSupabase } from "@/lib/supabase";

function getStoredVote(contentItemId: string): "like" | "dislike" | null {
  if (typeof window === "undefined") return null;
  const savedVote = localStorage.getItem(`maktabah_vote_${contentItemId}`);
  return savedVote === "like" || savedVote === "dislike" ? savedVote : null;
}

export type PlaylistEpisode = {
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

type Props = {
  seriesTitle: string;
  episodes: PlaylistEpisode[];
};

export function SeriesPlaylist({
  seriesTitle,
  episodes,
}: Props) {
  const [activeId, setActiveId] = useState<string>(episodes[0]?.id || "");
  const [filter, setFilter] = useState("");
  const [theater, setTheater] = useState(false);

  // Like/Dislike rating state for currently selected video
  const [userVote, setUserVote] = useState<"like" | "dislike" | null>(() =>
    getStoredVote(episodes[0]?.id || "")
  );
  const [isVoting, setIsVoting] = useState(false);

  // Load vote status and register views on client mount or video switch
  useEffect(() => {
    if (!activeId) return;

    // Register view once per session per content item
    const alreadyViewed = sessionStorage.getItem(`maktabah_view_${activeId}`);
    if (!alreadyViewed) {
      const sb = getSupabase();
      sb.from("content_view_events")
        .insert({
          content_item_id: activeId,
          event_type: "view",
        })
        .then(({ error }) => {
          if (!error) {
            sessionStorage.setItem(`maktabah_view_${activeId}`, "true");
          }
        });
    }
  }, [activeId]);

  async function handleVote(type: "like" | "dislike") {
    if (userVote || isVoting || !activeId) return;
    setIsVoting(true);
    try {
      const sb = getSupabase();
      const { error } = await sb.from("content_view_events").insert({
        content_item_id: activeId,
        event_type: type,
      });
      if (!error) {
        localStorage.setItem(`maktabah_vote_${activeId}`, type);
        setUserVote(type);
      } else {
        console.error("Error logging vote:", error.message);
      }
    } catch (err) {
      console.error("Voting system error:", err);
    } finally {
      setIsVoting(false);
    }
  }

  const active = useMemo(
    () => episodes.find((e) => e.id === activeId) || episodes[0],
    [activeId, episodes]
  );

  const filtered = useMemo(() => {
    if (!filter.trim()) return episodes;
    const q = filter.toLowerCase();
    return episodes.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        (e.description || "").toLowerCase().includes(q)
    );
  }, [episodes, filter]);

  function selectEpisode(id: string) {
    setUserVote(getStoredVote(id));
    setActiveId(id);
    // Scroll the main player into view smoothly
    if (typeof window !== "undefined") {
      const el = document.getElementById("series-player");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function playNext() {
    if (!active) return;
    const idx = episodes.findIndex((e) => e.id === active.id);
    const next = episodes[idx + 1];
    if (next) selectEpisode(next.id);
  }

  if (!active) {
    return (
      <div className="rounded-xl border border-dashed border-line-strong bg-paper p-10 text-center text-ink-muted">
        No episodes yet in this series.
      </div>
    );
  }

  const embedSrc = active.embed_url
    ? `${active.embed_url}${active.embed_url.includes("?") ? "&" : "?"}rel=0&modestbranding=1&autoplay=0`
    : null;

  return (
    <div
      className={`grid gap-6 ${
        theater ? "" : "lg:grid-cols-[1fr_380px]"
      }`}
    >
      <div>
        {/* Main player */}
        <div
          id="series-player"
          className={
            theater
              ? "fixed inset-0 z-50 bg-ink/95 backdrop-blur-sm grid place-items-center p-6"
              : "relative"
          }
          onClick={(e) => {
            if (theater && e.target === e.currentTarget) setTheater(false);
          }}
        >
          <div
            className={
              theater
                ? "relative w-full max-w-[min(1400px,95vw)] aspect-video"
                : "relative aspect-video rounded-2xl overflow-hidden bg-ink shadow-[0_20px_50px_-20px_rgba(16,42,31,0.45)] ring-1 ring-line"
            }
          >
            {embedSrc ? (
              <iframe
                key={active.id}
                src={embedSrc}
                className={`absolute inset-0 h-full w-full ${
                  theater ? "rounded-xl" : ""
                }`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={active.title}
              />
            ) : (
              <a
                href={active.source_url}
                target="_blank"
                rel="noreferrer"
                className="absolute inset-0 grid place-items-center text-cream"
                style={
                  active.thumbnail_url
                    ? {
                        backgroundImage: `linear-gradient(rgba(16,42,31,0.4), rgba(16,42,31,0.7)), url(${active.thumbnail_url})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : undefined
                }
              >
                <div className="flex flex-col items-center gap-2">
                  <PlayCircle size={64} />
                  <span className="text-sm font-medium">Watch on YouTube</span>
                </div>
              </a>
            )}
            <button
              onClick={() => setTheater(!theater)}
              className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-md bg-ink/70 backdrop-blur text-cream/90 hover:bg-ink hover:text-cream transition"
              aria-label={theater ? "Exit theater mode" : "Enter theater mode"}
              title={theater ? "Exit theater mode" : "Theater mode"}
            >
              {theater ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          </div>
          {theater && (
            <button
              onClick={() => setTheater(false)}
              className="mt-4 inline-flex items-center gap-2 text-cream/80 hover:text-cream text-sm"
            >
              <Minimize2 size={14} /> Exit theater mode
            </button>
          )}
        </div>

        {/* Now playing meta */}
        <div className="mt-5">
          <div className="text-xs text-ink-faint uppercase tracking-wider mb-1">
            Now playing
            {active.episode_number ? ` · Episode ${active.episode_number}` : ""}
          </div>
          <h2 className="serif text-2xl md:text-3xl text-ink leading-tight mb-2">
            {active.title}
          </h2>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {active.speaker_name && (
              <span className="text-sm text-ink-muted">
                {active.speaker_name}
              </span>
            )}
            {active.content_type && (
              <Badge tone="green">{active.content_type}</Badge>
            )}
            {active.duration_seconds && (
              <Badge tone="gray">
                {fmtDurationHuman(active.duration_seconds)}
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <Link
              href={`/content/${active.slug}`}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-line-strong bg-card text-ink text-sm font-medium hover:border-forest/30 hover:text-forest transition cursor-pointer active:scale-95"
            >
              <ExternalLink size={14} /> Open lecture page
            </Link>

            {/* Like/Dislike ratings panel */}
            <div className="flex items-center gap-1 border border-line-strong bg-card rounded-md p-1 h-10">
              <button
                onClick={() => handleVote("like")}
                disabled={userVote !== null || isVoting}
                className={`flex items-center justify-center gap-2 px-3.5 h-full rounded text-xs font-semibold transition cursor-pointer ${
                  userVote === "like"
                    ? "bg-forest-faint text-forest border border-forest/15"
                    : userVote === "dislike"
                    ? "text-ink-muted/40 cursor-not-allowed"
                    : "text-ink hover:text-forest hover:bg-forest-faint/30 active:scale-95"
                }`}
                title={userVote ? "You already voted" : "Helpful / Beneficial"}
              >
                <ThumbsUp size={13} className={userVote === "like" ? "fill-forest" : ""} />
                <span>Beneficial</span>
              </button>
              <div className="w-[1px] h-4 bg-line-strong" />
              <button
                onClick={() => handleVote("dislike")}
                disabled={userVote !== null || isVoting}
                className={`flex items-center justify-center gap-2 px-2.5 h-full rounded text-xs font-semibold transition cursor-pointer ${
                  userVote === "dislike"
                    ? "bg-rose-50 text-rose border border-rose/20"
                    : userVote === "like"
                    ? "text-ink-muted/40 cursor-not-allowed"
                    : "text-ink-muted hover:text-rose hover:bg-rose-50/50 active:scale-95"
                }`}
                title={userVote ? "You already voted" : "Not helpful / Unclear"}
              >
                <ThumbsDown size={13} className={userVote === "dislike" ? "fill-rose" : ""} />
              </button>
            </div>

            <button
              onClick={playNext}
              disabled={
                !active ||
                episodes.findIndex((e) => e.id === active.id) ===
                  episodes.length - 1
              }
              className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-line-strong bg-card text-ink text-sm font-medium hover:border-forest/30 hover:text-forest disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer active:scale-95"
            >
              Up next →
            </button>
          </div>

          {active.description && (
            <section className="mt-7">
              <div className="text-xs uppercase tracking-[0.18em] text-ink-faint mb-3">
                About this episode
              </div>
              <p className="serif text-lg md:text-xl text-ink leading-[1.65]">
                {active.description}
              </p>
            </section>
          )}
        </div>
      </div>

      {/* Playlist */}
      {!theater && (
        <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] flex flex-col rounded-2xl border border-line bg-card overflow-hidden">
          <header className="px-4 py-3 border-b border-line bg-cream-2/40">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="text-sm font-medium text-ink flex items-center gap-2">
                <ListVideo size={15} /> Episodes
              </div>
              <span className="text-xs text-ink-faint">
                {episodes.length} total
              </span>
            </div>
            <div className="relative mb-2">
              <Search
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-faint"
              />
              <input
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Filter episodes..."
                className="w-full h-8 pl-7 pr-3 rounded-md border border-line text-xs bg-card focus:border-forest focus:outline-none"
              />
            </div>
            <div className="text-[11px] text-ink-faint">
              Choose an episode from {seriesTitle}.
            </div>
          </header>
          <ol className="overflow-y-auto flex-1 py-1">
            {filtered.map((e, i) => {
              const isActive = e.id === active.id;
              return (
                <li key={e.id}>
                  <button
                    onClick={() => selectEpisode(e.id)}
                    className={`w-full flex items-start gap-3 px-3 py-2.5 text-left transition border-l-2 ${
                      isActive
                        ? "bg-forest-faint border-forest"
                        : "border-transparent hover:bg-cream-2/50"
                    }`}
                  >
                    <div className="relative w-20 aspect-video rounded bg-cream-2 overflow-hidden flex-shrink-0">
                      <Thumbnail src={e.thumbnail_url} alt={e.title} seed={e.id} />
                      {isActive ? (
                        <div className="absolute inset-0 grid place-items-center bg-forest/70 text-cream">
                          <PlayCircle size={20} fill="currentColor" />
                        </div>
                      ) : null}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-medium ${
                            isActive ? "text-forest" : "text-ink-faint"
                          }`}
                        >
                          EP {e.episode_number ?? i + 1}
                        </span>
                        {e.duration_seconds && (
                          <span className="text-[10px] text-ink-faint">
                            · {fmtDuration(e.duration_seconds)}
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-sm leading-snug line-clamp-2 mt-0.5 ${
                          isActive
                            ? "text-forest font-medium"
                            : "text-ink group-hover:text-forest"
                        }`}
                      >
                        {e.title}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
            {filtered.length === 0 && (
              <li className="px-4 py-8 text-center text-xs text-ink-muted">
                No episodes match &ldquo;{filter}&rdquo;.
              </li>
            )}
          </ol>
        </aside>
      )}
    </div>
  );
}
