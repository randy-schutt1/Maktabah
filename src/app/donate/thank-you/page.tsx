import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { MANAGE_GIFT_URL } from "@/lib/support";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

export default function ThankYouPage() {
  return (
    <SiteShell>
      <Container className="max-w-xl py-20 text-center">
        <div className="h-14 w-14 rounded-full bg-forest-faint text-forest grid place-items-center mx-auto mb-5" aria-hidden="true">
          <Heart size={24} />
        </div>
        <h1 className="serif text-4xl md:text-5xl font-bold text-forest leading-tight mb-4">
          JazakAllahu khayran
        </h1>
        <p className="text-ink-muted leading-relaxed mb-8">
          Thank you for supporting Maktabah. Your gift helps keep it online,
          free and without ads. If you chose a monthly gift, you can{" "}
          <a
            href={MANAGE_GIFT_URL}
            target="_blank"
            rel="noreferrer"
            className="text-forest font-medium underline underline-offset-4"
          >
            change or cancel it
          </a>{" "}
          at any time.
        </p>
        <Link
          href="/topics"
          className="inline-flex items-center h-11 px-6 rounded-lg bg-forest text-cream font-semibold hover:bg-forest-deep transition"
        >
          Keep learning
        </Link>
      </Container>
    </SiteShell>
  );
}
