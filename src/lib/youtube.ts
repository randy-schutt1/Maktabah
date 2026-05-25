/**
 * YouTube playlist service
 * ─────────────────────────
 * Fetches the videos in a YouTube playlist via the YouTube Data API v3.
 * When `YOUTUBE_API_KEY` is not set, returns a beautifully-styled mock
 * playlist so the MVP runs end-to-end without credentials.
 *
 * Usage (Server Component or Server Action):
 *   import { fetchPlaylistItems, isPlaylistId } from "@/lib/youtube";
 *   const episodes = await fetchPlaylistItems(playlistId, { fallbackTitle: series.title });
 */

const API_BASE = "https://www.googleapis.com/youtube/v3";
const REVALIDATE_SECONDS = 60 * 60; // 1h
const MOCK_EPISODE_COUNT = 10;

export type PlaylistVideo = {
  id: string;            // stable per-row id (videoId or mock)
  video_id: string;      // YouTube video ID (or mock id)
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  channel_title: string | null;
  position: number;      // 0-indexed position in playlist
  embed_url: string;
  source_url: string;
  duration_seconds: number | null;
  is_mock: boolean;
};

export type PlaylistResult = {
  playlist_id: string;
  videos: PlaylistVideo[];
  source: "youtube_api" | "mock";
  error?: string;
};

export type YouTubeVideoMetadata = {
  video_id: string;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  channel_title: string | null;
  duration_seconds: number | null;
  embed_url: string;
  source_url: string;
  source_platform: "YouTube";
  source: "youtube_api" | "youtube_oembed" | "youtube_fallback";
};

/**
 * YouTube playlist IDs start with one of:
 *   PL, UU, FL, LL, RD, OL, PU
 * and are usually 18+ characters. We're permissive: anything starting with
 * a known prefix and longer than 13 chars counts.
 */
export function isPlaylistId(s: string | null | undefined): boolean {
  if (!s) return false;
  return /^(PL|UU|FL|LL|RD|OL|PU)[A-Za-z0-9_-]{10,}$/.test(s);
}

export function extractYouTubeVideoId(input: string): string | null {
  try {
    const url = new URL(input);
    if (url.hostname.includes("youtu.be")) return normalizeVideoId(url.pathname.slice(1));
    if (url.pathname.startsWith("/shorts/")) return normalizeVideoId(url.pathname.split("/")[2]);
    if (url.pathname.startsWith("/embed/")) return normalizeVideoId(url.pathname.split("/")[2]);
    return normalizeVideoId(url.searchParams.get("v"));
  } catch {
    return normalizeVideoId(input);
  }
}

export async function fetchVideoMetadata(sourceUrl: string): Promise<YouTubeVideoMetadata | null> {
  const videoId = extractYouTubeVideoId(sourceUrl);
  if (!videoId) return null;

  const apiResult = await fetchVideoMetadataFromApi(videoId);
  if (apiResult) return apiResult;

  const oembedResult = await fetchVideoMetadataFromOembed(videoId, sourceUrl);
  if (oembedResult) return oembedResult;

  return {
    video_id: videoId,
    title: `YouTube video ${videoId}`,
    description: null,
    thumbnail_url: await resolveYouTubeThumbnail(videoId),
    channel_title: null,
    duration_seconds: null,
    embed_url: `https://www.youtube.com/embed/${videoId}`,
    source_url: `https://www.youtube.com/watch?v=${videoId}`,
    source_platform: "YouTube",
    source: "youtube_fallback",
  };
}

