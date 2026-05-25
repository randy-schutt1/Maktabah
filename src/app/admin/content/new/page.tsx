import NewContentForm from "./new-content-form";
import { fetchTopics, fetchSpeakers, fetchSeries } from "@/lib/queries";
import { topicLabel } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function NewContentPage() {
  const [topics, speakers, series] = await Promise.all([
    fetchTopics(),
    fetchSpeakers(),
    fetchSeries(),
  ]);
  return (
    <NewContentForm
      topics={topics.map((t) => ({ id: t.id, label: topicLabel(t) }))}
      speakers={speakers.map((s) => ({ id: s.id, label: s.name }))}
      series={series.map((s) => ({ id: s.id, label: s.title }))}
    />
  );
}
