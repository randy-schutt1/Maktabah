import { notFound } from "next/navigation";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { TopicForm } from "@/components/admin/TopicForm";
import { getSupabase } from "@/lib/supabase";
import type { Topic } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function EditTopic({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sb = getSupabase();
  const { data } = await sb.from("topics").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <AdminTopbar subtitle="Topics / Edit" />
      <TopicForm topic={data as Topic} />
    </>
  );
}
