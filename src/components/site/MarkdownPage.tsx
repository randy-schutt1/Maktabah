import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { SiteShell } from "@/components/site/SiteShell";
import { Container } from "@/components/site/Container";
import { fetchSiteContent } from "@/lib/site-content";

/**
 * Renders markdown stored in the site_content table. If the slot is empty
 * or missing, falls back to the children (typically the original static page).
 */
export async function MarkdownPage({
  slot,
  fallback,
}: {
  slot: string;
  fallback: React.ReactNode;
}) {
  const copy = await fetchSiteContent();
  const raw = copy[slot]?.value?.trim();
  if (!raw) return <>{fallback}</>;

  return (
    <SiteShell>
      <Container className="py-12 md:py-16">
        <article className="max-w-3xl mx-auto text-ink leading-relaxed [&_h1]:serif [&_h1]:text-4xl [&_h1]:md:text-5xl [&_h1]:leading-tight [&_h1]:mb-6 [&_h1]:text-ink [&_h2]:serif [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-ink [&_h3]:font-semibold [&_h3]:text-lg [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:text-ink-muted [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ul]:text-ink-muted [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4 [&_ol]:text-ink-muted [&_li]:mb-1 [&_a]:text-forest [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-forest-deep [&_strong]:font-semibold [&_strong]:text-ink [&_code]:bg-cream-2 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{raw}</ReactMarkdown>
        </article>
      </Container>
    </SiteShell>
  );
}
