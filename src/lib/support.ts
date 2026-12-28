// The Support page's gifts. Each one opens a Stripe payment link of its own, so the site
// needs no Stripe key and handles no payment. The links are public addresses.
// Stripe takes a typed amount for one-time gifts only, so there is no monthly "other".

export type Frequency = "once" | "monthly";
export type Amount = "10" | "20" | "50" | "100" | "other";

export const AMOUNTS: Record<Frequency, readonly Amount[]> = {
  once: ["10", "20", "50", "100", "other"],
  monthly: ["10", "20", "50", "100"],
};
export const DEFAULT_AMOUNT: Amount = "20";

/** An amount with no link yet cannot be given: its button says "Coming soon". */
export const GIFT_LINKS: Record<Frequency, Partial<Record<Amount, string>>> = {
  once: {},
  monthly: {},
};

/** Stripe's own page where a monthly giver signs in by email to change or cancel. */
export const MANAGE_GIFT_URL =
  "https://billing.stripe.com/p/login/6oU9AV1OBcPB2Ep3yz3oA00";
