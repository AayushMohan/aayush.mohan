// Content for the Testure Industries case study page (/projects/testure).
// Edit copy in this file, never inline in the page components. Voice: confident
// and specific. Present Testure as the established manufacturer it is — the
// work carries its reputation to new buyers; it does not create one.
//
// Client work: there is deliberately no source link and no "View the source"
// button anywhere on this page. The second CTA is always "Get in touch".

export const testureLinks = {
 live: "https://www.testureindustries.com",
 contact: "/#contact",
} as const;

type CaseStudyImage = { src: string; alt: string };

export const testureHero: {
 eyebrow: string;
 headlineLead: string;
 headlineAccent: string;
 headlineTrail: string;
 subline: string;
 role: string;
 /** Omitted until a usable hero capture exists — the slot renders nothing. */
 image?: CaseStudyImage;
} = {
 image: {
  src: "/assets/testure-home.jpeg",
  alt: "The Testure Industries homepage: the headline \u201cPrecision instruments, refined for the bench.\u201d above a studio photograph of a BOD incubator, thin film oven, RTFO and curing tank, with temperature and humidity specification cards.",
 },
 eyebrow: "Case study · Testure Industries",
 headlineLead: "Bringing a manufacturer",
 headlineAccent: "trusted since 1978",
 headlineTrail: "to laboratories around the world.",
 subline:
  "Brand, website, CMS and search for Testure Industries, the export division of Sharma Scientific Co. Launched on 24 August 2026, it was bringing in enquiries from India and overseas within its first month, with no paid advertising.",
 role: "Client work. Sole developer and consultant across brand strategy, design, frontend architecture, content, SEO and deployment — and the client's technical partner since launch.",
} as const;

export const testureProblem = {
 headingLead: "Carrying an established reputation",
 headingAccent: "across borders",
 headingTrail: ".",
 framing:
  "Testure Industries is the export division of Sharma Scientific Co., which has manufactured laboratory and testing equipment in Delhi since 1978 — a track record built over decades of installations with Indian laboratories. International procurement teams evaluate suppliers remotely, through specifications, certifications and how a company presents itself online. The website's job was to carry that track record to them, clearly and in the terms they buy in.",
 items: [
  {
   number: "01",
   title: "Every detail is part of the evaluation",
   body: "A laboratory specifying a stability chamber is making a considered institutional purchase, often from the other side of the world. Specifications, certifications, the export process and the finish of the site itself all inform that decision, so each had to be complete, precise and consistent.",
  },
  {
   number: "02",
   title: "The catalogue moves at the factory's pace",
   body: "Products, models and specifications change on the manufacturer's schedule. The team needed to publish those changes themselves, the moment they happen, without routing every update through a developer.",
  },
  {
   number: "03",
   title: "Buyers search for equipment, not suppliers",
   body: "Procurement starts with what a lab needs — a BOD incubator, a compression testing machine — rather than with a company name. Every product and category page was structured to be found exactly that way.",
  },
 ],
} as const;

export type TestureScopeItem = {
 title: string;
 body: string;
 image?: CaseStudyImage;
};

export const testureScope: TestureScopeItem[] = [
 {
  title: "Brand strategy and positioning",
  body: "Positioning Testure as a dedicated export brand with its own identity, grounded in the parent company's manufacturing heritage.",
 },
 {
  title: "The full site design",
  body: "Homepage, product catalogue, category and product detail pages, export/global, about and contact, designed and built rather than assembled from a template.",
  image: {
   src: "/assets/testure-global.jpeg",
   alt: "The Testure Industries export page, headlined \u201cIndia-engineered. Pacific-ready.\u201d, above a dotted world map with arced shipping routes radiating from Delhi to Australia and New Zealand.",
  },
 },
 {
  title: "A catalogue the client controls",
  body: "Seven Sanity document types authored from scratch, covering products, categories, certifications, export regions, testimonials, free-form pages, and a homepage configuration singleton.",
 },
 {
  title: "A content pipeline, not just a CMS",
  body: "CLI scripts that seed the homepage configuration and sync the product catalogue into Sanity, so the initial content load and later bulk corrections are repeatable instead of manual.",
 },
 {
  title: "A multi-step inquiry flow",
  body: "A staged quote request capturing contact, requirement, model configuration, quantity, timeline and destination country. Arriving from a product page, it opens already carrying that product and its model number, and WhatsApp conversations started from a product name it in the first message.",
  image: {
   src: "/assets/testure-product.jpeg",
   alt: "A Testure Industries product page for a bacteriological incubator, model BI-01, showing the product photograph, its description and the quote request, WhatsApp and call sales entry points.",
  },
 },
 {
  title: "Email delivery without a backend",
  body: "One hardened enquiry handler behind both public routes, delivering through Resend and returning a reference number that the buyer and the factory both see.",
 },
 {
  title: "A complete search layer",
  body: "Per-page metadata and canonicals, Open Graph and Twitter cards, structured data, a sitemap generated from live CMS content, robots rules, and search console verification.",
 },
 {
  title: "Launched, and bringing in buyers",
  body: "Live at testureindustries.com since 24 August 2026, on Vercel. In its first month, through organic search and with no paid campaigns, four to five buyers reached out through the site: two from overseas, the rest from India.",
 },
 {
  title: "Ongoing ownership",
  body: "Frontend architecture, performance and SEO remain mine after launch, not handed back at delivery.",
 },
];

