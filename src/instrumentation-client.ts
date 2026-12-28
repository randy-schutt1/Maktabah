import { initBotId } from "botid/client/core";
import { BOT_PROTECTED_ROUTES } from "@/lib/bot-protected-routes";

const plainFetch = window.fetch;
initBotId({ protect: BOT_PROTECTED_ROUTES });
const checkedFetch = window.fetch;

// When BotID's script can't load (an ad blocker, a flaky connection), its fetch
// rejects with the script's error event before anything is sent, and the form
// would crash. Send the request without the check instead: the server then
// answers with a message asking the visitor to refresh and try again.
window.fetch = async (input, init) => {
  try {
    return await checkedFetch(input, init);
  } catch (error) {
    if (error instanceof Event) return plainFetch(input, init);
    throw error;
  }
};
