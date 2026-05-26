import Link from "next/link";
import { Mail } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";

export const dynamic = "force-dynamic";

export default async function ResetSentPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return (
    <SiteShell>
      <Container className="py-20">
        <div className="max-w-md mx-auto text-center">
          <div className="mx-auto h-14 w-14 rounded-full bg-forest-faint border border-forest/15 grid place-items-center text-forest mb-6">
            <Mail size={24} />
          </div>
          <h1 className="serif text-3xl text-ink font-bold mb-3">Check your inbox</h1>
          <p className="text-sm text-ink-muted leading-relaxed mb-2">
            If an account exists for{" "}
            <span className="text-ink font-semibold">
              {email || "that address"}
            </span>
            , we just sent a link you can use to set a new password.
          </p>
          <p className="text-xs text-ink-faint mb-8">
            The link expires in an hour. Check your spam folder if you don&apos;t see it.
          </p>
          <Link
            href="/signin"
            className="inline-flex h-11 px-5 rounded-md bg-forest text-cream font-semibold items-center justify-center hover:bg-forest-deep"
          >
            Back to sign in
          </Link>
        </div>
      </Container>
    </SiteShell>
  );
}
