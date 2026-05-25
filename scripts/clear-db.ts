import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const sb = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
});

async function main() {
  console.log("--- Clearing Legacy Content Tables ---");

  console.log("Clearing content_view_events...");
  await sb.from("content_view_events").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  console.log("Clearing content_flags...");
  await sb.from("content_flags").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  console.log("Clearing content_items...");
  await sb.from("content_items").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  console.log("Clearing series...");
  await sb.from("series").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  console.log("Clearing speakers...");
  await sb.from("speakers").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  console.log("Clearing institutions...");
  await sb.from("institutions").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  console.log("Clearing topics...");
  await sb.from("topics").delete().neq("id", "00000000-0000-0000-0000-000000000000");

  console.log("✓ Database content tables cleared successfully.");
}

main().catch(console.error);
