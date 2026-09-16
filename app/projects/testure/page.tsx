import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import FloatingParticles from "@/components/FloatingParticles";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site";
import { testureLinks } from "@/components/data/testureCaseStudy";
import CaseStudyBody from "./CaseStudyBody";
import { ScrollProgress } from "../synaptic/CaseStudyChrome";

const title = "Testure Industries — export website, CMS and SEO for a lab-equipment manufacturer";
const description =
  "Case study: brand, website, Sanity CMS and SEO for the export division of a Delhi lab-equipment manufacturer founded in 1978. Enquiries from India and overseas within a month of launch, with no paid advertising.";
const canonical = "/projects/testure";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    type: "article",
    url: canonical,
    title,
    description,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [
      {
        url: "/assets/testure-home.jpeg",
        width: 2400,
        height: 1583,
        alt: "The Testure Industries homepage, showing the headline \u201cPrecision instruments, refined for the bench.\u201d above a studio photograph of its laboratory equipment.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: siteConfig.twitterHandle,
    images: ["/assets/testure-home.jpeg"],
  },
};

export default function TestureCaseStudyPage() {
  const canonicalUrl = new URL(canonical, siteConfig.url).toString();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: "Testure Industries",
    headline:
      "Bringing a laboratory equipment manufacturer trusted since 1978 to laboratories around the world.",
    description,
    url: canonicalUrl,
    image: new URL("/assets/testure-home.jpeg", siteConfig.url).toString(),
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    creator: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    about: "Client web development, brand strategy, CMS architecture and SEO",
    keywords:
      "client work, Next.js, Sanity CMS, GROQ, ISR, technical SEO, export manufacturing, laboratory equipment",
  };

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: new URL("/projects", siteConfig.url).toString(),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Testure Industries",
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-background">
      <FloatingParticles />

      <Script
        id="ld-testure-case-study"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Script
        id="ld-testure-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      {/* Client work: no source link anywhere on this page. */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="flex h-20 items-center justify-between px-6 md:px-12 lg:px-24">
          <Link
            href="/projects"
            className="group/back flex items-center gap-2 font-display text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover/back:-translate-x-0.5"
            />
            Back to work
          </Link>

          <div className="flex items-center gap-5">
            <Link
              href={testureLinks.contact}
              className="hidden font-display text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary sm:inline"
            >
              Get in touch
            </Link>
            <a
              href={testureLinks.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group/live flex items-center gap-1 font-display text-sm font-medium tracking-wide text-primary transition-colors hover:text-primary/80"
            >
              Live site
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
        <ScrollProgress />
      </header>

      <main className="relative z-10">
        <CaseStudyBody />
      </main>

      <Footer />
    </div>
  );
}
