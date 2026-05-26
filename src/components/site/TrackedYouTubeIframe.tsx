"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabase-browser";

type Props = {
  contentItemId: string;
  embedUrl: string;
  title: string;
  className?: string;
  durationSeconds?: number | null;
};

type YoutubePlayerState = {
  PLAYING: number;
  PAUSED: number;
  ENDED: number;
};

type YoutubePlayer = {
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
};

type YoutubeApi = {
  Player: new (
    elementId: string,
    options: {
      events: {
        onReady?: () => void;
        onStateChange?: (event: { data: number; target: YoutubePlayer }) => void;
      };
    }
  ) => YoutubePlayer;
  PlayerState: YoutubePlayerState;
};

declare global {
  interface Window {
    YT?: YoutubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeApiPromise: Promise<YoutubeApi> | null = null;

function loadYouTubeApi() {
  if (typeof window === "undefined") return Promise.reject(new Error("No window"));
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise((resolve) => {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.();
        resolve(window.YT!);
      };
      if (!document.querySelector("script[src='https://www.youtube.com/iframe_api']")) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(script);
      }
    });
  }
  return youtubeApiPromise;
}

function secondsOrNull(value: unknown) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : null;
}

export function TrackedYouTubeIframe({
  contentItemId,
  embedUrl,
  title,
  className,
  durationSeconds,
}: Props) {
  const rawId = useId();
  const iframeId = useMemo(
    () => `maktabah-youtube-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`,
    [rawId]
  );
  const playerRef = useRef<YoutubePlayer | null>(null);
  const userIdRef = useRef<string | null>(null);
  const saveTimerRef = useRef<number | null>(null);
  const lastSavedRef = useRef(0);
  const [startSeconds, setStartSeconds] = useState<number | null>(null);
  const [resumeLoaded, setResumeLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadProgress() {
      const sb = getSupabaseBrowser();
      const {
        data: { user },
      } = await sb.auth.getUser();
      if (cancelled) return;
      userIdRef.current = user?.id ?? null;

      if (!user) {
        setResumeLoaded(true);
        return;
      }

      const { data } = await sb
        .from("video_progress")
        .select("position_seconds, completed")
        .eq("content_item_id", contentItemId)
        .maybeSingle();

      if (!cancelled) {
        setStartSeconds(data?.completed ? null : secondsOrNull(data?.position_seconds));
        setResumeLoaded(true);
      }
    }

    loadProgress();
    return () => {
      cancelled = true;
    };
  }, [contentItemId]);

  useEffect(() => {
    if (!resumeLoaded) return;
    let cancelled = false;

    async function saveProgress(completed = false) {
      const userId = userIdRef.current;
      const player = playerRef.current;
      if (!userId || !player) return;

      const position = completed ? 0 : Math.floor(player.getCurrentTime() || 0);
      const duration = Math.floor(player.getDuration() || durationSeconds || 0) || null;
      if (!completed && Math.abs(position - lastSavedRef.current) < 5) return;

      lastSavedRef.current = position;
      await getSupabaseBrowser().from("video_progress").upsert({
        user_id: userId,
        content_item_id: contentItemId,
        position_seconds: position,
        duration_seconds: duration,
        completed,
        updated_at: new Date().toISOString(),
      });
    }

    function stopTimer() {
      if (saveTimerRef.current) {
        window.clearInterval(saveTimerRef.current);
        saveTimerRef.current = null;
      }
    }

    loadYouTubeApi().then((YT) => {
      if (cancelled) return;
      playerRef.current?.destroy();
      playerRef.current = new YT.Player(iframeId, {
        events: {
          onStateChange(event) {
            if (event.data === YT.PlayerState.PLAYING && !saveTimerRef.current) {
              saveTimerRef.current = window.setInterval(() => saveProgress(), 15000);
            }
            if (event.data === YT.PlayerState.PAUSED) {
              stopTimer();
              saveProgress();
            }
            if (event.data === YT.PlayerState.ENDED) {
              stopTimer();
              saveProgress(true);
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      stopTimer();
      saveProgress();
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [contentItemId, durationSeconds, iframeId, resumeLoaded]);

  const src = useMemo(() => {
    const params = new URLSearchParams({
      rel: "0",
      modestbranding: "1",
      enablejsapi: "1",
    });
    if (typeof window !== "undefined") params.set("origin", window.location.origin);
    if (startSeconds) params.set("start", String(startSeconds));
    return `${embedUrl}${embedUrl.includes("?") ? "&" : "?"}${params.toString()}`;
  }, [embedUrl, startSeconds]);

  if (!resumeLoaded) {
    return <div className={className} aria-label="Loading saved video position" />;
  }

  return (
    <iframe
      id={iframeId}
      src={src}
      className={className}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      title={title}
    />
  );
}
