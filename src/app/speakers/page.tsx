import { Search, SlidersHorizontal } from "lucide-react";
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
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cream via-cream to-paper/30">
        <div className="mx-auto max-w-7xl px-6 py-14 relative z-10">
          {/* Right Arch Alcove decoration */}
          <div className="hidden lg:block absolute right-4 xl:right-8 top-1/2 -translate-y-1/2 w-48 xl:w-56 h-[260px] xl:h-[300px] select-none pointer-events-none opacity-90 transition-all hover:opacity-100 duration-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero_arch_left.png"
              alt=""
              className="w-full h-full object-contain filter drop-shadow-md"
            />
          </div>

          <div className="max-w-2xl">
            <h1 className="serif text-4xl text-forest font-semibold mb-3">Speakers Directory</h1>
            <p className="text-ink-muted max-w-xl leading-relaxed">
              Explore trusted scholars and teachers from reliable institutions and official sources.
            </p>
            
            <form className="mt-6 space-y-3 max-w-xl">
              <div className="relative shadow-sm">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint pointer-events-none" />
                <input
                  type="search"
                  name="q"
                  defaultValue={sp.q || ""}
                  placeholder="Search speakers by name, institution, or topic..."
                  className="h-11 w-full rounded-lg border border-line-strong bg-card pl-10 pr-4 text-sm placeholder:text-ink-faint focus:outline-none focus:border-forest focus:ring-2 focus:ring-forest/10"
                />
              </div>

              <div className="flex flex-wrap gap-2 items-center">
                <select
                  name="lang"
                  defaultValue={sp.lang || "all"}
                  className="h-9 rounded-lg border border-line bg-card px-3 text-xs font-semibold text-ink-muted focus:outline-none focus:border-forest"
                >
                  <option value="all">All Languages</option>
                  <option value="English">English</option>
                  <option value="Arabic">Arabic</option>
                  <option value="Urdu">Urdu</option>
                </select>
                
                <select
                  name="status"
                  defaultValue={sp.status || "all"}
                  className="h-9 rounded-lg border border-line bg-card px-3 text-xs font-semibold text-ink-muted focus:outline-none focus:border-forest"
                >
                  <option value="all">All Status</option>
                  <option value="official_channel">Official Channel</option>
                  <option value="institution_verified">Institution Verified</option>
                </select>
                
                <select
                  name="sort"
                  defaultValue={sp.sort || "az"}
                  className="h-9 rounded-lg border border-line bg-card px-3 text-xs font-semibold text-ink-muted focus:outline-none focus:border-forest"
                >
                  <option value="az">Sort: A-Z</option>
                  <option value="most_content">Sort: Most content</option>
                </select>

                <button
                  type="submit"
                  className="h-9 px-4 rounded-lg bg-forest hover:bg-forest-deep text-cream text-xs font-semibold shadow-sm transition flex items-center gap-1.5 ml-auto sm:ml-0 cursor-pointer active:scale-95"
                >
                  <SlidersHorizontal size={12} />
                  <span>Apply Filters</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Main List */}
      <Container className="my-10">
        <div className="text-xs uppercase tracking-wider text-ink-faint mb-4 font-semibold">
          {speakers.length} {speakers.length === 1 ? "speaker" : "speakers"} found
        </div>
        <div className="grid gap-4 max-w-4xl">
          {speakers.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line-strong bg-paper py-16 text-center text-ink-muted">
              No speakers found matching these criteria.
            </div>
          ) : (
            speakers.map((s) => (
              <SpeakerRow key={s.id} speaker={s} />
            ))
          )}
        </div>
      </Container>
    </SiteShell>
  );
}
