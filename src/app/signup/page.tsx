import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Input } from "@/components/ui/Input";
import { SubmitButton, OAuthSubmit } from "@/components/ui/SubmitButton";
import { getCurrentUser } from "@/lib/supabase-server";
import {
  signUpAction,
  signInWithGoogle,
  signInWithApple,
} from "@/lib/user-auth-actions";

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

            <div className="space-y-2">
              <form action={signInWithGoogle}>
                <input type="hidden" name="next" value={next} />
                <OAuthSubmit
                  pendingLabel="Redirecting to Google…"
                  className="border border-line-strong bg-card text-ink hover:bg-cream-2"
                >
                  <GoogleIcon /> Continue with Google
                </OAuthSubmit>
              </form>
              <form action={signInWithApple}>
                <input type="hidden" name="next" value={next} />
                <OAuthSubmit
                  pendingLabel="Redirecting to Apple…"
                  className="bg-ink text-cream hover:bg-ink/90"
                >
                  <AppleIcon /> Continue with Apple
                </OAuthSubmit>
              </form>
            </div>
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

function AppleIcon() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true" fill="currentColor">
      <path d="M11.624 8.5c-.026-2.49 2.034-3.682 2.128-3.74-1.161-1.697-2.964-1.93-3.6-1.953-1.523-.157-2.985.91-3.762.91-.78 0-1.97-.886-3.241-.86C1.51 2.882.005 3.857-.815 5.295c-1.681 2.91-.428 7.21 1.21 9.573.806 1.158 1.748 2.456 2.985 2.41 1.207-.05 1.66-.78 3.118-.78 1.456 0 1.866.78 3.14.75 1.298-.024 2.118-1.175 2.91-2.338.926-1.345 1.31-2.659 1.328-2.727-.028-.013-2.546-.985-2.572-3.682zm-2.47-6.78c.66-.81 1.108-1.93.985-3.05-.953.04-2.106.642-2.79 1.45-.611.713-1.149 1.857-1.005 2.95 1.064.082 2.146-.54 2.81-1.35z" />
    </svg>
  );
}
