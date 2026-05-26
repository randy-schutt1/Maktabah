import Link from "next/link";
import { CheckCircle2, Heart, Home as HomeIcon } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";

export const dynamic = "force-dynamic";

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  return (
    <SiteShell>
      <Container className="py-20">
        <div className="max-w-xl mx-auto rounded-2xl border border-forest/30 bg-gradient-to-b from-emerald-50/40 to-card p-10 text-center shadow-lg">
          <div className="h-20 w-20 grid place-items-center mx-auto rounded-full bg-forest text-cream mb-6 shadow-md ring-4 ring-forest/10">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="serif text-4xl font-bold text-forest leading-snug mb-3">
            JazakAllahu khayran
          </h1>
          <p className="text-ink-muted text-base leading-relaxed max-w-md mx-auto mb-6">
            Your contribution has been received. May Allah ﷻ accept it and make
            it sadaqah jariyah for you. A receipt has been emailed by Stripe.
          </p>
          {session_id && (
            <p className="text-[11px] text-ink-faint mb-8 font-mono break-all">
              Reference: {session_id}
            </p>
          )}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-forest text-cream font-semibold text-sm hover:bg-forest-deep transition"
            >
              <HomeIcon size={14} /> Return home
            </Link>
            <Link
              href="/topics"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-line bg-card text-ink font-semibold text-sm hover:bg-cream-2 transition"
            >
              <Heart size={14} /> Keep learning
            </Link>
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}
