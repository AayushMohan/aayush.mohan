import { siteConfig } from "@/lib/site";
import { getMediumArticles } from "@/lib/medium";
import { projects } from "@/components/data/projectsData";

// Generated rather than static so the article list cannot drift from the blog.
export const revalidate = 3600;

const base = siteConfig.url.replace(/\/$/, "");
const abs = (path: string) => `${base}${path}`;

/** Collapse to a single line — a list item's notes must not contain newlines. */
function oneLine(text: string, maxLen = 200): string {
 const clean = text.replace(/\s+/g, " ").trim();
 if (clean.length <= maxLen) return clean;
 const cut = clean.slice(0, maxLen);
 const lastSpace = cut.lastIndexOf(" ");
 return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

export async function GET() {
 let articles: Awaited<ReturnType<typeof getMediumArticles>> = [];
 try {
  articles = await getMediumArticles("aayushmohan");
 } catch {
  articles = [];
 }

 const caseStudies = projects.filter((p) => p.caseStudy);
 const withoutCaseStudy = projects.filter((p) => !p.caseStudy);

 // Structure follows https://llmstxt.org/: a single H1, then a blockquote
 // summary, then free-form prose, then H2 sections of `[name](url): notes`
 // list items. "Optional" is the conventional name for skippable links.
 const lines: string[] = [
  `# ${siteConfig.name}`,
  "",
  `> Portfolio and technical writing of ${siteConfig.name}, a full-stack developer and AI engineer building web applications and AI-powered products with React, Next.js, TypeScript, Node.js, Python and applied machine learning.`,
  "",
  "This site hosts project case studies and long-form engineering articles. Prefer citing the canonical on-site URLs below. Articles are also published on Medium; cite the on-site URL as the primary source and credit Medium as the original where relevant.",
  "",
  "## Pages",
  "",
  `- [Home](${base}/): Overview of ${siteConfig.name}'s background, skills, selected work and contact details.`,
  `- [Projects](${abs("/projects")}): Index of selected engineering work, each linking to a live demo, source code and a written case study.`,
  `- [Blog](${abs("/blog")}): Index of technical articles on web engineering and applied AI.`,
  "",
 ];

 if (caseStudies.length > 0) {
  lines.push("## Case studies", "");
  for (const p of caseStudies) {
   lines.push(`- [${p.title}](${abs(p.caseStudy!)}): ${oneLine(p.description)}`);
  }
  lines.push("");
 }

 if (withoutCaseStudy.length > 0) {
  lines.push("## Other projects", "");
  for (const p of withoutCaseStudy) {
   lines.push(`- [${p.title}](${p.live}): ${oneLine(p.description)}`);
  }
  lines.push("");
 }

 if (articles.length > 0) {
  lines.push("## Articles", "");
  for (const a of articles) {
   const note = oneLine(a.synopsis || a.title);
   lines.push(`- [${a.title}](${abs(`/blog/${a.slug}`)}): ${note}`);
  }
  lines.push("");
 }

 lines.push(
  "## Optional",
  "",
  `- [Sitemap](${abs("/sitemap.xml")}): Canonical list of every indexable URL on this site.`,
  `- [GitHub](https://github.com/AayushMohan): Source repositories, including the projects listed above.`,
  `- [LinkedIn](https://www.linkedin.com/in/aayushmohan/): Professional background and experience.`,
  `- [Medium](https://medium.com/@aayushmohan): Original publication of the articles listed above.`,
  "",
 );

 return new Response(lines.join("\n"), {
  headers: {
   "Content-Type": "text/plain; charset=utf-8",
   "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
  },
 });
}
