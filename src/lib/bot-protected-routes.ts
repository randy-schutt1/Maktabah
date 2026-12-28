/**
 * Pages and API routes whose POST requests carry a BotID check.
 *
 * The browser only attaches BotID's headers to the paths listed here, and
 * `isLikelyBot()` treats a request without them as a bot. So any action or
 * route that calls `isLikelyBot()` must have its path in this list, or every
 * real visitor is turned away. Server actions post to the page they are on.
 */
export const BOT_PROTECTED_ROUTES = [
  "/signin",
  "/signup",
  "/forgot-password",
  "/admin/login",
  "/api/donate/checkout",
].map((path) => ({
  path,
  method: "POST",
  // The free level. "deepAnalysis" is billed per check.
  advancedOptions: { checkLevel: "basic" as const },
}));
