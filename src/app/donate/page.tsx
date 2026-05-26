import { SiteShell } from "@/components/site/SiteShell";
import { DonateClient } from "./DonateClient";

export const dynamic = "force-dynamic";

export default function DonatePage() {
  return (
    <SiteShell>
      <DonateClient />
    </SiteShell>
  );
}
