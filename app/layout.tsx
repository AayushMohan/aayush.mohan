import type { Metadata } from "next";
import { Inter, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import Script from "next/script";
import Clarity from "@/components/Clarity";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | " + siteConfig.name,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: siteConfig.locale,
    images: [
      {
        url: siteConfig.ogImagePath,
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: siteConfig.twitterHandle,
    images: [siteConfig.ogImagePath],
  },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
  },
  // Optional. When unset, no verification meta tag is emitted at all.
  // Read server-side while building `metadata`, so these deliberately have no
  // NEXT_PUBLIC_ prefix — that would inline them into the client bundle for
  // no reason.
  //   GOOGLE_SITE_VERIFICATION: Search Console > Add property > URL prefix >
  //     "HTML tag" > copy the `content="..."` value (not the whole tag).
  //   BING_SITE_VERIFICATION:   Bing Webmaster Tools > Add site > "Meta tag".
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const clarityProjectId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;

  const personId = `${siteConfig.url}/#person`;

  const jsonLdPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    // The page headline reads "Aayush"; these tell search engines that the
    // short form and the full name are one entity, so the name does not need
    // to be spelled out in the visible heading.
    givenName: "Aayush",
    familyName: "Mohan",
    alternateName: "Aayush",
    description: siteConfig.description,
    url: siteConfig.url,
    image: new URL(siteConfig.ogImagePath, siteConfig.url).toString(),
    jobTitle: "Full-Stack Developer & AI Engineer",
    // Must be the exact canonical profile URLs — these are what search engines
    // use to reconcile this page with the real person.
    sameAs: [
      "https://github.com/AayushMohan",
      "https://www.linkedin.com/in/aayushmohan/",
      "https://x.com/AayushMohan",
      "https://www.instagram.com/aayush.mohan/",
      "https://medium.com/@aayushmohan",
    ],
  };

  const jsonLdWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "en",
    // Bind the site to the person entity above rather than leaving two
    // unconnected nodes.
    publisher: { "@id": personId },
    about: { "@id": personId },
  };

  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} antialiased`}
      >
        <Clarity projectId={clarityProjectId} />
        <Script
          id="ld-person"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
        />
        <Script
          id="ld-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
        />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