export async function fetchPlaylistItems(
  playlistId: string,
  opts: { fallbackTitle?: string; max?: number } = {}
): Promise<PlaylistResult> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!isPlaylistId(playlistId)) {
    return {
      playlist_id: playlistId,
      videos: [],
      source: "mock",
      error: "Not a valid YouTube playlist id.",
    };
  }
  if (!key) {
    return {
      playlist_id: playlistId,
      videos: mockPlaylist(playlistId, opts.fallbackTitle || "Curated Series"),
      source: "mock",
    };
  }

  try {
    let videos: PlaylistVideo[] = [];
    let nextPageToken: string | undefined = undefined;
    const maxResultsNeeded = opts.max ?? 300; // Cap at 300 videos to be safe and fast

    do {
      const url = new URL(`${API_BASE}/playlistItems`);
      url.searchParams.set("part", "snippet,contentDetails");
      url.searchParams.set("playlistId", playlistId);
      url.searchParams.set("maxResults", "50");
      url.searchParams.set("key", key);
      if (nextPageToken) {
        url.searchParams.set("pageToken", nextPageToken);
      }

      const res = await fetch(url.toString(), {
        next: { revalidate: REVALIDATE_SECONDS, tags: [`yt-playlist:${playlistId}`] },
      });

      if (!res.ok) {
        const body = await res.text();
        console.warn(`[youtube] playlistItems ${res.status}: ${body.slice(0, 200)}`);
        if (videos.length > 0) break; // Return whatever pages we successfully got

        return {
          playlist_id: playlistId,
          videos: mockPlaylist(playlistId, opts.fallbackTitle || "Curated Series"),
          source: "mock",
          error: `YouTube API ${res.status}: ${body}`,
        };
      }

      const data = (await res.json()) as YouTubePlaylistResponse;
      const pageVideos: PlaylistVideo[] = (data.items || [])
        .filter((it) => it.snippet?.resourceId?.videoId)
        .map((it) => {
          const videoId = it.snippet!.resourceId!.videoId as string;
          const sn = it.snippet!;
          const thumb =
            sn.thumbnails?.maxres?.url ||
            sn.thumbnails?.standard?.url ||
            sn.thumbnails?.high?.url ||
            sn.thumbnails?.medium?.url ||
            `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
          return {
            id: `${playlistId}:${videoId}`,
            video_id: videoId,
            title: sn.title || `Video ${sn.position! + 1}`,
            description: sn.description || null,
            thumbnail_url: thumb,
            channel_title: sn.videoOwnerChannelTitle || sn.channelTitle || null,
            position: sn.position ?? 0,
            embed_url: `https://www.youtube.com/embed/${videoId}`,
            source_url: `https://www.youtube.com/watch?v=${videoId}&list=${playlistId}`,
            duration_seconds: null,
            is_mock: false,
          };
        });

      videos = [...videos, ...pageVideos];
      nextPageToken = data.nextPageToken;
    } while (nextPageToken && videos.length < maxResultsNeeded);

    return {
      playlist_id: playlistId,
      videos,
      source: "youtube_api",
    };
  } catch (err) {
    console.warn(`[youtube] fetch error`, err);
    return {
      playlist_id: playlistId,
      videos: mockPlaylist(playlistId, opts.fallbackTitle || "Curated Series"),
      source: "mock",
      error: err instanceof Error ? err.message : "unknown",
    };
  }
}

async function fetchVideoMetadataFromApi(videoId: string): Promise<YouTubeVideoMetadata | null> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return null;

  try {
    const url = new URL(`${API_BASE}/videos`);
    url.searchParams.set("part", "snippet,contentDetails");
    url.searchParams.set("id", videoId);
    url.searchParams.set("key", key);

    const res = await fetch(url.toString(), {
      next: { revalidate: REVALIDATE_SECONDS, tags: [`yt-video:${videoId}`] },
    });
    if (!res.ok) return null;

    const data = (await res.json()) as YouTubeVideosResponse;
    const item = data.items?.[0];
    if (!item?.snippet) return null;
    const snippet = item.snippet;

    return {
      video_id: videoId,
      title: snippet.title || `YouTube video ${videoId}`,
      description: snippet.description || null,
      thumbnail_url: await resolveYouTubeThumbnail(videoId, thumbnailCandidatesFromMap(snippet.thumbnails)),
      channel_title: snippet.channelTitle || null,
      duration_seconds: parseYouTubeDuration(item.contentDetails?.duration),
      embed_url: `https://www.youtube.com/embed/${videoId}`,
      source_url: `https://www.youtube.com/watch?v=${videoId}`,
      source_platform: "YouTube",
      source: "youtube_api",
    };
  } catch (err) {
    console.warn("[youtube] video metadata fetch error", err);
    return null;
  }
}

