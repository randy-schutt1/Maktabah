"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X, User, LogOut, CircleUserRound } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { signOutUser } from "@/lib/user-auth-actions";

const nav = [
  { label: "Home", href: "/" },
  { label: "Topics", href: "/topics" },
  // Hidden 2026-05-26 — re-enable once Speakers page redesign lands.
  // { label: "Speakers", href: "/speakers" },
  { label: "Series", href: "/series" },
  { label: "About", href: "/about" },
  { label: "Feedback", href: "/feedback" },
  // Hidden 2026-05-26 — re-enable once Support Us page is ready.
  // { label: "Support Us", href: "/donate" },
];

type HeaderProps = {
  userEmail?: string | null;
  displayName?: string | null;
};

export function Header({ userEmail, displayName }: HeaderProps = {}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const initials =
    (displayName || userEmail || "")
      .split(/[\s@.]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "?";

  function close() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-cream/80 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between gap-6">
        <Logo />
        <nav className="hidden md:flex items-center gap-7 text-sm">
          {nav.map((n) => {
            const active = n.href === "/" ? pathname === "/" : pathname === n.href || pathname.startsWith(n.href + "/");
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "text-ink-muted hover:text-ink transition relative py-1.5",
                  active && "text-ink font-semibold"
                )}
              >
                {n.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/search"
            aria-label="Search"
            onClick={close}
            className="h-9 w-9 grid place-items-center text-ink-muted hover:text-ink rounded-md hover:bg-cream-2"
          >
            <Search size={18} />
          </Link>
          
          {userEmail ? (
            <div className="hidden md:block relative">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 h-10 px-3 rounded-full border border-line bg-card text-ink font-semibold hover:bg-cream-2 text-sm transition"
              >
                <span className="h-7 w-7 rounded-full bg-forest text-cream grid place-items-center text-xs font-bold">
                  {initials}
                </span>
                <span className="max-w-[160px] truncate">
                  {displayName || userEmail.split("@")[0]}
                </span>
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-line bg-card shadow-lg p-1.5 z-50">
                  <div className="px-3 py-2 text-[11px] text-ink-faint border-b border-line mb-1 truncate">
                    Signed in as <span className="text-ink font-medium">{userEmail}</span>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="w-full text-left px-3 py-2 rounded-md text-sm text-ink hover:bg-cream-2 flex items-center gap-2"
                  >
                    <CircleUserRound size={14} /> Profile
                  </Link>
                  <form action={signOutUser}>
                    <button
                      type="submit"
                      className="w-full text-left px-3 py-2 rounded-md text-sm text-ink hover:bg-cream-2 flex items-center gap-2"
                    >
                      <LogOut size={14} /> Sign out
                    </button>
                  </form>
                </div>
              )}
            </div>
          ) : (
            <Link
              href={`/signin?next=${encodeURIComponent(pathname || "/")}`}
              className="hidden md:flex items-center gap-2 h-10 px-4 rounded-full bg-forest text-cream font-medium hover:bg-forest-deep text-sm transition shadow-sm"
            >
              <User size={15} />
              <span>Sign in</span>
            </Link>
          )}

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
              const active = n.href === "/" ? pathname === "/" : pathname === n.href || pathname.startsWith(n.href + "/");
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
            {userEmail ? (
              <>
                <Link
                  href="/profile"
                  onClick={close}
                  className="mt-2 w-full flex items-center justify-center gap-2 h-10 rounded-full border border-line bg-card text-ink font-medium hover:bg-cream-2 text-sm transition"
                >
                  <CircleUserRound size={15} />
                  <span>Profile</span>
                </Link>
                <form action={signOutUser}>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 h-10 rounded-full border border-line bg-card text-ink font-medium hover:bg-cream-2 text-sm transition"
                  >
                    <LogOut size={15} />
                    <span>Sign out ({displayName || userEmail.split("@")[0]})</span>
                  </button>
                </form>
              </>
            ) : (
              <Link
                href={`/signin?next=${encodeURIComponent(pathname || "/")}`}
                onClick={close}
                className="mt-2 w-full flex items-center justify-center gap-2 h-10 rounded-full bg-forest text-cream font-medium hover:bg-forest-deep text-sm transition"
              >
                <User size={15} />
                <span>Sign in</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
