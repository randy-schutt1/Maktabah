"use client";

import { useState } from "react";
import { Maximize2, Minimize2, PlayCircle, Youtube } from "lucide-react";
import { TrackedYouTubeIframe } from "./TrackedYouTubeIframe";

type Props = {
  contentItemId?: string;
  embedUrl: string | null;
  sourceUrl: string;
  thumbnail: string | null;
  title: string;
  platform?: string | null;
  durationSeconds?: number | null;
};

/**
 * Responsive 16:9 video frame with theater-mode toggle.
 * Theater mode widens the frame to the viewport width without leaving the page.
 */
export function VideoFrame({
  contentItemId,
  embedUrl,
  sourceUrl,
  thumbnail,
  title,
  platform,
  durationSeconds,
}: Props) {
  const [theater, setTheater] = useState(false);
  const youtubeId = embedUrl?.match(/embed\/([^?&]+)/)?.[1];
  const embedSrc = embedUrl
    ? `${embedUrl}${embedUrl.includes("?") ? "&" : "?"}rel=0&modestbranding=1`
    : null;
  const canTrackProgress = Boolean(contentItemId && embedUrl && youtubeId);

  return (
    <>
      <div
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
          {embedUrl && canTrackProgress ? (
            <TrackedYouTubeIframe
              key={contentItemId}
              contentItemId={contentItemId!}
              embedUrl={embedUrl}
              title={title}
              durationSeconds={durationSeconds}
              className={`absolute inset-0 h-full w-full ${theater ? "rounded-xl" : ""}`}
            />
          ) : embedSrc ? (
            <iframe
              src={embedSrc}
              className={`absolute inset-0 h-full w-full ${theater ? "rounded-xl" : ""}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={title}
            />
          ) : (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute inset-0 grid place-items-center text-cream"
              style={
                thumbnail
                  ? {
                      backgroundImage: `linear-gradient(rgba(16,42,31,0.4), rgba(16,42,31,0.7)), url(${thumbnail})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }
                  : { background: "var(--color-ink)" }
              }
            >
              <div className="flex flex-col items-center gap-2">
                <PlayCircle size={64} />
                <span className="text-sm font-medium">
                  Watch on {platform || "source"}
                </span>
              </div>
            </a>
          )}
          {embedSrc && (
            <button
              onClick={() => setTheater(!theater)}
              className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-md bg-ink/70 backdrop-blur text-cream/90 hover:bg-ink hover:text-cream transition opacity-0 hover:opacity-100 focus:opacity-100 group-hover:opacity-100"
              aria-label={theater ? "Exit theater mode" : "Enter theater mode"}
              title={theater ? "Exit theater mode" : "Theater mode"}
            >
              {theater ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
          )}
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
      {!theater && embedSrc && (
        <div className="mt-3 flex items-center justify-between text-xs text-ink-faint">
          <button
            onClick={() => setTheater(true)}
            className="inline-flex items-center gap-1.5 hover:text-forest transition"
          >
            <Maximize2 size={12} /> Theater mode
          </button>
          {platform === "YouTube" && (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-rose hover:text-rose/80"
            >
              <Youtube size={12} /> Open in YouTube
            </a>
          )}
        </div>
      )}
    </>
  );
}
