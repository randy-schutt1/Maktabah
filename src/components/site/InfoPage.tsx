import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";

type InfoPageProps = {
  title: string;
  eyebrow?: string;
  intro: string;
  sections: { title: string; body: string }[];
  action?: { label: string; href: string };
};

export function InfoPage({ title, eyebrow, intro, sections, action }: InfoPageProps) {
  return (
    <SiteShell>
      <Container className="py-12 md:py-16">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-xs uppercase tracking-[0.18em] text-forest font-medium mb-3">
              {eyebrow}
            </p>
          )}
          <h1 className="serif text-4xl md:text-5xl text-ink leading-tight mb-4">
            {title}
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed">{intro}</p>
          {action && (
            <Link
              href={action.href}
              className="mt-6 inline-flex h-10 items-center rounded-md bg-forest px-4 text-sm font-medium text-cream hover:bg-forest-deep transition"
            >
              {action.label}
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <section key={section.title} className="rounded-xl border border-line bg-card p-5">
              <h2 className="serif text-xl text-ink mb-2">{section.title}</h2>
              <p className="text-sm text-ink-muted leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
      </Container>
    </SiteShell>
  );
}
