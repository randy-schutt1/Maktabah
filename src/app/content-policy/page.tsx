import { InfoPage } from "@/components/site/InfoPage";
import { MarkdownPage } from "@/components/site/MarkdownPage";

export const dynamic = "force-dynamic";

const fallback = (
  <InfoPage
    eyebrow="Content Policy"
    title="Curated, reviewed, and clearly sourced."
    intro="Maktabah is built to help Muslims reach beneficial knowledge with clarity and restraint."
    sections={[
      {
        title: "Eligible Content",
        body: "Lectures, khutbahs, courses, series episodes, reminders, Q&A sessions, podcasts, children's content, Arabic lessons, Qur'an, tafsir, fiqh, seerah, tazkiyah, family, and finance resources may be included.",
      },
      {
        title: "Preferred Sources",
        body: "We prefer official speaker channels, masjid channels, institution channels, publisher sites, and public archives with clear attribution.",
      },
      {
        title: "Review Before Publication",
        body: "Suggestions and imports should be reviewed before public listing. The platform should not auto-publish user submissions.",
      },
      {
        title: "No Engagement Feed",
        body: "Maktabah avoids comments, popularity rankings, debate threads, autoplay traps, and algorithmic entertainment recommendations.",
      },
    ]}
    action={{ label: "Suggest a resource", href: "/feedback?type=resource" }}
  />
);

export default function ContentPolicyPage() {
  return <MarkdownPage slot="page.content_policy" fallback={fallback} />;
}
