import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Input } from "@/components/ui/Input";
import { SubmitButton, OAuthSubmit } from "@/components/ui/SubmitButton";
import { getCurrentUser } from "@/lib/supabase-server";
import { signUpAction, signInWithGoogle } from "@/lib/user-auth-actions";

export const dynamic = "force-dynamic";

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const user = await getCurrentUser();
  const { error, next: rawNext } = await searchParams;
  const next = rawNext || "/";
  if (user) redirect(next);

  return (
    <SiteShell>
      <Container className="py-16">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="serif text-3xl text-ink font-bold mb-2">Create your account</h1>
            <p className="text-sm text-ink-muted">
              Save your spot in lectures, track progress, and contribute to the library.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-card p-6 md:p-8 shadow-sm">
            <form action={signUpAction} className="space-y-4">
              <input type="hidden" name="next" value={next} />
              <Field label="Your name">
                <Input
                  name="display_name"
                  type="text"
                  placeholder="Brother / Sister / how to address you"
                  autoComplete="name"
                />
              </Field>
              <Field label="Email">
                <Input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </Field>
              <Field label="Password">
                <Input
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                />
              </Field>
              {error && (
                <div className="rounded-md bg-rose-50 border border-rose-200/60 text-rose-700 text-xs font-medium p-3">
                  {error}
                </div>
              )}
              <SubmitButton pendingLabel="Creating your account…" className="w-full">
                Create account
              </SubmitButton>
              <p className="text-[10px] text-ink-faint">
                We email a confirmation link. You can finish signing in once you click it.
              </p>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 h-px bg-line" />
              <span className="text-[10px] uppercase tracking-wider text-ink-faint">
                or sign up with
              </span>
              <div className="flex-1 h-px bg-line" />
            </div>

            <form action={signInWithGoogle}>
              <input type="hidden" name="next" value={next} />
              <OAuthSubmit
                pendingLabel="Redirecting to Google…"
                className="border border-line-strong bg-card text-ink hover:bg-cream-2"
              >
                <GoogleIcon /> Continue with Google
              </OAuthSubmit>
            </form>
          </div>

          <p className="text-center text-sm text-ink-muted mt-6">
            Already have an account?{" "}
            <Link
              href={`/signin?next=${encodeURIComponent(next)}`}
              className="text-forest font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </Container>
    </SiteShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-ink uppercase tracking-wider">{label}</label>
      {children}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.614z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
      />
    </svg>
  );
}