export const testureLoops = {
 heading: "Two loops that meet in the CMS.",
 client: {
  label: "The client's loop",
  steps: [
   "The factory updates a product, a specification or a page in Sanity Studio.",
   "The change is saved to the content dataset.",
   "The live site picks it up on its next revalidation, without a deployment.",
  ],
 },
 buyer: {
  label: "The buyer's loop",
  steps: [
   "A buyer finds a product page through search.",
   "The page is served from cache, already rendered, with its specifications and structured data in place.",
   "They request a quote from that product, or through the staged inquiry form.",
   "The submission is validated and rate-limited at the API route, delivered by email to the factory, and answered with a reference the buyer can quote back.",
  ],
 },
 closing:
  "The client never waits for me to publish. The buyer never waits for the page to build.",
} as const;

export const testureDivider = {
 label: "For engineers",
 heading: "The engineering behind it",
 body: "Everything below is written for engineers. If you came to judge the work as a prospective client, you already have what you need — this is where the decisions, the trade-offs and the reasoning behind them live.",
} as const;

export type TestureHardProblem = {
 number: string;
 title: string;
 hard: string;
 resolution: string;
};

export const testureHardProblems: TestureHardProblem[] = [
 {
  number: "01",
  title: "A CMS-driven site that must never render empty",
  hard: "Every section of the homepage is CMS-driven, which means every section can also be missing — an unseeded dataset, a deleted document, a client mid-edit. The usual outcomes are a blank band where a section should be, or a page that throws. Both undermine a site whose purpose is to present a manufacturer at its best.",
  resolution:
   "The homepage configuration, the inner page content and the export region data each have a typed static fallback compiled into the build, and the fallback resolves field by field rather than per document. A field the client has never filled takes its default, so one unfinished field cannot blank a whole section; a field the client deliberately empties stays empty, so hiding a section from the Studio still works.",
 },
 {
  number: "02",
  title: "Public form endpoints with no database and no accounts",
  hard: "Two endpoints that send email are exactly what bots find first, and there is no user table, no session and no persistence layer to defend them with. Leaving them open means an inbox full of spam and damage to the sending reputation of a newly launched domain.",
  resolution:
   "Both routes run through a single shared request guard before any work happens: POST only, JSON content type required, a 20,000 byte body cap enforced on the body actually read rather than on a header the client controls, an origin allowlist that treats the apex and www hosts as one, and a per-IP counter capped at 10 submissions per 15 minutes. An off-screen honeypot field catches form bots, which are answered exactly as a real buyer would be so they stop probing.",
 },
 {
  number: "03",
  title: "Email delivery that cannot fail silently",
  hard: "Resend's SDK reports a rejected send by resolving with an error object rather than throwing, so the obvious integration — await the call, show success — confirms enquiries that never left. On a site whose only conversion is the enquiry, that is the worst failure available, and nothing about it would be visible to either side: the buyer believes it arrived, the factory never sees it.",
  resolution:
   "Both public routes delegate to one handler that inspects the provider's response rather than trusting the call, logs any failure with enough context to trace it, and shows the buyer a phone number, WhatsApp and email address instead of a false confirmation. The reference number is issued by the server, so the one the buyer sees is also on the factory's copy of the email. Every guard path — method, content type, origin, body size, rate limit, honeypot — was exercised before relying on it.",
 },
 {
  number: "04",
  title: "Motion-heavy design against a mobile performance budget",
  hard: "The design leans on parallax, scroll reveals, an animated world map and four typefaces to carry the credibility argument — and the buyers it is arguing to are frequently on mobile. Every element doing the persuading is also a cost against the thing that determines whether the page is seen at all.",
  resolution:
   "Image delivery was tightened rather than the design cut back — AVIF and WebP output, a constrained quality ladder, long-lived cache headers, and a single preloaded image per page so nothing competes with the hero for early bandwidth. The animated world map draws from a 344 KB geometry library that never reaches the browser: the map is rendered once at build time into a 24 KB cached SVG, with only the route animation running client-side. The navigation fetches just the product names it displays rather than the catalogue behind them, and the homepage ships at around 320 KB of HTML.",
 },
 {
  number: "05",
  title: "Building search visibility for a new domain",
  hard: "A newly launched domain has no search history or inbound links yet, so every signal it sends has to be clean. A duplicate URL, a missing canonical or an outdated sitemap each dilute the limited attention a crawler gives a new site.",
  resolution:
   "Page metadata is generated through a single factory that merges CMS-authored SEO fields over per-page fallbacks and always emits a canonical, so no page can ship without one. The sitemap is generated from live GROQ queries and leaves out categories with no products, which are also served noindex until they have stock. Every listing page carries an h1 naming the equipment rather than a generic label, product and category pages carry BreadcrumbList, and listings carry ItemList. Product markup is deliberately left out: its rich results require a price or genuine reviews, and a quote-based catalogue has neither, so the markup could only ever generate errors.",
 },
 {
  number: "06",
  title: "Deciding what the site should not have",
  hard: "Sections that have been designed and built feel like assets, which is exactly what makes them hard to cut. An industries section of thirteen pages covered 17 of the 40 products, missed the construction range entirely — a third of the catalogue — and repeated the same few items from page to page. A standalone catalogue page duplicated the product listing and competed with it for the same search terms.",
  resolution:
   "Both were removed, with permanent redirects so any ranking or shared link carried over to the product listing. The decision was taken on evidence rather than preference — catalogue coverage, overlap with the product listing, and what Search Console showed each section earning. It was also the right call for the client, who runs the CMS without a developer and now has one fewer content type to keep in step with a catalogue it did not match.",
 },
 {
  number: "07",
  title: "Security headers on a marketing site, unprompted",
  hard: "Security headers are rarely requested for a marketing site, and their absence goes unnoticed until it matters. This site represents a manufacturer to institutional buyers, and institutional buyers run security scans.",
  resolution:
   "HSTS with preload, X-Content-Type-Options: nosniff, X-Frame-Options: DENY, a strict-origin referrer policy, a Permissions-Policy denying camera, microphone, geolocation, payment and USB, and a Content Security Policy locking down base-uri, form-action, frame-ancestors and object-src. The X-Powered-By header is disabled. Structured data escapes angle brackets before it is written into the page, so a CMS value containing a closing script tag cannot break out of it.",
 },
];

