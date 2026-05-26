import { InfoPage } from "@/components/site/InfoPage";
import { MarkdownPage } from "@/components/site/MarkdownPage";

export const dynamic = "force-dynamic";

const fallback = (
  <InfoPage
    eyebrow="Contact"
    title="Reach the Maktabah team."
    intro="For now, the best way to help is to suggest useful resources or report issues from the relevant content page."
    sections={[
      {
        title: "Suggest Resources",
        body: "Use the suggestion form to recommend lectures, series, channels, or resources that should be reviewed for the library.",
      },
      {
        title: "Report Issues",
        body: "On each content page, use Report an issue for broken links, wrong speakers, wrong topics, duplicate resources, or other concerns.",
      },
      {
        title: "General Contact",
        body: "A dedicated contact channel can be added before public launch. Until then, keep feedback tied to suggestions and reports.",
      },
      {
        title: "Admin Access",
        body: "The admin area is intentionally separate from the public navigation while the MVP has no public account system.",
      },
    ]}
    action={{ label: "Send feedback", href: "/feedback" }}
  />
);

export default function ContactPage() {
  return <MarkdownPage slot="page.contact" fallback={fallback} />;
}
