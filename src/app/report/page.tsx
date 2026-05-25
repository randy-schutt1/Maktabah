import { InfoPage } from "@/components/site/InfoPage";

export default function ReportPage() {
  return (
    <InfoPage
      eyebrow="Report an Issue"
      title="Help keep the library accurate."
      intro="Reports work best when they are tied to a specific content item."
      sections={[
        {
          title: "From a Content Page",
          body: "Open the lecture or episode that has an issue, then choose Report an issue. That attaches your report to the exact resource.",
        },
        {
          title: "What to Report",
          body: "Broken videos, wrong speakers, wrong topics, duplicate resources, inaccurate descriptions, content concerns, and copyright concerns are all useful reports.",
        },
        {
          title: "Optional Email",
          body: "You can include an email if you want the team to follow up, but it is not required.",
        },
        {
          title: "No Public Debate",
          body: "Reports are for accuracy, suitability, and quality concerns, not public arguments or comment threads.",
        },
      ]}
      action={{ label: "Browse content", href: "/search" }}
    />
  );
}