async function fetchVideoMetadataFromOembed(videoId: string, sourceUrl: string): Promise<YouTubeVideoMetadata | null> {
  try {
    const url = new URL("https://www.youtube.com/oembed");
    url.searchParams.set("url", sourceUrl);
    url.searchParams.set("format", "json");
    const res = await fetch(url.toString(), { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) return null;
    const data = (await res.json()) as YouTubeOembedResponse;

    return {
      video_id: videoId,
      title: data.title || `YouTube video ${videoId}`,
      description: null,
      thumbnail_url: await resolveYouTubeThumbnail(videoId, data.thumbnail_url ? [data.thumbnail_url] : undefined),
      channel_title: data.author_name || null,
      duration_seconds: null,
      embed_url: `https://www.youtube.com/embed/${videoId}`,
      source_url: `https://www.youtube.com/watch?v=${videoId}`,
      source_platform: "YouTube",
      source: "youtube_oembed",
    };
  } catch {
    return null;
  }
}

export async function resolveYouTubeThumbnail(videoId: string, preferred: string[] = []): Promise<string | null> {
  const candidates = unique([
    ...preferred,
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/default.jpg`,
  ]);

  for (const candidate of candidates) {
    const image = await fetchUsableImage(candidate);
    if (!image) continue;
    return (await cacheThumbnailUpload(videoId, image)) || candidate;
  }

  return null;
}

export function extractYouTubeChannelIdOrHandle(input: string): { id?: string; handle?: string } | null {
  if (!input) return null;
  try {
    // If it's a URL
    if (input.includes("youtube.com") || input.includes("youtu.be")) {
      const url = new URL(input);
      const pathname = url.pathname;
      if (pathname.includes("/channel/")) {
        const id = pathname.split("/channel/")[1]?.split("/")[0];
        if (id) return { id };
      }
      if (pathname.includes("/@")) {
        const handle = pathname.split("/@")[1]?.split("/")[0];
        if (handle) return { handle: `@${handle}` };
      }
      // handle simple handles that might have been typed as path, e.g. youtube.com/@UstadhWael
      if (pathname.startsWith("/@")) {
        const handle = pathname.split("/")[1];
        if (handle) return { handle };
      }
    }
  } catch {
    // fallback if it's just raw string
  }
  
  if (input.startsWith("UC") && input.length === 24) return { id: input };
  if (input.startsWith("@")) return { handle: input };
  
  return null;
}

export async function fetchChannelAvatar(channelUrlOrInput: string): Promise<string | null> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return null;

  const extracted = extractYouTubeChannelIdOrHandle(channelUrlOrInput);
  if (!extracted) return null;

  try {
    const url = new URL(`${API_BASE}/channels`);
    url.searchParams.set("part", "snippet");
    url.searchParams.set("key", key);
    
    if (extracted.id) {
      url.searchParams.set("id", extracted.id);
    } else if (extracted.handle) {
      url.searchParams.set("forHandle", extracted.handle);
    } else {
      return null;
    }

    const res = await fetch(url.toString(), {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;

    const data = await res.json();
    const item = data.items?.[0];
    const thumb = 
      item?.snippet?.thumbnails?.high?.url || 
      item?.snippet?.thumbnails?.medium?.url || 
      item?.snippet?.thumbnails?.default?.url;
      
    return thumb || null;
  } catch (err) {
    console.warn("[youtube] channel avatar fetch error", err);
    return null;
  }
}


async function fetchUsableImage(url: string): Promise<{ bytes: ArrayBuffer; contentType: string } | null> {
  const res = await fetch(url, { cache: "no-store" });
  const contentType = res.headers.get("content-type") || "image/jpeg";
  if (!res.ok || !contentType.startsWith("image/")) return null;
  const bytes = await res.arrayBuffer();
  if (bytes.byteLength < 1000) return null;
  return { bytes, contentType };
}

async function cacheThumbnailUpload(
  videoId: string,
  image: { bytes: ArrayBuffer; contentType: string }
): Promise<string | null> {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const bucket = process.env.SUPABASE_THUMBNAIL_BUCKET || "maktabah-thumbnails";
  if (!serviceKey || !url) return null;

  try {
    const { createClient } = await import("@supabase/supabase-js");
    const admin = createClient(url, serviceKey, {
      auth: { persistSession: false },
    });
    const ext = image.contentType.includes("png") ? "png" : image.contentType.includes("webp") ? "webp" : "jpg";
    const path = `youtube/${videoId}.${ext}`;
    const { error } = await admin.storage.from(bucket).upload(path, image.bytes, {
      contentType: image.contentType,
      cacheControl: "31536000",
      upsert: true,
    });
    if (error) {
      console.warn("[youtube] thumbnail cache upload skipped", error.message);
      return null;
    }
    const { data } = admin.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  } catch (err) {
    console.warn("[youtube] thumbnail cache upload failed", err);
    return null;
  }
}

function normalizeVideoId(value: string | null | undefined): string | null {
  if (!value) return null;
  const id = value.trim().split(/[?&#/]/)[0];
  return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
}

function thumbnailCandidatesFromMap(
  thumbnails?: Record<
    "default" | "medium" | "high" | "standard" | "maxres",
    { url: string; width: number; height: number } | undefined
  >
): string[] {
  return [
    thumbnails?.maxres?.url,
    thumbnails?.standard?.url,
    thumbnails?.high?.url,
    thumbnails?.medium?.url,
    thumbnails?.default?.url,
  ].filter(Boolean) as string[];
}

function parseYouTubeDuration(duration: string | null | undefined): number | null {
  if (!duration) return null;
  const match = duration.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return null;
  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);
  return hours * 3600 + minutes * 60 + seconds;
}

function unique(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean)));
}

// ────────────────────────────────────────────────────────────
// Mock — used when YOUTUBE_API_KEY is missing or the API errors
// ────────────────────────────────────────────────────────────

const MOCK_TOPICS: { title: string; desc: string; tone: string }[] = [
  { title: "Introduction & Why This Matters", desc: "Setting the stage — why this subject is worth your attention, and how to approach the series.", tone: "1b4332" },
  { title: "The Foundations", desc: "Beginning at the beginning. The core ideas every learner needs before going deeper.", tone: "2d6a4f" },
  { title: "First Principles in Action", desc: "Watching the foundations come alive in real-world examples and practice.", tone: "b88a3e" },
  { title: "Common Misunderstandings", desc: "Where most learners get tripped up — and how to keep your understanding clean.", tone: "c98e2c" },
  { title: "Going Deeper", desc: "Building on what you've learned. Layered insights that reward attention.", tone: "1b4332" },
  { title: "Examples from the Tradition", desc: "How the early generations understood and lived this material.", tone: "2d6a4f" },
  { title: "Practical Reflections", desc: "How to bring this knowledge into your day-to-day life with intention.", tone: "b88a3e" },
  { title: "Questions & Answers", desc: "Addressing the most common questions raised by serious students.", tone: "c98e2c" },
  { title: "Putting It All Together", desc: "Synthesizing the series into a coherent way of thinking and acting.", tone: "1b4332" },
  { title: "Closing Du'a & Next Steps", desc: "What to study next, and a closing supplication for the journey ahead.", tone: "2d6a4f" },
];

function mockPlaylist(playlistId: string, seriesTitle: string): PlaylistVideo[] {
  return Array.from({ length: MOCK_EPISODE_COUNT }, (_, i) => {
    const t = MOCK_TOPICS[i % MOCK_TOPICS.length];
    const title = `Episode ${i + 1} · ${t.title}`;
    const videoId = `mock-${playlistId.slice(0, 8)}-${i + 1}`;
    return {
      id: videoId,
      video_id: videoId,
      title,
      description: `${t.desc} (Episode ${i + 1} of ${seriesTitle})`,
      thumbnail_url: mockThumbnail(i + 1, seriesTitle, t.tone),
      channel_title: seriesTitle,
      position: i,
      embed_url: "",
      source_url: `https://www.youtube.com/playlist?list=${playlistId}`,
      duration_seconds: 1500 + ((i * 137) % 900),
      is_mock: true,
    };
  });
}

