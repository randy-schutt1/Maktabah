import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Input } from "@/components/ui/Input";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { getCurrentUser } from "@/lib/supabase-server";
import { requestPasswordResetAction } from "@/lib/user-auth-actions";

export const dynamic = "force-dynamic";

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await getCurrentUser();
  const { error } = await searchParams;
  if (user) redirect("/profile");

  return (
    <SiteShell>
      <Container className="py-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="serif text-3xl text-ink font-bold mb-2">Reset your password</h1>
            <p className="text-sm text-ink-muted">
              Enter the email you used to sign up and we&apos;ll send you a link to set a new password.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-card p-6 md:p-8 shadow-sm">
            <form action={requestPasswordResetAction} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-ink uppercase tracking-wider">
                  Email
                </label>
                <Input name="email" type="email" required placeholder="you@example.com" />
              </div>
              {error && (
                <div className="rounded-md bg-rose-50 border border-rose-200/60 text-rose-700 text-xs font-medium p-3">
                  {error}
                </div>
              )}
              <SubmitButton pendingLabel="Sending…" className="w-full">
                Send reset link
              </SubmitButton>
            </form>
          </div>

          <p className="text-center text-sm text-ink-muted mt-6">
            Remembered it?{" "}
            <Link href="/signin" className="text-forest font-semibold hover:underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </Container>
    </SiteShell>
  );
}
