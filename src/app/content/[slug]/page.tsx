import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  ExternalLink,
  BadgeCheck,
  Languages,
  GraduationCap,
  Tag,
  Building2,
  ListVideo,
} from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Badge } from "@/components/ui/Badge";
import { ContentDetailActions } from "@/components/site/ContentDetailActions";
import { BookmarkButton } from "@/components/site/BookmarkButton";
import { ContentCard } from "@/components/site/ContentCard";
import { VideoFrame } from "@/components/site/VideoFrame";
import { fetchContentBySlug, fetchContent, speakersByIds } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function ContentDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await fetchContentBySlug(slug);
  if (!item) notFound();

  const related = (
    await fetchContent({
      topicId: item.primary_topic_id || undefined,
      limit: 8,
    })
  )
    .filter((r) => r.id !== item.id)
    .slice(0, 4);
  const relatedSpeakerMap = await speakersByIds(related.map((r) => r.speaker_id));

  return (
    <SiteShell>
      <Container className="py-6">
        <nav className="text-xs text-ink-muted flex items-center gap-1 mb-5">
          <Link href="/" className="hover:text-forest">
            Home
          </Link>
          <ChevronRight size={12} />
          {item.primary_topic && (
            <>
              <Link
                href={`/topics/${item.primary_topic.slug}`}
                className="hover:text-forest"
              >
                {item.primary_topic.name}
              </Link>
              <ChevronRight size={12} />
            </>
          )}
          {item.series && (
            <>
              <Link
                href={`/series/${item.series.slug}`}
                className="hover:text-forest"
              >
                {item.series.title}
              </Link>
              <ChevronRight size={12} />
            </>
          )}
          <span className="text-ink truncate">{item.title}</span>
        </nav>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          <div>
            <div className="group">
              <VideoFrame
                contentItemId={item.id}
                embedUrl={item.embed_url}
                sourceUrl={item.source_url}
                thumbnail={item.thumbnail_url}
                title={item.title}
                platform={item.source_platform}
                durationSeconds={item.duration_seconds}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {item.content_type && <Badge tone="green">{item.content_type}</Badge>}
              {item.level && item.level !== "General" && (
                <Badge tone="gold">
                  <GraduationCap size={11} /> {item.level}
                </Badge>
              )}
              {item.language && (
                <Badge tone="gray">
                  <Languages size={11} /> {item.language}
                </Badge>
              )}
              {item.format && item.format !== "Single Video" && (
                <Badge tone="outline">{item.format}</Badge>
              )}
              {item.primary_topic && (
                <Link href={`/topics/${item.primary_topic.slug}`}>
                  <Badge tone="outline" className="hover:bg-forest-faint cursor-pointer">
                    {item.primary_topic.name}
                  </Badge>
                </Link>
              )}
              {item.subject && (
                <Badge tone="outline" className="bg-paper">
                  {item.subject}
                </Badge>
              )}
            </div>

            <h1 className="serif text-3xl md:text-4xl text-ink leading-tight mt-4 mb-3">
              {item.title}
            </h1>
            {item.speaker && (
              <Link
                href={`/speakers/${item.speaker.slug}`}
                className="inline-flex items-center gap-2 text-ink-muted hover:text-forest transition mb-5"
              >
                {item.speaker.avatar_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.speaker.avatar_url}
                    alt=""
                    className="h-7 w-7 rounded-full object-cover ring-2 ring-cream"
                  />
                )}
                <span className="font-medium">{item.speaker.name}</span>
                {item.speaker.status_label === "institution_verified" && (
                  <BadgeCheck size={14} className="text-forest" />
                )}
                {item.institution && (
                  <span className="text-xs text-ink-faint">
                    · {item.institution.name}
                  </span>
                )}
              </Link>
            )}

            <div className="flex items-center gap-3 flex-wrap">
              <ContentDetailActions
                contentItemId={item.id}
                sourceUrl={item.source_url}
              />
              <BookmarkButton
                contentId={item.id}
                returnTo={`/content/${item.slug}`}
                variant="pill"
              />
            </div>

            <section className="mt-10">
              <h2 className="text-xs uppercase tracking-[0.18em] text-ink-faint mb-3">
                About this lecture
              </h2>
              <p className="serif text-xl md:text-[22px] text-ink leading-[1.6] tracking-[0.005em] first-letter:text-3xl first-letter:font-semibold first-letter:mr-1 first-letter:text-forest">
                {item.description || "No description available."}
              </p>
            </section>

            {item.tags?.length > 0 && (
              <section className="mt-10">
                <h2 className="text-xs uppercase tracking-[0.18em] text-ink-faint mb-3 flex items-center gap-2">
                  <Tag size={12} /> Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <Link
                      key={t}
                      href={`/search?q=${encodeURIComponent(t)}`}
                      className="px-3 py-1.5 rounded-full bg-paper border border-line text-sm text-ink hover:border-forest/30 hover:text-forest transition"
                    >
                      #{t}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {item.series && (
              <section className="mt-12">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="serif text-xl text-ink flex items-center gap-2">
                    <ListVideo size={18} /> Part of the series
                  </h2>
                  <Link
                    href={`/series/${item.series.slug}`}
                    className="text-sm text-forest hover:text-forest-deep"
                  >
                    Open playlist →
                  </Link>
                </div>
                <Link
                  href={`/series/${item.series.slug}`}
                  className="flex items-center gap-4 rounded-xl border border-line bg-card p-4 hover:shadow-md hover:border-forest/20 transition group"
                >
                  {item.series.thumbnail_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.series.thumbnail_url}
                      alt=""
                      className="h-16 w-28 object-cover rounded-md"
                    />
                  )}
                  <div className="flex-1">
                    <div className="font-medium text-ink group-hover:text-forest">
                      {item.series.title}
                    </div>
                    <div className="text-xs text-ink-muted">
                      {item.series.total_episodes} episodes · {item.series.level}
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-ink-muted" />
                </Link>
              </section>
            )}

            {related.length > 0 && (
              <section className="mt-12">
                <h2 className="serif text-xl text-ink mb-3">Related content</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {related.map((r) => (
                    <ContentCard
                      key={r.id}
                      item={{
                        slug: r.slug,
                        title: r.title,
                        thumbnail_url: r.thumbnail_url,
                        duration_seconds: r.duration_seconds,
                        speaker_name:
                          relatedSpeakerMap.get(r.speaker_id || "")?.name,
                        content_type: r.content_type,
                        level: r.level,
                      }}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-5">
            {item.speaker && (
              <div className="rounded-xl border border-line bg-card p-5">
                <div className="text-xs uppercase tracking-wider text-ink-faint mb-3">
                  About the Speaker
                </div>
                <Link
                  href={`/speakers/${item.speaker.slug}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="h-14 w-14 rounded-full overflow-hidden bg-cream-2 ring-2 ring-cream">
                    {item.speaker.avatar_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.speaker.avatar_url}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-ink group-hover:text-forest flex items-center gap-1">
                      {item.speaker.name}
                      {item.speaker.status_label === "institution_verified" && (
                        <BadgeCheck size={13} className="text-forest" />
                      )}
                    </div>
                    <div className="text-xs text-ink-muted truncate">
                      {item.speaker.short_role}
                    </div>
                  </div>
                </Link>
                {item.speaker.bio && (
                  <p className="mt-4 text-sm text-ink-muted leading-relaxed line-clamp-5">
                    {item.speaker.bio}
                  </p>
                )}
                <Link
                  href={`/speakers/${item.speaker.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm text-forest hover:text-forest-deep"
                >
                  View all by {item.speaker.name.split(" ")[0]} →
                </Link>
              </div>
            )}

            {item.institution && (
              <div className="rounded-xl border border-line bg-card p-5">
                <div className="text-xs uppercase tracking-wider text-ink-faint mb-3">
                  Source / Channel
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 grid place-items-center rounded-md bg-forest-faint text-forest">
                    <Building2 size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-ink">
                      {item.institution.name}
                    </div>
                    <div className="text-xs text-ink-muted">
                      {item.institution.status_label?.replace(/_/g, " ")}
                    </div>
                  </div>
                </div>
                {item.institution.website_url && (
                  <a
                    href={item.institution.website_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-sm text-forest hover:text-forest-deep"
                  >
                    Visit website <ExternalLink size={11} />
                  </a>
                )}
              </div>
            )}

            <div className="rounded-xl border border-line bg-paper p-5">
              <div className="text-xs uppercase tracking-wider text-ink-faint mb-2">
                Source
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                This content is hosted on{" "}
                <a
                  href={item.source_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-forest hover:underline inline-flex items-center gap-0.5"
                >
                  {item.source_platform || "the source"}{" "}
                  <ExternalLink size={11} />
                </a>
                . Maktabah is a discovery and curation platform — we do not host
                or upload videos.
              </p>
            </div>
          </aside>
        </div>
      </Container>
    </SiteShell>
  );
}
