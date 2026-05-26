"use client";

import { useState } from "react";
import { Heart, ShieldCheck, Award, Users, BookOpen, CheckCircle, Gift } from "lucide-react";
import { Container } from "@/components/site/Container";

const TIERS = [
  {
    name: "Sadaqah Jariyah",
    price: "$10",
    period: "month",
    description: "Support ongoing library hosting and essential curation efforts. A beautiful constant source of reward.",
    features: [
      "Funds standard hosting fees",
      "Keeps the platform 100% ad-free",
      "Supports core content review",
    ],
    highlight: false,
  },
  {
    name: "Knowledge Sponsor",
    price: "$25",
    period: "month",
    description: "Help fund translation checks, scholarly reviews, and advanced indexing for complex courses.",
    features: [
      "Directly funds translation checks",
      "Accelerates topic indexing",
      "100% goes to scholarly review",
      "Exclusive updates from the curation team",
    ],
    highlight: true,
  },
  {
    name: "Library Patron",
    price: "$50",
    period: "month",
    description: "Partner with us at a strategic level to enable features like interactive vocabulary builders and Q&A tools.",
    features: [
      "Supports major feature development",
      "Enables advanced courses",
      "Helps distribute free printed guides for reverts",
    ],
    highlight: false,
  },
];

// Monthly price mapped to each tier (USD).
const TIER_AMOUNTS: Record<string, number> = {
  "Sadaqah Jariyah": 10,
  "Knowledge Sponsor": 25,
  "Library Patron": 50,
};

