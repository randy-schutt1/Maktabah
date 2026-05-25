"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function SearchBar({
  defaultValue = "",
  size = "lg",
  className,
}: {
  defaultValue?: string;
  size?: "lg" | "md";
  className?: string;
}) {
  const router = useRouter();
  const [q, setQ] = useState(defaultValue);
  const [, startTransition] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    if (!term) return;
    startTransition(() => router.push(`/search?q=${encodeURIComponent(term)}`));
  }

  const heights = size === "lg" ? "h-14" : "h-11";
  const padding = size === "lg" ? "pl-12 pr-32 text-base" : "pl-10 pr-24 text-sm";

  return (
    <form onSubmit={submit} className={cn("relative w-full", className)}>
      <Search
        size={size === "lg" ? 20 : 16}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint"
      />
      <input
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
