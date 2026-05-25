"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Topics", href: "/topics" },
  { label: "Speakers", href: "/speakers" },
  { label: "Series", href: "/series" },
  { label: "About", href: "/about" },
  { label: "Suggest a Resource", href: "/suggest" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-cream/80 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between gap-6">
        <Logo />
        <nav className="hidden md:flex items-center gap-7 text-sm">
          {nav.map((n) => {
            const active = pathname === n.href || pathname.startsWith(n.href + "/");
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "text-ink-muted hover:text-ink transition",
                  active && "text-ink font-medium"
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/search"
            aria-label="Search"
            onClick={close}
            className="h-9 w-9 grid place-items-center text-ink-muted hover:text-ink rounded-md hover:bg-cream-2"
          >
            <Search size={18} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden h-9 w-9 grid place-items-center text-ink-muted hover:text-ink rounded-md hover:bg-cream-2"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden border-t border-line bg-cream px-6 py-3 shadow-sm">
          <div className="grid gap-1 text-sm">
            {nav.map((n) => {
              const active = pathname === n.href || pathname.startsWith(n.href + "/");
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={close}
                  className={cn(
                    "rounded-md px-3 py-2 text-ink-muted hover:bg-cream-2 hover:text-ink transition",
                    active && "bg-cream-2 text-ink font-medium"
                  )}
                >
                  {n.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
