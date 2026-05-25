import { ShieldCheck, BookCheck, BellOff } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Curated with care",
    body: "Every link is reviewed by our team to ensure it meets our quality and authenticity standards.",
  },
  {
    icon: BookCheck,
    title: "Trusted sources",
    body: "We prioritize content from established institutions, scholars, and verified channels.",
  },
  {
    icon: BellOff,
    title: "Ad-free. Distraction-free.",
    body: "No autoplay. No engagement loops. Just intentional Islamic learning.",
  },
];

export function TrustPillars() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {pillars.map((p) => (
        <div
          key={p.title}
          className="rounded-xl border border-line bg-paper/60 p-5 flex gap-3"
        >
          <div className="h-9 w-9 grid place-items-center rounded-md bg-forest-faint text-forest">
            <p.icon size={18} />
          </div>
          <div>
            <div className="font-medium text-ink mb-1">{p.title}</div>
            <p className="text-sm text-ink-muted leading-relaxed">{p.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
