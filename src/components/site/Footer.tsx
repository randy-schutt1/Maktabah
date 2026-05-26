"use client";

import Link from "next/link";
import { Youtube, Twitter, Instagram, Mail } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const cols = [
  {
    title: "Explore",
    links: [
      { label: "Topics", href: "/topics" },
      // Hidden 2026-05-26 — see Header.tsx.
      // { label: "Speakers", href: "/speakers" },
      { label: "Series", href: "/series" },
      { label: "Recently Added", href: "/search?sort=recent" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About Maktabah", href: "/about" },
      { label: "Content Policy", href: "/content-policy" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
  {
    title: "Support",
    links: [
      // Hidden 2026-05-26 — see Header.tsx.
      // { label: "Support Us", href: "/donate" },
      { label: "Feedback", href: "/feedback" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

type FooterProps = {
  tagline?: string;
  youtube?: string;
  twitter?: string;
  instagram?: string;
  email?: string;
};

export function Footer({ tagline, youtube, twitter, instagram, email }: FooterProps = {}) {
  const _tagline =
    tagline ||
    "A curated Islamic knowledge library. Reliable lectures, series, and reminders without the algorithm.";
  const _email = email || "info@maktabah.org";
  return (
    <footer className="mt-24 bg-forest-deep text-cream/85">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)_1.4fr]">
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed text-cream/65 max-w-xs">
            {_tagline}
          </p>
          <div className="flex gap-4 mt-6">
            {youtube && (
              <a
                href={youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="text-cream/55 hover:text-cream transition"
              >
                <Youtube size={18} />
              </a>
            )}
            {twitter && (
              <a
                href={twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter/X"
                className="text-cream/55 hover:text-cream transition"
              >
                <Twitter size={18} />
              </a>
            )}
            {instagram && (
              <a
                href={instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-cream/55 hover:text-cream transition"
              >
                <Instagram size={18} />
              </a>
            )}
            <a
              href={`mailto:${_email}`}
              aria-label="Email"
              className="text-cream/55 hover:text-cream transition"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-cream font-medium mb-3 text-sm">{c.title}</h4>
            <ul className="space-y-2 text-sm">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-cream/65 hover:text-cream transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4 className="text-cream font-medium mb-3 text-sm">Stay updated</h4>
          <p className="text-xs text-cream/65 leading-relaxed mb-4">
            Get updates on new resources and features.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("JazakAllahu khayran for subscribing!");
            }}
            className="flex gap-2 w-full max-w-sm"
          >
            <input
              type="email"
              placeholder="Your email"
              required
              className="h-10 flex-1 rounded px-3 text-sm bg-cream/10 border border-cream/15 text-cream placeholder:text-cream/45 focus:outline-none focus:border-gold-soft transition"
            />
            <button
              type="submit"
              className="h-10 px-4 rounded bg-gold-soft hover:bg-gold text-forest-deep text-xs font-semibold uppercase tracking-wider transition active:scale-95 cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-wrap gap-3 items-center justify-between text-xs text-cream/55">
          <div>© {new Date().getFullYear()} Maktabah. Built with amanah.</div>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-cream transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-cream transition">Terms of Use</Link>
            <Link href="/content-policy" className="hover:text-cream transition">Content Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
