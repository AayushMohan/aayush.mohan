export type Project = {
 title: string;
 description: string;
 tags: string[];
 image: string;
 /** Descriptive alt text; falls back to the title when omitted. */
 imageAlt?: string;
 live: string;
 /** Omitted for client work with a private repo — no link is rendered. */
 code?: string;
 caseStudy?: string;
};

export const projects: Project[] = [
 {
  title: "Synaptic",
  description:
   "A collaborative document editor where the AI shows you the exact sentence it got each answer from — and where private documents stay private, even from the AI.",
  tags: ["Next.js 16", "Supabase / RLS", "Liveblocks + Yjs", "pgvector"],
  image: "/assets/synaptic-landing.png",
  imageAlt:
   "The Synaptic landing page, open in a browser, showing the editor section headlined \u201cA blank page, with infinite backup.\u201d beside a screenshot of a document with an inline AI suggestion.",
  live: "https://synaptic-five-beta.vercel.app/",
  code: "https://github.com/AayushMohan/synaptic",
  caseStudy: "/projects/synaptic",
 },
 {
  title: "Testure Industries",
  description:
   "Brand, website, CMS and search for the export division of a Delhi lab-equipment manufacturer founded in 1978. Within a month of launch, with no paid advertising, it was bringing in enquiries from India and overseas.",
  tags: ["Next.js 16", "Sanity CMS", "Tailwind CSS 4", "Resend"],
  image: "/assets/testure-home.jpeg",
  imageAlt:
   "The Testure Industries homepage: the headline \u201cPrecision instruments, refined for the bench.\u201d above a studio photograph of a BOD incubator, thin film oven, RTFO and curing tank, with temperature and humidity specification cards.",
  live: "https://www.testureindustries.com",
  // Client work — private repo, deliberately no `code` link.
  caseStudy: "/projects/testure",
 },
 {
  title: "The News App",
  description:
   "Mobile-optimized web app for browsing and filtering news from multiple sources, with a clean, performant UI and robust search/filtering.",
  tags: ["Next.js", "TypeScript", "Tailwind", "GraphQL"],
  image: "/assets/project-news.png",
  imageAlt:
   "The News App open in a browser, showing the Sports category with a grid of cricket news articles and a keyword search bar.",
  live: "https://news-app-sigma-khaki.vercel.app/",
  code: "https://github.com/AayushMohan/news-app",
 },
];
