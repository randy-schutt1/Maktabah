import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const cols = [
  {
    title: "Explore",
    links: [
      { label: "Topics", href: "/topics" },
      { label: "Speakers", href: "/speakers" },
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
      { label: "Suggest a Resource", href: "/suggest" },
      { label: "Report an Issue", href: "/report" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-forest-deep text-cream/85">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)_1.4fr]">
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed text-cream/65 max-w-xs">
            A curated Islamic knowledge library. Reliable lectures, series, and reminders without
            the algorithm.
          </p>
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
          <p className="text-xs text-cream/60 leading-relaxed">
            Monthly highlights are planned for a later release. For now, browse the newest curated
            resources from the Recently Added page.
          </p>
          <Link
            href="/search?sort=recent"
            className="mt-4 inline-flex text-sm text-cream/80 hover:text-cream transition"
          >
            See recently added →
          </Link>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-wrap gap-3 items-center justify-between text-xs text-cream/55">
          <div>© {new Date().getFullYear()} Maktabah. Built with amanah.</div>
          <div className="flex gap-5">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/content-policy">Content Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
