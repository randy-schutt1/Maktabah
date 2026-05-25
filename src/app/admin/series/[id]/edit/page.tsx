import { notFound } from "next/navigation";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { SeriesForm } from "@/components/admin/SeriesForm";
import { fetchSpeakers, fetchTopics } from "@/lib/queries";
import { getSupabase } from "@/lib/supabase";
import type { Series } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function EditSeries({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sb = getSupabase();
  const [{ data }, speakers, topics] = await Promise.all([
    sb.from("series").select("*").eq("id", id).maybeSingle(),
    fetchSpeakers(),
    fetchTopics(),
  ]);
  if (!data) notFound();
  return (
    <>
      <AdminTopbar subtitle="Series / Edit" />
      <SeriesForm
        series={data as Series}
        speakers={speakers.map((s) => ({ id: s.id, name: s.name }))}
        topics={topics.map((t) => ({ id: t.id, name: t.name, display_name: t.display_name }))}
      />
    </>
  );
}
