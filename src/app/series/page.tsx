import { SiteShell } from "@/components/site/SiteShell";
import { SeriesDirectory } from "@/components/site/SeriesDirectory";
import { fetchSeries, speakersByIds } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function SeriesPage() {
  const series = await fetchSeries();
  const speakerMap = await speakersByIds(series.map((s) => s.speaker_id));
  const seriesWithSpeakers = series.map((s) => ({
    ...s,
    speaker_name: speakerMap.get(s.speaker_id || "")?.name,
  }));

  return (
    <SiteShell>
      <SeriesDirectory series={seriesWithSpeakers} />
    </SiteShell>
  );
}
