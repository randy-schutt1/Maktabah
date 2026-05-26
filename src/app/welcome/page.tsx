import Link from "next/link";
import { redirect } from "next/navigation";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { Logo } from "@/components/ui/Logo";
import { getCurrentUser } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function WelcomePage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const user = await getCurrentUser();
  const { next: rawNext } = await searchParams;
  const next = rawNext || "/";

  if (!user) {
    redirect(`/signin?next=${encodeURIComponent(next)}`);
  }

  const displayName =
    (user.user_metadata?.display_name as string | undefined) ||
    (user.user_metadata?.name as string | undefined) ||
    user.email?.split("@")[0] ||
    "friend";

  return (
    <SiteShell>
      <Container className="py-24">
        <div className="max-w-lg mx-auto text-center">
          <div className="flex justify-center mb-8">
            <Logo />
          </div>

          <div className="rounded-2xl border border-line bg-card p-10 shadow-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-4">
              As-salāmu ʿalaykum
            </p>
            <h1 className="serif text-4xl text-ink font-bold mb-4 leading-tight">
              Welcome to Maktabah,
              <br />
              <span className="text-forest">{displayName}</span>
            </h1>
            <p className="text-sm text-ink-muted leading-relaxed max-w-md mx-auto mb-8">
              Your account is confirmed. You can now save your spot in lectures,
              bookmark anything that benefits you, and contribute back to the
              library.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href={next}
                className="inline-flex h-12 px-6 rounded-md bg-forest text-cream font-semibold items-center justify-center hover:bg-forest-deep"
              >
                Start exploring
              </Link>
              <Link
                href="/profile"
                className="inline-flex h-12 px-6 rounded-md border border-line-strong bg-card text-ink font-semibold items-center justify-center hover:bg-cream-2"
              >
                Set up your profile
              </Link>
            </div>
          </div>

          <p className="text-[11px] text-ink-faint mt-6">
            Jazāk Allāh khayran for joining us.
          </p>
        </div>
      </Container>
    </SiteShell>
  );
}
