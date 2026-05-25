import { InfoPage } from "@/components/site/InfoPage";

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Terms"
      title="Use Maktabah with care and respect."
      intro="These lightweight MVP terms clarify how the public library should be used while the platform is being built."
      sections={[
        {
          title: "Permitted Use",
          body: "Use the platform to discover, browse, and watch curated Islamic educational resources for personal learning.",
        },
        {
          title: "External Rights",
          body: "Original publishers retain rights to their videos and materials. Maktabah links to or embeds external resources rather than hosting them natively.",
        },
        {
          title: "No Misuse",
          body: "Do not submit spam, misleading links, abusive reports, or content that conflicts with the platform’s purpose.",
        },
        {
          title: "MVP Status",
          body: "Features and metadata may change as the library is reviewed, improved, and prepared for wider use.",
        },
      ]}
    />
  );
}
