import { SiteShell } from "@/components/site/SiteShell";
import { DonateClient } from "./DonateClient";
import { getCurrentUser } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function DonatePage() {
  const user = await getCurrentUser();
  return (
    <SiteShell>
      <DonateClient initialEmail={user?.email ?? ""} />
    </SiteShell>
  );
}
