import { SiteShell } from "@/components/site/SiteShell";
import { FeedbackClient } from "./FeedbackClient";
import { getSupabaseServer } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function FeedbackPage() {
  const sb = await getSupabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();
  let displayName = "";
  if (user) {
    const { data: prof } = await sb
      .from("profiles")
      .select("display_name")
      .eq("id", user.id)
      .maybeSingle();
    displayName =
      (prof?.display_name as string | undefined) ||
      (user.user_metadata?.display_name as string | undefined) ||
      (user.user_metadata?.name as string | undefined) ||
      "";
  }
  return (
    <SiteShell>
      <FeedbackClient
        initial={{
          userId: user?.id ?? null,
          email: user?.email ?? "",
          name: displayName,
        }}
      />
    </SiteShell>
  );
}
