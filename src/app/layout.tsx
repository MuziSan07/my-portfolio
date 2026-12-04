import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { personJsonLd, serviceJsonLd, websiteJsonLd } from "@/lib/jsonld";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

const title = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: `${site.tagline} ${site.proof.upworkBadge}. FastAPI, Next.js, Claude and local LLMs. Fixed-price projects from $${site.pricing.projectFloorUsd.toLocaleString()}.`,
  keywords: [...site.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title,
    description: site.tagline,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: site.tagline },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <JsonLd data={websiteJsonLd()} />
        <JsonLd data={personJsonLd()} />
        <JsonLd data={serviceJsonLd()} />
        <Nav />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
