import { notFound } from "next/navigation";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { SpeakerForm } from "@/components/admin/SpeakerForm";
import { getSupabase } from "@/lib/supabase";
import type { Speaker } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function EditSpeaker({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sb = getSupabase();
  const { data } = await sb.from("speakers").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <>
      <AdminTopbar subtitle="Speakers / Edit" />
      <SpeakerForm speaker={data as Speaker} />
    </>
  );
}
