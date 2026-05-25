"use client";

import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";

type Props = {
  src: string | null | undefined;
  alt?: string;
  /** Used to seed the placeholder palette + initials so it's stable per item */
  seed?: string;
  /** Optional caption rendered on the placeholder. Defaults to a serif glyph. */
  caption?: string;
  className?: string;
  /** Render only the image inside (no rounded corners / overlays) so the parent controls them */
  bare?: boolean;
};

/**
 * Image wrapper that *gracefully* falls back to a deterministic serif/gradient
 * placeholder if the source URL fails to load (e.g. removed YouTube videos,
 * playlist IDs without a thumbnail, or unlisted recordings).
 *
 * Each placeholder is colour-keyed off `seed` so the same item always gets
 * the same visual — never a flash of blank grey.
 */
export function Thumbnail({ src, alt = "", seed, caption, className, bare }: Props) {
  return (
    <ThumbnailImage
      key={src || "placeholder"}
      src={src}
      alt={alt}
      seed={seed}
      caption={caption}
      className={className}
      bare={bare}
    />
  );
}

function ThumbnailImage({ src, alt = "", seed, caption, className, bare }: Props) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(!src);

  const palette = useMemo(() => paletteFor(seed || alt || ""), [seed, alt]);
  const text = caption ?? initialsFrom(seed || alt || "");

  function handleImageError() {
    if (currentSrc && currentSrc.includes("maxresdefault.jpg")) {
      setCurrentSrc(currentSrc.replace("maxresdefault.jpg", "hqdefault.jpg"));
    } else if (currentSrc && currentSrc.includes("sddefault.jpg")) {
      setCurrentSrc(currentSrc.replace("sddefault.jpg", "hqdefault.jpg"));
    } else {
      setFailed(true);
    }
  }

  if (failed || !currentSrc) {
    return (
      <div
        className={cn(
          "h-full w-full flex items-center justify-center",
          !bare && "overflow-hidden",
          className
        )}
        style={{
          background: `linear-gradient(135deg, ${palette.a}, ${palette.b})`,
        }}
        aria-label={alt || undefined}
      >
        <span className="serif text-cream/85 text-2xl md:text-3xl tracking-wide drop-shadow-sm select-none">
          {text}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={currentSrc}
      alt={alt}
      onError={handleImageError}
      className={cn("h-full w-full object-cover", className)}
      loading="lazy"
    />
  );
}

// ────────────────────────────────────────────────────────────
// Palette helpers — deterministic per-string colour pairs
// in the forest / gold / cream family.
// ────────────────────────────────────────────────────────────

const PALETTES: Array<{ a: string; b: string }> = [
  { a: "#1b4332", b: "#102a1f" }, // deep forest
  { a: "#2d6a4f", b: "#1b4332" }, // forest soft → forest
  { a: "#b88a3e", b: "#7a5a26" }, // gold
  { a: "#c98e2c", b: "#7a5316" }, // amber
  { a: "#5b6260", b: "#2c2f2d" }, // slate
  { a: "#2c6ea1", b: "#1a4a72" }, // info blue
  { a: "#1b4332", b: "#b88a3e" }, // forest → gold split
  { a: "#7a3a1f", b: "#3a1d10" }, // earth
];

function paletteFor(s: string): { a: string; b: string } {
  let hash = 0;
  for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) | 0;
  return PALETTES[Math.abs(hash) % PALETTES.length];
}

function initialsFrom(s: string): string {
  const cleaned = s.replace(/[^a-zA-Z؀-ۿ\s]/g, "").trim();
  if (!cleaned) return "ﷲ"; // tasteful default
  const parts = cleaned.split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]).join("").toUpperCase() || cleaned[0].toUpperCase();
}
