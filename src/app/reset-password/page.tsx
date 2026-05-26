import { redirect } from "next/navigation";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Input } from "@/components/ui/Input";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { getCurrentUser } from "@/lib/supabase-server";
import { updatePasswordAction } from "@/lib/user-auth-actions";

export const dynamic = "force-dynamic";

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await getCurrentUser();
  const { error } = await searchParams;

  // Without a session, the recovery link is expired or wasn't followed —
  // bounce them back to the request form.
  if (!user) {
    redirect(
      `/forgot-password?error=${encodeURIComponent("Your reset link has expired. Request a new one.")}`
    );
  }

  return (
    <SiteShell>
      <Container className="py-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="serif text-3xl text-ink font-bold mb-2">Set a new password</h1>
            <p className="text-sm text-ink-muted">
              Resetting password for{" "}
              <span className="text-ink font-semibold">{user.email}</span>.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-card p-6 md:p-8 shadow-sm">
            <form action={updatePasswordAction} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-ink uppercase tracking-wider">
                  New password
                </label>
                <Input
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-ink uppercase tracking-wider">
                  Confirm new password
                </label>
                <Input
                  name="confirm"
                  type="password"
                  required
                  minLength={8}
                  placeholder="Type it again"
                />
              </div>
              {error && (
                <div className="rounded-md bg-rose-50 border border-rose-200/60 text-rose-700 text-xs font-medium p-3">
                  {error}
                </div>
              )}
              <SubmitButton pendingLabel="Saving…" className="w-full">
                Update password
              </SubmitButton>
            </form>
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}
