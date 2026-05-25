import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { SpeakerRow } from "@/components/site/SpeakerRow";
import { fetchSpeakers } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function SpeakersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; lang?: string; status?: string; sort?: string }>;
}) {
  const sp = await searchParams;
  const allSpeakers = await fetchSpeakers({ search: sp.q });
  const speakers = allSpeakers
    .filter((speaker) => {
      if (sp.lang && sp.lang !== "all" && speaker.primary_language !== sp.lang) return false;
      if (sp.status && sp.status !== "all" && speaker.status_label !== sp.status) return false;
      return true;
    })
    .sort((a, b) => {
      if (sp.sort === "most_content") return b.topics.length - a.topics.length;
      return a.name.localeCompare(b.name);
    });

  return (
    <SiteShell>
      <section className="relative">
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-cream via-cream to-paper" />
        <Container className="py-12">
          <h1 className="serif text-4xl text-ink mb-3">Speakers Directory</h1>
          <p className="text-ink-muted max-w-2xl">
            Explore trusted scholars and teachers from reliable institutions and official sources.
          </p>
          <form className="mt-6 flex flex-wrap gap-3 items-center">
            <input
              type="search"
              name="q"
              defaultValue={sp.q || ""}
              placeholder="Search speakers by name, institution, or topic..."
              className="flex-1 min-w-[260px] h-11 rounded-md border border-line-strong bg-card px-4 text-sm placeholder:text-ink-faint focus:outline-none focus:border-forest"
            />
            <select
              name="lang"
              defaultValue={sp.lang || "all"}
              className="h-11 rounded-md border border-line-strong bg-card px-3 text-sm"
            >
              <option value="all">All Languages</option>
              <option value="English">English</option>
              <option value="Arabic">Arabic</option>
              <option value="Urdu">Urdu</option>
            </select>
            <select
              name="status"
              defaultValue={sp.status || "all"}
              className="h-11 rounded-md border border-line-strong bg-card px-3 text-sm"
            >
              <option value="all">All Status</option>
              <option value="institution_verified">Institution Verified</option>
              <option value="manually_reviewed">Manually Reviewed</option>
              <option value="pending_review">Pending Review</option>
            </select>
            <select
              name="sort"
              defaultValue={sp.sort || "az"}
              className="h-11 rounded-md border border-line-strong bg-card px-3 text-sm"
            >
              <option value="az">A-Z</option>
              <option value="most_content">Most content</option>
            </select>
            <button type="submit" className="h-11 px-4 rounded-md bg-forest text-cream text-sm font-medium">
              Apply
            </button>
          </form>
        </Container>
      </section>

      <Container className="mb-16">
        <div className="text-sm text-ink-muted mb-4">{speakers.length} speakers found</div>
        <div className="grid gap-3">
          {speakers.map((s) => (
            <SpeakerRow key={s.id} speaker={s} />
          ))}
        </div>
      </Container>
    </SiteShell>
  );
}
