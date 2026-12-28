import "server-only";
import { checkBotId } from "botid/server";

export const BOT_CHECK_MESSAGE =
  "We couldn't confirm this request came from a person. Please refresh the page and try again.";

/**
 * True when Vercel BotID classifies the current request as automated.
 *
 * The caller's path must be listed in `BOT_PROTECTED_ROUTES`. If the check
 * itself fails (BotID is down, or we are not running on Vercel) the request is
 * let through: an outage there must not lock everyone out of signing in.
 */
export async function isLikelyBot(): Promise<boolean> {
  try {
    const { isBot } = await checkBotId({
      advancedOptions: { checkLevel: "basic" },
    });
    return isBot;
  } catch (error) {
    console.error("BotID check failed, letting the request through:", error);
    return false;
  }
}
