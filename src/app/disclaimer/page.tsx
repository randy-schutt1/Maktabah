import { InfoPage } from "@/components/site/InfoPage";
import { MarkdownPage } from "@/components/site/MarkdownPage";

export const dynamic = "force-dynamic";

const fallback = (
  <InfoPage
    eyebrow="Disclaimer"
    title="A discovery platform, not a religious authority."
    intro="Maktabah organizes access to external Islamic resources. It does not replace qualified scholarship or issue religious rulings."
    sections={[
      {
        title: "External Content",
        body: "Videos and resources are hosted by third-party platforms or original publishers. Maktabah provides organization, context, and links.",
      },
      {
        title: "Learning Context",
        body: "Learners should consult qualified scholars, teachers, and trusted local institutions for personal religious questions.",
      },
      {
        title: "Metadata",
        body: "Titles, descriptions, topics, levels, and speakers are curated metadata and may be corrected over time.",
      },
      {
        title: "Report Concerns",
        body: "If a resource is mislabeled, broken, unsuitable, or needs correction, use the report option on the content page.",
      },
    ]}
    action={{ label: "Search content", href: "/search" }}
  />
);

export default function DisclaimerPage() {
  return <MarkdownPage slot="page.disclaimer" fallback={fallback} />;
}
