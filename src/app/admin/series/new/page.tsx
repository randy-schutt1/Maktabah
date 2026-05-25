import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { SeriesForm } from "@/components/admin/SeriesForm";
import { fetchSpeakers, fetchTopics } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function NewSeries() {
  const [speakers, topics] = await Promise.all([
    fetchSpeakers(),
    fetchTopics(),
  ]);
  return (
    <>
      <AdminTopbar subtitle="Series / New" />
      <SeriesForm
        speakers={speakers.map((s) => ({ id: s.id, name: s.name }))}
        topics={topics.map((t) => ({ id: t.id, name: t.name, display_name: t.display_name }))}
      />
    </>
  );
}
