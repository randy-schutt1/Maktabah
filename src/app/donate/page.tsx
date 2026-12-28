import type { Metadata } from "next";
import { SiteShell } from "@/components/site/SiteShell";
import { DonateClient } from "./DonateClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Support Maktabah",
  description:
    "Maktabah is free, with no ads. Help pay to keep it online and make it better.",
};

export default function DonatePage() {
  return (
    <SiteShell>
      <DonateClient />
    </SiteShell>
  );
}
