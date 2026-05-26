import { Header } from "./Header";
import { Footer } from "./Footer";
import { fetchSiteContent } from "@/lib/site-content";
import { getCurrentUser, getSupabaseServer } from "@/lib/supabase-server";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const [copy, user] = await Promise.all([fetchSiteContent(), getCurrentUser()]);
  const profile = user
    ? await (await getSupabaseServer())
        .from("profiles")
        .select("display_name")
        .eq("id", user.id)
        .maybeSingle()
    : { data: null };
  const displayName =
    (profile.data?.display_name as string | undefined) ||
    (user?.user_metadata?.display_name as string | undefined) ||
    (user?.user_metadata?.name as string | undefined) ||
    null;
  return (
    <>
      <Header userEmail={user?.email ?? null} displayName={displayName} />
      <main className="flex-1">{children}</main>
      <Footer
        tagline={
          copy["footer.tagline"]?.value ||
          "A curated Islamic knowledge library. Reliable lectures, series, and reminders without the algorithm."
        }
        youtube={copy["footer.social.youtube"]?.value || ""}
        twitter={copy["footer.social.twitter"]?.value || ""}
        instagram={copy["footer.social.instagram"]?.value || ""}
        email={copy["footer.email"]?.value || "info@maktabah.org"}
      />
    </>
  );
}