function mockThumbnail(n: number, title: string, hex: string): string {
  const safeTitle = title.replace(/[<>&"]/g, "").slice(0, 28);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#${hex}"/>
          <stop offset="100%" stop-color="#102a1f"/>
        </linearGradient>
        <pattern id="dots" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.08)"/>
        </pattern>
      </defs>
      <rect width="320" height="180" fill="url(#g)"/>
      <rect width="320" height="180" fill="url(#dots)"/>
      <text x="20" y="40" font-family="Georgia,serif" font-size="14" fill="rgba(255,255,255,0.6)" letter-spacing="2">EPISODE ${n}</text>
      <text x="20" y="84" font-family="Georgia,serif" font-size="22" fill="#fff5e1" font-style="italic">${safeTitle}</text>
      <circle cx="280" cy="140" r="22" fill="rgba(255,255,255,0.15)"/>
      <polygon points="273,131 273,149 290,140" fill="#fff5e1"/>
    </svg>`.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// ────────────────────────────────────────────────────────────
// Minimal type for the YouTube Data API v3 playlistItems response
// ────────────────────────────────────────────────────────────
type YouTubePlaylistResponse = {
  nextPageToken?: string;
  items?: Array<{
    snippet?: {
      title?: string;
      description?: string;
      position?: number;
      videoOwnerChannelTitle?: string;
      channelTitle?: string;
      resourceId?: { videoId?: string };
      thumbnails?: Record<
        "default" | "medium" | "high" | "standard" | "maxres",
        { url: string; width: number; height: number } | undefined
      >;
    };
  }>;
};

type YouTubeVideosResponse = {
  items?: Array<{
    snippet?: {
      title?: string;
      description?: string;
      channelTitle?: string;
      thumbnails?: Record<
        "default" | "medium" | "high" | "standard" | "maxres",
        { url: string; width: number; height: number } | undefined
      >;
    };
    contentDetails?: {
      duration?: string;
    };
  }>;
};

type YouTubeOembedResponse = {
  title?: string;
  author_name?: string;
  thumbnail_url?: string;
};
