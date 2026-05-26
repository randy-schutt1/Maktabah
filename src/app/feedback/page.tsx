import { SiteShell } from "@/components/site/SiteShell";
import { FeedbackClient } from "./FeedbackClient";

export const dynamic = "force-dynamic";

export default function FeedbackPage() {
  return (
    <SiteShell>
      <FeedbackClient />
    </SiteShell>
  );
}
