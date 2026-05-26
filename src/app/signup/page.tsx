import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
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
                <Input name="display_name" type="text" placeholder="Brother / Sister / how to address you" />
              </Field>
              <Field label="Email">
                <Input name="email" type="email" required placeholder="you@example.com" />
              </Field>
              <Field label="Password">
                <Input name="password" type="password" required minLength={8} placeholder="At least 8 characters" />
              </Field>
              {error && (
                <div className="rounded-md bg-rose-50 border border-rose-200/60 text-rose-700 text-xs font-medium p-3">
                  {error}
                </div>
              )}
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Create account
              </Button>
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
                <button
                  type="submit"
                  className="w-full h-11 rounded-md border border-line-strong bg-card text-ink font-semibold text-sm hover:bg-cream-2 flex items-center justify-center gap-2"
                >
                  <span className="font-bold text-[15px]">G</span> Continue with Google
                </button>
              </form>
              <form action={signInWithApple}>
                <input type="hidden" name="next" value={next} />
                <button
                  type="submit"
                  className="w-full h-11 rounded-md bg-ink text-cream font-semibold text-sm hover:bg-ink/90 flex items-center justify-center gap-2"
                >
                  <span className="text-[15px]"></span> Continue with Apple
                </button>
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