export function DonateClient({ initialEmail = "" }: { initialEmail?: string }) {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState(initialEmail);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email) {
      setError("Please add your email so Stripe can send a receipt.");
      return;
    }
    const tierAmount = selectedTier ? TIER_AMOUNTS[selectedTier] : 0;
    const amount = tierAmount || Number(customAmount);
    if (!amount || amount < 1) {
      setError("Please pick a tier or enter a custom amount (minimum $1).");
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/donate/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          mode: selectedTier ? "subscription" : "payment",
          email,
          tier: selectedTier || undefined,
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error || "Could not start checkout. Please try again.");
        setIsSubmitting(false);
        return;
      }
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div className="relative overflow-hidden bg-gradient-to-b from-cream via-cream to-paper/20 border-b border-line py-16">
        <Container className="max-w-6xl">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-faint text-forest text-xs font-semibold uppercase tracking-wider mb-4 ring-1 ring-forest/10">
              <Gift size={12} /> Sadaqah Jariyah
            </div>
            <h1 className="serif text-4xl md:text-5xl text-forest font-bold leading-tight mb-4">
              Support Beneficial Knowledge
            </h1>
            <p className="text-ink-muted text-base md:text-lg leading-relaxed font-medium">
              Maktabah is a 100% free, ad-free platform dedicated to helping reverts and lifelong learners discover clean, authentic Islamic knowledge. Partner with us to sustain this legacy.
            </p>
          </div>

          {isSuccess ? (
            <div className="max-w-xl mx-auto rounded-2xl bg-card border border-line p-8 md:p-10 text-center shadow-lg animate-fade-in">
              <div className="h-16 w-16 rounded-full bg-forest-faint text-forest grid place-items-center mx-auto mb-6 ring-4 ring-forest-faint">
                <CheckCircle size={32} />
              </div>
              <h2 className="serif text-3xl font-bold text-forest mb-3">
                Jazakum Allahu Khayran!
              </h2>
              <p className="text-ink-muted leading-relaxed mb-6 font-medium">
                May Allah bless your generosity and accept this as a heavy weight on your scale of good deeds. Your support directly sustains the discovery of beneficial knowledge for thousands around the globe.
              </p>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setSelectedTier(null);
                  setCustomAmount("");
                  setEmail("");
                }}
                className="h-11 px-6 rounded-md bg-forest text-cream font-semibold text-sm hover:bg-forest-deep transition shadow"
              >
                Make another support contribution
              </button>
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-[1fr_400px] items-start">
              {/* Left Column: Tiers */}
              <div className="grid gap-6 md:grid-cols-3">
                {TIERS.map((tier) => (
                  <div
                    key={tier.name}
                    className={`relative rounded-2xl bg-card border overflow-hidden p-6 flex flex-col justify-between transition-all ${
                      tier.highlight
                        ? "border-forest ring-1 ring-forest shadow-md scale-[1.02]"
                        : "border-line hover:border-forest/20 shadow-sm"
                    }`}
                  >
                    {tier.highlight && (
                      <div className="absolute top-0 right-0 bg-forest text-cream text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl shadow-sm">
                        Most Popular
                      </div>
                    )}
                    <div>
                      <h3 className="serif text-lg font-bold text-forest mb-1">
                        {tier.name}
                      </h3>
                      <p className="text-xs text-ink-faint font-semibold uppercase tracking-wider mb-4">
                        Monthly Support
                      </p>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="serif text-4xl font-bold text-ink">
                          {tier.price}
                        </span>
                        <span className="text-xs text-ink-muted font-medium">
                          /{tier.period}
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted leading-relaxed mb-6 font-medium">
                        {tier.description}
                      </p>
                    </div>

                    <div>
                      <ul className="space-y-3 mb-6">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs text-ink">
                            <span className="h-1.5 w-1.5 rounded-full bg-forest mt-1.5 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        onClick={() => {
                          setSelectedTier(tier.name);
                          setCustomAmount("");
                        }}
                        className={`w-full h-10 rounded-md font-semibold text-xs transition active:scale-[0.98] ${
                          selectedTier === tier.name
                            ? "bg-forest text-cream"
                            : "bg-paper border border-line-strong text-ink hover:bg-forest/5"
                        }`}
                      >
                        Select Tier
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column: Checkout Form */}
              <div className="rounded-2xl border border-line bg-card p-6 md:p-8 shadow-md">
                <h3 className="serif text-xl font-bold text-forest mb-4">
                  Complete Contribution
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">
                      Custom Amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint font-bold">$</span>
                      <input
                        type="number"
                        placeholder="One-time contribution"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedTier(null);
                        }}
                        className="w-full h-11 pl-8 pr-4 rounded-md border border-line text-sm bg-paper focus:border-forest focus:outline-none font-semibold"
                      />
                    </div>
                  </div>

                  {selectedTier && (
                    <div className="rounded-lg bg-forest-faint text-forest p-3.5 border border-forest/15 text-xs font-medium">
                      Selected: <span className="font-bold">{selectedTier}</span> Monthly Tier
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-11 px-4 rounded-md border border-line text-sm bg-paper focus:border-forest focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="rounded-md bg-rose-50 border border-rose-200/60 text-rose-700 text-xs font-medium p-3">
                      {error}
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting || (!selectedTier && !customAmount)}
                      className="w-full h-11 bg-forest hover:bg-forest-deep text-cream font-bold text-sm rounded-md transition shadow active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? "Redirecting to Stripe..." : selectedTier ? `Donate ${`$${TIER_AMOUNTS[selectedTier]}`}/month` : customAmount ? `Donate $${customAmount}` : "Complete Sadaqah"}
                    </button>
                    <p className="mt-2 text-[10px] text-ink-faint text-center">
                      Secure checkout powered by Stripe. You&apos;ll be redirected to complete payment.
                    </p>
                  </div>
                </form>

                {/* Trust Badges */}
                <div className="mt-8 border-t border-line/60 pt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <ShieldCheck size={18} className="text-forest" />
                    <div>
                      <h4 className="text-xs font-bold text-ink leading-tight">
                        Safe & Secure Sadaqah
                      </h4>
                      <p className="text-[10px] text-ink-faint leading-normal font-medium mt-0.5">
                        Contributions are securely encrypted. We do not store financial details.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award size={18} className="text-forest" />
                    <div>
                      <h4 className="text-xs font-bold text-ink leading-tight">
                        Direct Impact
                      </h4>
                      <p className="text-[10px] text-ink-faint leading-normal font-medium mt-0.5">
                        100% of all contributions go directly toward covering hosting, scholarly content review, and platform tools.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Social Proof */}
          <div className="mt-20 border-t border-line/60 pt-16">
            <h3 className="serif text-2xl font-bold text-forest text-center mb-10">
              Why Curation & Sustenance Matters
            </h3>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-forest-faint text-forest grid place-items-center flex-shrink-0">
                  <Users size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink mb-1">Empowering Reverts</h4>
                  <p className="text-xs text-ink-muted leading-relaxed font-medium">
                    New converts face massive changes. Providing structured, authentic guides (such as our 20-step Salah journey) enables them to adopt practice gracefully.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-forest-faint text-forest grid place-items-center flex-shrink-0">
                  <BookOpen size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink mb-1">Scholarly Authenticity</h4>
                  <p className="text-xs text-ink-muted leading-relaxed font-medium">
                    Not all internet links are reliable. Supporting Maktabah funds direct content screening and translation checks to maintain high quality.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-forest-faint text-forest grid place-items-center flex-shrink-0">
                  <Heart size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink mb-1">100% Free & Ad-Free</h4>
                  <p className="text-xs text-ink-muted leading-relaxed font-medium">
                    We believe sacred knowledge should never be gatekept by paywalls or tainted by intrusive advertisements. Your support preserves this sanctuary.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