export const testureArchitecture = {
 heading: "Two paths that meet at the content layer.",
 intro:
  "Publishing and serving are separate paths. They meet only at the content layer — the client's edit does not trigger a deployment, and the buyer's request does not wait for one.",
} as const;

export const testureLimits = {
 eyebrow: "Decisions and what's next",
 headingLead: "Complexity spent",
 headingAccent: "where it pays",
 headingTrail: ", and a roadmap for the rest.",
 framing:
  "This is a live engagement, sized to a site with real buyers and a client who runs it without a developer. These are the calls I made about where complexity earns its keep, and where the work goes next.",
 items: [
  {
   title: "Rate limiting sized to the traffic it serves",
   body: "Submission limits are enforced in memory on each serverless instance: no extra service to run, pay for or keep healthy, and enough to turn away casual abuse at this site's volume. A shared, durable counter is a drop-in upgrade when traffic calls for it, not a rewrite.",
  },
  {
   title: "Publishing within a minute, with nothing extra to break",
   body: "Pages refresh from the CMS on a sixty-second cycle, so the client's edits are live within a minute with no webhooks, queues or deploy hooks in between. Instant publishing is a small, contained upgrade if the business ever needs it.",
  },
  {
   title: "Every change checked against the site buyers see",
   body: "The codebase is typed end to end, and every change goes through type checks, lint and a full production build before it ships. Refactors were verified against the built output itself — the rendered HTML of every product and category page compared before and after, to prove nothing a buyer sees had moved — and layout work was checked in a real browser at desktop and narrow widths.",
  },
  {
   title: "Next: a receipt in the buyer's inbox",
   body: "An enquiry already produces an on-screen reference and a detailed email to the factory. A confirmation to the buyer carrying the same reference is next, and it reuses the delivery path that is already in place.",
  },
  {
   title: "Next: editing directly on the page",
   body: "The client already updates the catalogue without me. The next step is click-to-edit on the live page through Sanity's Presentation tool — specified down to draft-aware fetching and a guarded preview route — so a non-technical owner sees exactly what he is changing as he changes it.",
  },
 ],
 closing:
  "The engagement did not end at launch. It is still working down this list.",
} as const;

export const testureStack: string[] = [
 "Next.js 16 (App Router)",
 "React 19",
 "TypeScript",
 "Tailwind CSS 4",
 "Aceternity UI",
 "Framer Motion",
 "Sanity CMS with authored schemas and GROQ",
 "Resend",
 "Vercel",
 "GoDaddy DNS",
 "GA4 + Microsoft Clarity",
 "Google Search Console",
];

export const testureClose = {
 lead: "An established manufacturer, handled end to end: positioning, design, a content system the team runs themselves, and search built for international buyers. Within a month of launch, with no paid advertising, the site was bringing in",
 accent: "enquiries from India and overseas",
 trail: ". The partnership continues.",
} as const;
