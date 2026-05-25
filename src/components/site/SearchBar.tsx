"use client";

import { useState, useTransition, useEffect, useRef, Suspense } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

function SearchBarInner({
  defaultValue = "",
  size = "lg",
  className,
}: {
  defaultValue?: string;
  size?: "lg" | "md";
  className?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const urlQ = params.get("q") || defaultValue;
  const [q, setQ] = useState(urlQ);
  const [, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the input in sync with the URL — so navigating from one search to
  // another (e.g. via a suggestion chip) actually replaces what's in the box.
  // We only overwrite when the user *isn't* actively typing.
  useEffect(() => {
    if (document.activeElement !== inputRef.current) setQ(urlQ);
  }, [urlQ]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    startTransition(() => router.push(`/search?q=${encodeURIComponent(term)}`));
  }

  function clear() {
    setQ("");
    inputRef.current?.focus();
    // If we're on the search page, drop the q param so results clear too.
    if (pathname === "/search" && params.get("q")) {
      startTransition(() => router.replace("/search"));
    }
  }

  const heights = size === "lg" ? "h-14" : "h-11";
  const padding = size === "lg" ? "pl-12 pr-32 text-base" : "pl-10 pr-24 text-sm";

  return (
    <form onSubmit={submit} className={cn("relative w-full", className)}>
      <Search
        size={size === "lg" ? 20 : 16}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none"
      />
      <input
        ref={inputRef}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search topics, speakers, series..."
        className={cn(
          "w-full rounded-xl border border-line-strong bg-card text-ink",
          "placeholder:text-ink-faint focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10",
          "shadow-sm",
          heights,
          padding
        )}
      />
      {q && (
        <button
          type="button"
          onClick={clear}
          aria-label="Clear search"
          className={cn(
            "absolute top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink rounded-md",
            size === "lg" ? "right-[96px] h-8 w-8" : "right-[78px] h-7 w-7",
            "grid place-items-center"
          )}
        >
          <X size={size === "lg" ? 16 : 14} />
        </button>
      )}
      <button
        type="submit"
        className={cn(
          "absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-forest text-cream font-medium",
          "hover:bg-forest-deep transition px-5",
          size === "lg" ? "h-10" : "h-8 text-sm"
        )}
      >
        Search
      </button>
    </form>
  );
}

export function SearchBar(props: {
  defaultValue?: string;
  size?: "lg" | "md";
  className?: string;
}) {
  const heights = props.size === "lg" ? "h-14" : "h-11";
  return (
    <Suspense fallback={
      <div className={cn("w-full bg-card border border-line-strong rounded-xl animate-pulse flex items-center px-4 relative", heights, props.className)}>
        <Search size={props.size === "lg" ? 20 : 16} className="text-ink-faint mr-3" />
        <div className="h-4 w-1/3 bg-line-strong rounded" />
      </div>
    }>
      <SearchBarInner {...props} />
    </Suspense>
  );
}

