import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { SpeakerForm } from "@/components/admin/SpeakerForm";

export const dynamic = "force-dynamic";

export default function NewSpeaker() {
  return (
    <>
      <AdminTopbar subtitle="Speakers / New" />
      <SpeakerForm />
    </>
  );
}
