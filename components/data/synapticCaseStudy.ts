// Content for the Synaptic case study page (/projects/synaptic).
// Prose here is final and reviewed — edit copy in this file, never inline in
// the page components, and do not re-tone it.

export const synapticLinks = {
 live: "https://synaptic-five-beta.vercel.app/",
 source: "https://github.com/AayushMohan/synaptic",
 contact: "/#contact",
} as const;

export const synapticHero = {
 eyebrow: "Case study · Synaptic",
 headlineLead: "A collaborative document editor where the AI",
 headlineAccent: "shows you the exact sentence",
 headlineTrail: "it got each answer from.",
 subline: "And where private documents stay private — even from the AI.",
 attribution:
  "A self-directed personal project, designed, built and deployed solo. Not client work.",
 image: {
  src: "/assets/synaptic-preview.jpeg",
  alt: "The Synaptic editor with the “Ask this document” panel open on the right, showing an answer about Retrieval-Augmented Generation above a list of cited source passages drawn from the document.",
 },
} as const;

export const synapticProblem = {
 headingLead: "Two flaws you can feel in most",
 headingAccent: "“ask AI about your docs”",
 headingTrail: "tools.",
 items: [
  {
   number: "01",
   title: "You can’t check the answer",
   body: "The assistant tells you something and points at a vague source. There is no way to confirm it did not simply make it up.",
  },
  {
   number: "02",
   title: "It can leak what you were never shown",
   body: "When a document is shared with some people and not others, the AI search usually ignores who is asking — so content reaches readers who were never given access.",
  },
 ],
 closing: "Synaptic was built to fix specifically those two things.",
} as const;

export type ScopeItem = {
 title: string;
 body: string;
 image?: { src: string; alt: string };
};

export const synapticScope: ScopeItem[] = [
 {
  title: "Real-time collaborative editing",
  body: "Several people in one document at once, with live cursors and no one overwriting anyone else's work.",
  image: {
   src: "/assets/synaptic-collaboration.jpeg",
   alt: "Two people editing the same Synaptic document at once, with another collaborator's named cursor labelled in the middle of a paragraph.",
  },
 },
 {
  title: "An assistant that cites its evidence",
  body: "Ask a question about the document and the answer comes with the exact passage it used — click it to jump straight there.",
  image: {
   src: "/assets/synaptic-preview.jpeg",
   alt: "The Synaptic assistant panel answering a question, with each cited source passage listed beneath the answer and linked back into the document.",
  },
 },
 {
  title: "Rewrite, expand, tighten",
  body: "Select any text and hand it to the assistant for a rewrite, an expansion or a tightened version.",
  image: {
   src: "/assets/synaptic-ai-preview.jpeg",
   alt: "A selected sentence in the Synaptic editor with an inline AI suggestion popover offering a rewritten version, alongside Accept and Reject buttons.",
  },
 },
 {
  title: "Accounts and workspace",
  body: "Sign-in, user accounts, a dashboard, folders and favourites.",
  image: {
   src: "/assets/synaptic-dashboard.jpeg",
   alt: "The Synaptic dashboard showing a workspace sidebar with folders and favourites, document templates, and a list of recent documents.",
  },
 },
 {
  title: "Sharing with permission levels",
  body: "Invite people at different levels of access, and revoke that access instantly — mid-session, not next login.",
 },
 {
  title: "Full version history",
  body: "Browse every earlier state of a document and restore any of them.",
 },
 {
  title: "Search inside the content",
  body: "Search across what the documents actually say, not only their titles.",
 },
 {
  title: "Shipped end to end",
  body: "Designed, built and deployed to production, solo.",
 },
];

export const synapticWalkthrough: string[] = [
 "You type.",
 "Everyone in the document sees it instantly.",
 "The document is saved and indexed in the background.",
 "You ask a question.",
 "The system finds the relevant passages you personally have permission to see.",
 "The assistant answers using only those passages.",
 "The answer links back to the live passage in the document.",
];

export const synapticDivider = {
 label: "For engineers",
 heading: "The engineering behind it",
 body: "Everything below is written for engineers. If you came to judge the product, you already have what you need — this is where the decisions, the rejected approaches and the known edges live.",
} as const;

export type HardProblem = {
 number?: string;
 badge?: string;
 title: string;
 hard: string;
 resolution: string;
 resolutionFile?: string;
};

