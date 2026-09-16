import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getMediumArticles } from "@/lib/medium";
import { projects } from "@/components/data/projectsData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const base = siteConfig.url.replace(/\/$/, "");
 const abs = (path: string) => `${base}${path}`;

 let articles: Awaited<ReturnType<typeof getMediumArticles>> = [];
 try {
  articles = await getMediumArticles("aayushmohan");
 } catch {
  // If Medium is temporarily unavailable, still serve a valid sitemap.
  articles = [];
 }

 // Declaring images here is what gets them into Google Images — they are not
 // discovered from <img> tags alone when those are lazy-loaded or rewritten
 // through the image optimizer.
 const blogPosts: MetadataRoute.Sitemap = articles.map((a) => ({
  url: `${base}/blog/${a.slug}`,
  lastModified: new Date(a.publishedAt),
  changeFrequency: "monthly",
  priority: 0.7,
  ...(a.imageUrl ? { images: [a.imageUrl] } : {}),
 }));

 return [
  {
   url: `${base}/`,
   lastModified: new Date(),
   changeFrequency: "weekly",
   priority: 1,
   images: [
    abs("/images/AayushMohan.jpg"),
    ...projects.map((p) => abs(p.image)),
   ],
  },
  {
   url: `${base}/blog`,
   lastModified: new Date(),
   changeFrequency: "weekly",
   priority: 0.8,
  },
  {
   url: `${base}/projects`,
   lastModified: new Date(),
   changeFrequency: "monthly",
   priority: 0.9,
   images: projects.map((p) => abs(p.image)),
  },
  {
   url: `${base}/projects/testure`,
   lastModified: new Date(),
   changeFrequency: "monthly",
   priority: 0.9,
   images: [
    abs("/assets/testure-global.jpeg"),
    abs("/assets/testure-product.jpeg"),
   ],
  },
  {
   url: `${base}/projects/synaptic`,
   lastModified: new Date(),
   changeFrequency: "monthly",
   priority: 0.9,
   images: [
    abs("/assets/synaptic-preview.jpeg"),
    abs("/assets/synaptic-collaboration.jpeg"),
    abs("/assets/synaptic-ai-preview.jpeg"),
    abs("/assets/synaptic-dashboard.jpeg"),
   ],
  },
  ...blogPosts,
 ];
}
