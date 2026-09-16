import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { ArrowLeft } from "lucide-react";

import FloatingParticles from "@/components/FloatingParticles";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site";
import { projects } from "@/components/data/projectsData";
import ProjectsList from "./ProjectsList";

const title = "Projects";
const description =
  "Selected engineering work by Aayush Mohan — production web applications and AI products, with a written case study covering the architecture and the decisions behind each build.";
const canonical = "/projects";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    type: "website",
    url: canonical,
    title: `${title} | ${siteConfig.name}`,
    description,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [
      {
        url: siteConfig.ogImagePath,
        width: 1200,
        height: 630,
        alt: `${title} | ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.name}`,
    description,
    creator: siteConfig.twitterHandle,
    images: [siteConfig.ogImagePath],
  },
};

export default function ProjectsPage() {
  const canonicalUrl = new URL(canonical, siteConfig.url).toString();

  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Projects", item: canonicalUrl },
    ],
  };

  const jsonLdList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Selected work",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      description: p.description,
      url: p.caseStudy
        ? new URL(p.caseStudy, siteConfig.url).toString()
        : p.live,
    })),
  };

  return (
    <div className="relative min-h-screen bg-background">
      <FloatingParticles />

      <Script
        id="ld-projects-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <Script
        id="ld-projects-list"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdList) }}
      />

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="flex h-20 items-center justify-between px-6 md:px-12 lg:px-24">
          <Link
            href="/"
            className="group/back flex items-center gap-2 font-display text-sm tracking-wide text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover/back:-translate-x-0.5"
            />
            Back to home
          </Link>
          <Link
            href="/#contact"
            className="font-display text-sm font-medium tracking-wide text-primary transition-colors hover:text-primary/80"
          >
            Get in touch
          </Link>
        </div>
      </header>

      <main className="relative z-10 px-6 pb-20 pt-32 md:px-12 md:pb-28 md:pt-40 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <p className="label-caps mb-4">Projects</p>
          <h1
            className="heading-lg max-w-3xl"
            style={{ color: "hsl(var(--text-primary))" }}
          >
            Selected <span className="text-gradient-gold">work</span>.
          </h1>
          <p className="body-lg mt-6 max-w-2xl">{description}</p>

          <div className="mt-14 md:mt-20">
            <ProjectsList />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
