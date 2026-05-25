import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ExternalLink, Globe, Youtube, Twitter } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Badge } from "@/components/ui/Badge";
import { ContentCard } from "@/components/site/ContentCard";
import { SeriesCard } from "@/components/site/SeriesCard";
import { fetchSpeakerBySlug, fetchContent, fetchSeries } from "@/lib/queries";
import { SPEAKER_LABELS } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function SpeakerDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const speaker = await fetchSpeakerBySlug(slug);
  if (!speaker) notFound();

  const [items, allSeries] = await Promise.all([
    fetchContent({ speakerId: speaker.id }),
    fetchSeries(),
  ]);
  const series = allSeries.filter((s) => s.speaker_id === speaker.id);
  const label = SPEAKER_LABELS[speaker.status_label || "pending_review"];

  return (
    <SiteShell>
      <Container className="pt-6 pb-16">
        <nav className="text-xs text-ink-muted flex items-center gap-1 mb-5">
          <Link href="/speakers" className="hover:text-forest">Speakers</Link>
          <ChevronRight size={12} />
          <span className="text-ink">{speaker.name}</span>
        </nav>

        <div className="grid lg:grid-cols-[1fr_320px] gap-8 mb-10">
          <div className="relative">
            <div
              className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-cream-2 to-paper opacity-60"
              aria-hidden
            />
            <div className="p-8 flex flex-col sm:flex-row gap-6 items-start">
              <div className="h-24 w-24 rounded-full bg-cream-2 overflow-hidden ring-4 ring-cream flex-shrink-0">
                {speaker.avatar_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={speaker.avatar_url} alt="" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="serif text-3xl text-ink">{speaker.name}</h1>
                  {label && <Badge tone={label.tone}>{label.label}</Badge>}
                </div>
                {speaker.short_role && (
                  <p className="text-ink-muted">{speaker.short_role}</p>
                )}
                {speaker.affiliation && (
                  <p className="text-sm text-ink-muted mt-1">Affiliated with {speaker.affiliation}</p>
                )}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {speaker.primary_language && <Badge tone="outline">{speaker.primary_language}</Badge>}
                  <Badge tone="outline">{items.length} lectures</Badge>
                  <Badge tone="outline">{series.length} series</Badge>
                </div>
                {speaker.bio && (
                  <p className="mt-5 text-ink-muted leading-relaxed">{speaker.bio}</p>
                )}
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-card p-5 h-fit">
            <div className="text-xs uppercase tracking-wider text-ink-faint mb-3">Official Links</div>
            <div className="space-y-2">
              {speaker.official_youtube_url && (
                <LinkRow href={speaker.official_youtube_url} icon={Youtube} label="YouTube" />
              )}
              {speaker.official_website_url && (
                <LinkRow href={speaker.official_website_url} icon={Globe} label="Website" />
              )}
              {speaker.official_social_links?.x && (
                <LinkRow href={speaker.official_social_links.x} icon={Twitter} label="Twitter / X" />
              )}
            </div>
          </div>
        </div>

        {speaker.topics?.length > 0 && (
          <section className="mb-10">
            <h2 className="serif text-xl text-ink mb-3">Topics Covered</h2>
            <div className="flex flex-wrap gap-2">
              {speaker.topics.map((t) => (
                <Badge key={t} tone="green">
                  {t}
                </Badge>
              ))}
            </div>
          </section>
        )}

        {series.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="serif text-2xl text-ink">Series by {speaker.name}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {series.map((s) => (
                <SeriesCard key={s.id} series={s} speaker_name={speaker.name} />
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="serif text-2xl text-ink">Latest Lectures</h2>
            <span className="text-sm text-ink-muted">{items.length} results</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {items.map((c) => (
              <ContentCard
                key={c.id}
                item={{
                  slug: c.slug,
                  title: c.title,
                  thumbnail_url: c.thumbnail_url,
                  duration_seconds: c.duration_seconds,
                  speaker_name: speaker.name,
                  content_type: c.content_type,
                  level: c.level,
                }}
              />
            ))}
          </div>
        </section>
      </Container>
    </SiteShell>
  );
}

function LinkRow({ href, icon: Icon, label }: { href: string; icon: React.ComponentType<{ size?: number }>; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center justify-between gap-2 px-3 py-2 rounded-md hover:bg-cream-2 text-sm"
    >
      <span className="flex items-center gap-2 text-ink">
        <Icon size={15} /> {label}
      </span>
      <ExternalLink size={13} className="text-ink-faint" />
    </a>
  );
}
