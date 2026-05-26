import { InfoPage } from "@/components/site/InfoPage";
import { MarkdownPage } from "@/components/site/MarkdownPage";

export const dynamic = "force-dynamic";

const fallback = (
  <InfoPage
    eyebrow="Privacy"
    title="Simple public browsing for the MVP."
    intro="Maktabah currently does not require public users to sign up or log in."
    sections={[
      {
        title: "No Public Accounts Required",
        body: "Visitors can browse, search, watch embedded resources, suggest content, and report issues without creating an account.",
      },
      {
        title: "Suggestions and Reports",
        body: "If you submit an optional email with a suggestion or report, it is used only to follow up if clarification is needed.",
      },
      {
        title: "External Platforms",
        body: "Embedded videos are served by their original platforms, such as YouTube, which may process data according to their own policies.",
      },
      {
        title: "Future Updates",
        body: "If accounts, saved content, or email updates are added later, this page should be updated before launch.",
      },
    ]}
  />
);

export default function PrivacyPage() {
  return <MarkdownPage slot="page.privacy" fallback={fallback} />;
}
