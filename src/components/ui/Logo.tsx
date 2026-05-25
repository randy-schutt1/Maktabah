import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5 group", className)}>
      <svg
        viewBox="0 0 40 40"
        className={cn("h-9 w-9", dark ? "text-cream" : "text-forest")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M20 4 L34 12 L34 28 L20 36 L6 28 L6 12 Z" />
        <path d="M14 22 a6 6 0 0 1 12 0 v6 h-12 z" fill="currentColor" opacity="0.15" />
        <path d="M14 22 a6 6 0 0 1 12 0 v6 h-12 z" />
        <path d="M20 16 v-4" />
        <circle cx="20" cy="11" r="1.2" fill="currentColor" />
      </svg>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "serif text-[22px] font-semibold tracking-tight",
            dark ? "text-cream" : "text-ink"
          )}
        >
          Maktabah
        </span>
        <span
          className={cn(
            "text-[10px] uppercase tracking-[0.18em]",
            dark ? "text-cream/60" : "text-ink-faint"
          )}
        >
          Knowledge · Curated · Trusted
        </span>
      </span>
    </Link>
  );
}
