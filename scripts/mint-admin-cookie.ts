import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";
const here = path.dirname(fileURLToPath(import.meta.url));
loadEnv({ path: path.resolve(here, "..", ".env.local") });

async function main() {
  const { buildCookieValue, ADMIN_COOKIE } = await import("../src/lib/auth");
  const value = buildCookieValue(process.env.ADMIN_EMAIL!);
  console.log(`${ADMIN_COOKIE}=${value}`);
}
main();