export const synapticHardProblems: HardProblem[] = [
 {
  number: "01",
  title: "Reconciling live collaborative state with persisted state",
  hard: "The Liveblocks/Yjs session and the Postgres-backed autosave are two sources of truth that must agree. A late-returning save can clobber newer content, and a reload can race the room hydration.",
  resolution:
   "Saves are serialized through a coalescing latch, so an in-flight save cannot be overwritten by a stale one. A seeding guard prevents an empty document from being silently re-seeded over live state on reload.",
 },
 {
  number: "02",
  title: "Making citations resolve to the correct live block",
  hard: "A citation is worthless if it lands near the evidence instead of on it. The easy and wrong answer is pointing chunk metadata at the section's heading block — cheap to store, and consistently off-target.",
  resolution:
   "The actual first evidence block is tracked separately and carried through chunk merging and splitting, with an ordered fallback chain for targets that no longer exist after an edit.",
 },
 {
  number: "03",
  title: "Keeping retrieval permission-scoped",
  hard: "Nearly every RAG tutorial reaches for the service-role key on the indexing and query path — faster, and permission-blind. That is exactly how a retrieval layer leaks documents its caller was never granted.",
  resolution:
   "RAG indexing and querying go through the same Postgres Row Level Security path as every other read. There is no service-role key anywhere in the application, including the AI code paths.",
 },
 {
  number: "04",
  title: "Invalidating live sessions on permission change",
  hard: "Gating access at page load leaves a revoked collaborator inside an open realtime connection, still receiving updates.",
  resolution:
   "Revoking a collaborator forces their open realtime connection to re-authenticate, so the downgrade lands in their current session rather than only on the next page load.",
 },
 {
  number: "05",
  title: "One save event, three consumers",
  hard: "Persistence, RAG re-indexing and version snapshots all hang off the same save. Fire them naively and they race, duplicate work, or index a document state that was never persisted.",
  resolution:
   "The three are coordinated off a single save event and ordered so re-indexing and snapshotting run against persisted state rather than racing it or duplicating work.",
 },
 {
  badge: "Found and fixed",
  title: "A real security bug",
  hard: "The RLS design uses SECURITY DEFINER helper functions to avoid circular policy evaluation. Postgres and PostgREST expose every function in the public schema as a callable RPC, so those helpers were callable by any authenticated user as a role and ownership oracle.",
  resolution: "The helpers were moved out of the exposed schema.",
  resolutionFile: "20260910000000_restrict_permission_helper_rpc_access.sql",
 },
];

export const synapticArchitecture = {
 heading: "The path of a keystroke.",
 intro:
  "Writing and retrieval are separate paths. They share persisted, permission-enforced data — not a single continuous pipeline.",
 annotations: [
  {
   title: "Version history is append-only at the RLS level",
   body: "No role — including the document owner — holds UPDATE or DELETE on the versions table. History cannot be rewritten by the application, only added to.",
  },
  {
   title: "Diffs keyed on stable block IDs",
   body: "Block-level diffs use BlockNote's stable block IDs, so restoring a version does not scramble the citation targets pointing into that document.",
  },
 ],
} as const;

export const synapticLimits = {
 heading: "Knowing where the edges are is part of shipping it.",
 framing:
  "This is deliberate practice, not a defect list — documenting a system's limits is part of delivering it, and the same discipline carries into client work.",
 items: [
  {
   title: "Rate limiting fails open, deliberately",
   body: "It is a Postgres-backed atomic counter, so it holds across multiple server instances rather than living in per-process memory. It fails open: availability chosen over strictness, at the cost of a narrow unenforced window.",
  },
  {
   title: "Version restore is not hardened against a concurrent editor",
   body: "Restore does not yet guard against another collaborator editing the same document at that instant. Safe for the common single-editor case, not for that race.",
  },
  {
   title: "Test coverage is targeted, not comprehensive",
   body: "A node:test suite covers RAG chunking, citation and search logic. There is no E2E or component suite yet.",
  },
  {
   title: "Error reporting is deliberately narrow",
   body: "Sentry runs with a single error-capture call site and a closed error-context type with no free-form data field. SDK data collection is disabled across every category, including AI prompt and response capture.",
  },
 ],
 closing: "None of this is a claim of perfect security.",
} as const;

export const synapticStack: string[] = [
 "Next.js 16 (App Router, Turbopack)",
 "React 19",
 "Clerk",
 "Supabase / Postgres — RLS as the only enforcement point",
 "Liveblocks + Yjs",
 "BlockNote",
 "Gemini (embeddings and generation)",
 "pgvector",
 "Sentry",
 "Tailwind CSS + shadcn/ui",
];

export const synapticClose = {
 lead: "A complete product, shipped solo: product thinking, real-time systems, an AI feature that is",
 accent: "verifiable rather than decorative",
 trail: ", database-level security, and production deployment.",
} as const;
