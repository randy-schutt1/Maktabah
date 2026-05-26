import { InfoPage } from "@/components/site/InfoPage";
import { MarkdownPage } from "@/components/site/MarkdownPage";

export const dynamic = "force-dynamic";

const fallback = (
  <InfoPage
    eyebrow="About Maktabah"
    title="Islamic knowledge without the algorithm."
    intro="Maktabah is a curated discovery layer for Islamic lectures, series, reminders, and learning resources from external platforms."
    sections={[
      {
        title: "What We Do",
        body: "We organize publicly available Islamic content by topic, speaker, level, and series so learners can find beneficial resources without relying on entertainment-driven feeds.",
      },
      {
        title: "What We Do Not Do",
        body: "Maktabah does not issue fatwas, replace qualified scholarship, host public debates, or treat popularity as proof of benefit.",
      },
      {
        title: "Current Stage",
        body: "This MVP focuses on search, browsing, embedded viewing, suggestions, and admin curation. Accounts and saved learning history can come later.",
      },
      {
        title: "Amanah First",
        body: "The platform is designed around careful sourcing, clear attribution, and human review before publication.",
      },
    ]}
    action={{ label: "Browse the library", href: "/search" }}
  />
);

export default function AboutPage() {
  return <MarkdownPage slot="page.about" fallback={fallback} />;
}
