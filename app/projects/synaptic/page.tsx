import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

import FloatingParticles from "@/components/FloatingParticles";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site";
import { synapticHero, synapticLinks } from "@/components/data/synapticCaseStudy";
import CaseStudyBody from "./CaseStudyBody";
import { ScrollProgress } from "./CaseStudyChrome";

const title = "Synaptic — a collaborative editor whose AI cites its evidence";
const description =
  "Case study: a real-time collaborative document editor where every AI answer links to the exact passage it came from, and retrieval is permission-scoped at the database level.";
const canonical = "/projects/synaptic";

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
        url: synapticHero.image.src,
        width: 3104,
        height: 1964,
        alt: synapticHero.image.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: siteConfig.twitterHandle,
    images: [synapticHero.image.src],
  },
};

export default function SynapticCaseStudyPage() {
  const canonicalUrl = new URL(canonical, siteConfig.url).toString();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: "Synaptic",
    headline:
      "A collaborative document editor where the AI shows you the exact sentence it got each answer from.",
    description,
    url: canonicalUrl,
    image: new URL(synapticHero.image.src, siteConfig.url).toString(),
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    creator: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    sameAs: [synapticLinks.live, synapticLinks.source],
    keywords:
      "RAG, retrieval-augmented generation, Row Level Security, real-time collaboration, Next.js, Supabase, pgvector, Liveblocks",
  };

  // Lets search results show a breadcrumb trail instead of a bare URL.
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: new URL("/projects", siteConfig.url).toString(),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Synaptic",
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-background">
      <FloatingParticles />

      <Script
        id="ld-synaptic-case-study"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Script
        id="ld-synaptic-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="flex h-20 items-center justify-between px-6 md:px-12 lg:px-24">
          <Link
            href="/#projects"
            className="group/back flex items-center gap-2 font-display text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover/back:-translate-x-0.5"
            />
            Back to work
          </Link>

          <div className="flex items-center gap-5">
            <a
              href={synapticLinks.source}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-display text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
            >
              <Github size={15} />
              <span className="hidden sm:inline">Source</span>
            </a>
            <a
              href={synapticLinks.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group/live flex items-center gap-1 font-display text-sm font-medium tracking-wide text-primary transition-colors hover:text-primary/80"
            >
              Live demo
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
