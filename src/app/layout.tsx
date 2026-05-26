import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://1maktabah.org"),
  title: "Maktabah — Knowledge. Curated. Trusted.",
  description:
    "Find Islamic knowledge without the algorithm. A curated library of trusted lectures, series, and reminders organized by topic, speaker, and level.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Maktabah — Knowledge. Curated. Trusted.",
    description:
      "Find Islamic knowledge without the algorithm. A curated library of trusted lectures, series, and reminders organized by topic, speaker, and level.",
    url: "https://1maktabah.org",
    siteName: "Maktabah",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Maktabah — Knowledge. Curated. Trusted.",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maktabah — Knowledge. Curated. Trusted.",
    description:
      "Find Islamic knowledge without the algorithm. A curated library of trusted lectures, series, and reminders organized by topic, speaker, and level.",
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink font-sans flex flex-col">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
