import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  ExternalLink,
  Globe,
  Youtube,
  Twitter,
  Building2,
  BadgeCheck,
  ShieldCheck,
  Star,
  Clock,
  Play,
  PlayCircle,
  Calendar,
  BookOpen,
  Compass,
  Users,
  Milestone,
  Sprout,
  Shield,
  Scale,
  BookMarked,
} from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Badge } from "@/components/ui/Badge";
import { SeriesCard } from "@/components/site/SeriesCard";
import { Thumbnail } from "@/components/site/Thumbnail";
import { fetchSpeakerBySlug, fetchContent, fetchSeries } from "@/lib/queries";
import { SPEAKER_LABELS } from "@/lib/types";
import { fmtDurationHuman } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function SpeakerDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const speaker = await fetchSpeakerBySlug(slug);
  if (!speaker) notFound();

  // Try to dynamically fetch YouTube channel profile picture if they have an official channel link and a mock avatar
  let resolvedAvatar = speaker.avatar_url;
  if ((!resolvedAvatar || resolvedAvatar.includes("dicebear.com")) && speaker.official_youtube_url) {
    const { fetchChannelAvatar } = await import("@/lib/youtube");
    const ytAvatar = await fetchChannelAvatar(speaker.official_youtube_url);
    if (ytAvatar) resolvedAvatar = ytAvatar;
  }

  const [items, allSeries] = await Promise.all([
    fetchContent({ speakerId: speaker.id }),
    fetchSeries(),
  ]);
  const series = allSeries.filter((s) => s.speaker_id === speaker.id);
  const status = speaker.status_label || "pending_review";

  function getCheckBadge(s: string) {
    if (s === "official_channel") return <BadgeCheck size={20} className="text-green-600 inline shrink-0" />;
    if (s === "institution_verified") return <ShieldCheck size={20} className="text-blue-600 inline shrink-0" />;
    return null;
  }

  function getStatusLabel(s: string) {
    if (s === "official_channel") return "Official Channel";
    if (s === "institution_verified") return "Institution Verified";
    return "Pending Review";
  }

  function getTopicIcon(topicName: string) {
    const t = topicName.toLowerCase();
    if (t.includes("aqeedah") || t.includes("belief")) return Shield;
    if (t.includes("qur'an") || t.includes("tafsir")) return BookOpen;
    if (t.includes("seerah")) return Compass;
    if (t.includes("worship") || t.includes("salah")) return Sprout;
    if (t.includes("family")) return Users;
    if (t.includes("growth") || t.includes("tazkiyah")) return Milestone;
    if (t.includes("daily") || t.includes("halal")) return Scale;
    return BookMarked;
  }

  return (
    <SiteShell>
      <Container className="pt-6 pb-16">
        {/* Breadcrumbs */}
        <nav className="text-xs text-ink-muted flex items-center gap-1 mb-6 font-medium">
          <Link href="/" className="hover:text-forest">Home</Link>
          <ChevronRight size={12} />
          <Link href="/speakers" className="hover:text-forest">Speakers</Link>
          <ChevronRight size={12} />
          <span className="text-ink font-semibold">{speaker.name}</span>
        </nav>

        {/* Hero banner card */}
        <div className="relative overflow-hidden rounded-2xl border border-line bg-card mb-8 shadow-sm">
          {/* Background Illustration on the right */}
          <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[42%] select-none pointer-events-none border-l border-line overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/speaker_hero_bg.png"
              alt=""
              className="w-full h-full object-cover opacity-90 transition-opacity hover:opacity-100 duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-card via-card/10 to-transparent" />
          </div>

          <div className="relative p-8 lg:p-10 flex flex-col md:flex-row gap-8 items-start max-w-3xl z-10">
            {/* Avatar */}
            <div className="h-24 w-24 lg:h-28 lg:w-28 rounded-full bg-cream-2 overflow-hidden ring-4 ring-cream shadow-sm flex-shrink-0">
              {resolvedAvatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={resolvedAvatar} alt="" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-forest to-forest-deep flex items-center justify-center text-cream font-serif text-3xl font-bold">
                  {speaker.name.charAt(0)}
                </div>
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <h1 className="serif text-3xl lg:text-4xl text-forest font-bold">{speaker.name}</h1>
                {getCheckBadge(status)}
              </div>
              
              {speaker.short_role && (
                <p className="text-sm font-semibold text-ink-muted">{speaker.short_role}</p>
              )}
              {speaker.affiliation && (
                <p className="text-xs text-ink-faint mt-1 flex items-center gap-1">
                  <Building2 size={13} />
                  <span>{speaker.affiliation}</span>
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-2 items-center">
                {status !== "manually_reviewed" && (
                  <Badge tone="green" className="bg-forest/10 border-forest/20 text-forest font-medium text-[10px] py-0.5 px-2">
                    {getStatusLabel(status)}
                  </Badge>
                )}
                {speaker.primary_language && (
                  <Badge tone="outline" className="text-[10px] py-0.5 px-2 font-medium">
                    <Globe size={10} className="inline mr-1" /> {speaker.primary_language}
                  </Badge>
                )}
                <Badge tone="outline" className="text-[10px] py-0.5 px-2 font-medium">
                  {items.length} lectures
                </Badge>
                <Badge tone="outline" className="text-[10px] py-0.5 px-2 font-medium">
                  {series.length} series
                </Badge>
              </div>

              {speaker.bio && (
                <p className="mt-5 text-sm text-ink-muted leading-relaxed font-medium">
                  {speaker.bio}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Official Links bar */}
        {(speaker.official_youtube_url || speaker.official_website_url || speaker.official_social_links?.x) && (
          <div className="rounded-xl border border-line bg-card p-4 mb-10 shadow-sm flex flex-wrap items-center gap-4">
            <span className="text-xs uppercase tracking-wider text-ink-faint font-semibold mr-2">Official Links:</span>
            {speaker.official_youtube_url && (
              <a
                href={speaker.official_youtube_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-rose transition px-3 py-1.5 rounded-lg bg-paper border border-line shadow-sm"
              >
                <Youtube size={14} className="text-rose" />
                <span>YouTube</span>
                <ExternalLink size={10} className="text-ink-faint" />
              </a>
            )}
            {speaker.official_website_url && (
              <a
                href={speaker.official_website_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-forest transition px-3 py-1.5 rounded-lg bg-paper border border-line shadow-sm"
              >
                <Globe size={14} className="text-forest" />
                <span>Website</span>
                <ExternalLink size={10} className="text-ink-faint" />
              </a>
            )}
            {speaker.official_social_links?.x && (
              <a
                href={speaker.official_social_links.x}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-sky-600 transition px-3 py-1.5 rounded-lg bg-paper border border-line shadow-sm"
              >
                <Twitter size={14} className="text-sky-500" />
                <span>Twitter / X</span>
                <ExternalLink size={10} className="text-ink-faint" />
              </a>
            )}
          </div>
        )}

        {/* Topics Covered */}
        {speaker.topics?.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="serif text-xl text-ink font-semibold">Topics Covered</h2>
              <Link href="/topics" className="text-xs text-forest font-semibold hover:text-forest-deep flex items-center gap-1 transition">
                View all topics <ChevronRight size={12} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {speaker.topics.map((t) => {
                const Icon = getTopicIcon(t);
                return (
                  <div
                    key={t}
                    className="flex items-center gap-3 p-4 rounded-xl border border-line bg-card shadow-sm hover:shadow-md transition cursor-default"
                  >
                    <div className="h-8 w-8 rounded-lg bg-forest-faint text-forest flex items-center justify-center shadow-sm shrink-0">
                      <Icon size={16} />
                    </div>
                    <div className="font-semibold text-xs text-ink leading-tight">{t}</div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Series Section */}
        {series.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-5">
              <h2 className="serif text-2xl text-ink font-semibold">Series by {speaker.name}</h2>
              <Link href="/series" className="text-xs text-forest font-semibold hover:text-forest-deep flex items-center gap-1 transition">
                View all series <ChevronRight size={12} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {series.map((s) => (
                <SeriesCard key={s.id} series={s} speaker_name={speaker.name} />
              ))}
            </div>
          </section>
        )}

        {/* Latest Lectures */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="serif text-2xl text-ink font-semibold">Latest Lectures</h2>
            <span className="text-xs font-semibold text-ink-faint uppercase tracking-wider">{items.length} lectures found</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-5xl">
            {items.map((c) => (
              <Link
                key={c.id}
                href={`/content/${c.slug}`}
                className="group flex gap-4 rounded-2xl border border-line bg-card p-4 hover:shadow-lg hover:border-forest/20 transition-all active:scale-[0.99] w-full"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video w-40 rounded-xl bg-cream-2 overflow-hidden flex-shrink-0 shadow-sm border border-line">
                  <Thumbnail src={c.thumbnail_url} alt="" seed={c.slug} />
                  <div className="absolute inset-0 bg-ink/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-cream">
                    <PlayCircle size={32} />
                  </div>
                  {c.duration_seconds && (
                    <div className="absolute bottom-2 right-2 rounded bg-ink/80 px-1 py-0.5 text-[9px] text-cream font-medium">
                      {fmtDurationHuman(c.duration_seconds)}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 py-0.5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-sm text-ink group-hover:text-forest transition line-clamp-1 leading-snug">
                      {c.title}
                    </h3>
                    
                    <div className="mt-1 flex flex-wrap gap-1.5 items-center">
                      {c.content_type && (
                        <Badge tone="green" className="text-[9px] py-0 px-1.5 font-medium">{c.content_type}</Badge>
                      )}
                      {c.level && (
                        <Badge tone="gray" className="text-[9px] py-0 px-1.5 font-medium">{c.level}</Badge>
                      )}
                      {c.language && (
                        <div className="flex items-center gap-0.5 text-[9px] text-ink-faint font-medium ml-1">
                          <Globe size={9} />
                          <span>{c.language}</span>
                        </div>
                      )}
                    </div>

                    {c.description && (
                      <p className="mt-2 text-xs text-ink-muted line-clamp-2 leading-relaxed font-medium">
                        {c.description}
                      </p>
                    )}
                  </div>

                  {/* Navigation chevron */}
                  <div className="mt-3 text-xs font-semibold text-forest flex items-center justify-between mt-auto pt-2 border-t border-line/50">
                    <span>Watch lecture</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </SiteShell>
  );
}
