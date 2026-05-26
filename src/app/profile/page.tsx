import { redirect } from "next/navigation";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { getSupabaseServer } from "@/lib/supabase-server";
import { updateProfileAction } from "@/lib/user-auth-actions";
import { ContinueWatchingRail } from "@/components/site/ContinueWatchingRail";
import { SavedRail } from "@/components/site/SavedRail";
import type { UserProfile } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; password_updated?: string }>;
}) {
  const sb = await getSupabaseServer();
  const {
    data: { user },
  } = await sb.auth.getUser();

  if (!user) redirect("/signin?next=/profile");

  const [{ data: profile }, params] = await Promise.all([
    sb.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    searchParams,
  ]);

  const p = profile as UserProfile | null;
  const displayName =
    p?.display_name ||
    (user.user_metadata?.display_name as string | undefined) ||
    (user.user_metadata?.name as string | undefined) ||
    user.email?.split("@")[0] ||
    "";

  return (
    <SiteShell>
      <Container className="py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="serif text-3xl text-ink font-bold mb-2">Your profile</h1>
            <p className="text-sm text-ink-muted">
              This information belongs only to your signed-in account and is used for your learning activity and contributions.
            </p>
          </div>

          <ContinueWatchingRail userId={user.id} variant="grid" limit={12} />

          <SavedRail userId={user.id} />

          <form action={updateProfileAction} className="rounded-2xl border border-line bg-card p-6 md:p-8 shadow-sm space-y-5 max-w-2xl">
            <Field label="Display name">
              <Input name="display_name" defaultValue={displayName} placeholder="How should Maktabah address you?" />
            </Field>
            <Field label="Email">
              <Input value={user.email || ""} readOnly className="bg-cream-2 text-ink-muted" />
            </Field>
            <Field label="Avatar URL">
              <Input name="avatar_url" defaultValue={p?.avatar_url || ""} placeholder="https://..." />
            </Field>

            {params.saved && (
              <div className="rounded-md bg-forest-faint border border-forest/15 text-forest text-xs font-medium p-3">
                Profile saved.
              </div>
            )}
            {params.password_updated && (
              <div className="rounded-md bg-forest-faint border border-forest/15 text-forest text-xs font-medium p-3">
                Password updated. You&apos;re signed in with your new password now.
              </div>
            )}
            {params.error && (
              <div className="rounded-md bg-rose-50 border border-rose-200/60 text-rose-700 text-xs font-medium p-3">
                {params.error}
              </div>
            )}

            <Button type="submit" variant="primary" size="lg">
              Save profile
            </Button>
          </form>
        </div>
      </Container>
    </SiteShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-ink uppercase tracking-wider">
        {label}
      </label>
      {children}
    </div>
  );
}
