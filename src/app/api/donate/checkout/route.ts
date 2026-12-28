import { NextResponse } from "next/server";
import Stripe from "stripe";
import { BOT_CHECK_MESSAGE, isLikelyBot } from "@/lib/bot-check";
import { getCurrentUser } from "@/lib/supabase-server";

/**
 * Creates a Stripe Checkout session for a one-time or recurring donation.
 *
 * Body shape:
 *   { amount: number (USD), mode: "payment" | "subscription", email?: string, tier?: string }
 *
 * Required env: STRIPE_SECRET_KEY
 * Optional env: NEXT_PUBLIC_SITE_URL (defaults to the request origin)
 */
export async function POST(req: Request) {
  if (await isLikelyBot()) {
    return NextResponse.json({ error: BOT_CHECK_MESSAGE }, { status: 403 });
  }

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) {
    return NextResponse.json(
      {
        error:
          "Stripe is not configured yet. An admin needs to add STRIPE_SECRET_KEY to the environment before donations can process.",
      },
      { status: 503 }
    );
  }

  let body: {
    amount?: number;
    mode?: "payment" | "subscription";
    email?: string;
    tier?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const amount = Number(body.amount || 0);
  const mode: "payment" | "subscription" =
    body.mode === "subscription" ? "subscription" : "payment";

  if (!Number.isFinite(amount) || amount < 1) {
    return NextResponse.json(
      { error: "Donation amount must be at least $1." },
      { status: 400 }
    );
  }
  if (amount > 5000) {
    return NextResponse.json(
      {
        error:
          "For donations over $5,000, please email info@maktabah.org so we can arrange properly.",
      },
      { status: 400 }
    );
  }

  const stripe = new Stripe(secret);
  const user = await getCurrentUser();
  const donorEmail = body.email || user?.email || undefined;

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ||
    req.headers.get("origin") ||
    "http://localhost:4400";

  const productName =
    mode === "subscription"
      ? body.tier
        ? `Maktabah · ${body.tier} (Monthly)`
        : "Maktabah · Monthly Sadaqah Jariyah"
      : "Maktabah · One-time donation";

  const session = await stripe.checkout.sessions.create({
    mode,
    payment_method_types: ["card"],
    customer_email: donorEmail,
    line_items: [
      {
        price_data: {
          currency: "usd",
          unit_amount: Math.round(amount * 100),
          product_data: {
            name: productName,
            description:
              "Supports the curation, hosting, and ongoing review of Maktabah's library.",
          },
          ...(mode === "subscription"
            ? { recurring: { interval: "month" } }
            : {}),
        },
        quantity: 1,
      },
    ],
    success_url: `${origin}/donate/thank-you?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/donate?canceled=1`,
    metadata: {
      source: "maktabah_donate",
      tier: body.tier || "custom",
      user_id: user?.id || "",
      donor_email: donorEmail || "",
    },
  });

  return NextResponse.json({ url: session.url });
}
