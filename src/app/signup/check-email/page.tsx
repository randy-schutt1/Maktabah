import Link from "next/link";
import { Mail } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";

export const dynamic = "force-dynamic";

export default async function CheckEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; next?: string }>;
}) {
  const { email, next } = await searchParams;

  return (
    <SiteShell>
      <Container className="py-20">
        <div className="max-w-md mx-auto text-center">
          <div className="mx-auto h-14 w-14 rounded-full bg-forest-faint border border-forest/15 grid place-items-center text-forest mb-6">
            <Mail size={24} />
          </div>
          <h1 className="serif text-3xl text-ink font-bold mb-3">
            One last step — check your inbox
          </h1>
          <p className="text-sm text-ink-muted leading-relaxed mb-2">
            We just sent a confirmation link to{" "}
            <span className="text-ink font-semibold">
              {email || "your email"}
            </span>
            . Click it to finish creating your Maktabah account.
          </p>
          <p className="text-xs text-ink-faint mb-8">
            Can&apos;t find it? Check your spam folder, or look for an email from
            the Maktabah team.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={`/signin${next ? `?next=${encodeURIComponent(next)}` : ""}`}
              className="inline-flex h-11 px-5 rounded-md bg-forest text-cream font-semibold items-center justify-center hover:bg-forest-deep"
            >
              I&apos;ve confirmed — sign me in
            </Link>
            <Link
              href="/"
              className="inline-flex h-11 px-5 rounded-md border border-line-strong bg-card text-ink font-semibold items-center justify-center hover:bg-cream-2"
            >
              Back to home
            </Link>
          </div>

          <p className="text-[11px] text-ink-faint mt-10 max-w-sm mx-auto">
            The link is good for 24 hours. If it expires, you can sign in
            anyway and we&apos;ll send a fresh confirmation.
          </p>
        </div>
      </Container>
    </SiteShell>
  );
}
