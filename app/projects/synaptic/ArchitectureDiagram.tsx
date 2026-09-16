"use client";

import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CornerDownLeft,
  Database,
  FileStack,
  Gauge,
  KeyRound,
  LocateFixed,
  MessageSquare,
  PencilLine,
  Quote,
  Radio,
  Server,
  ShieldCheck,
  Sparkles,
  Timer,
  Users,
} from "lucide-react";

/* ---------------------------------------------------------------------- */
/* Primitives                                                             */
/* ---------------------------------------------------------------------- */

type NodeProps = {
  icon: LucideIcon;
  label: string;
  sub?: string;
  mono?: boolean;
  dimmed?: boolean;
};

const Node = ({ icon: Icon, label, sub, mono, dimmed }: NodeProps) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -3 }}
    className={`group/node min-w-0 flex-1 rounded-xl border px-4 py-3 backdrop-blur-sm transition-colors duration-300 hover:border-primary/40 hover:shadow-[0_0_24px_-8px_hsl(var(--accent)/0.3)] ${
      dimmed
        ? "border-dashed border-border bg-card/30"
        : "border-border bg-card/60"
    }`}
  >
    <div className="flex items-start gap-2.5">
      <span
        className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/40 transition-all duration-300 group-hover/node:border-primary/40 group-hover/node:bg-primary/10"
        aria-hidden="true"
      >
        <Icon size={13} className="text-primary/80" />
      </span>
      <div className="min-w-0">
        <p
          className="font-display text-[13px] font-semibold leading-snug transition-colors duration-300 group-hover/node:text-primary"
          style={{ color: "hsl(var(--text-primary))" }}
        >
          {label}
        </p>
        {sub && (
          <p
            className={`mt-1 text-[11px] leading-snug text-muted-foreground ${
              mono ? "font-mono" : ""
            }`}
          >
            {sub}
          </p>
        )}
      </div>
    </div>
  </motion.div>
);

/** A left-to-right chain on desktop, a top-to-bottom chain on mobile. */
const Chain = ({ children }: { children: React.ReactNode[] }) => (
  <div className="flex flex-col md:flex-row md:items-stretch">
    {children.map((node, i) => (
      <div key={`chain-${i}`} className="contents">
        {i > 0 && (
          <div
            className="flex items-center justify-center py-1.5 text-muted-foreground md:px-2 md:py-0"
            aria-hidden="true"
          >
            <ArrowDown size={15} className="md:hidden" />
            <ArrowRight size={15} className="hidden md:block" />
          </div>
        )}
        {node}
      </div>
    ))}
  </div>
);

/** A vertical edge with a label, used between bands. */
const Edge = ({
  label,
  direction = "down",
  style = "solid",
  stretch = false,
}: {
  label?: string;
  direction?: "down" | "up";
  style?: "solid" | "dashed" | "dotted";
  /** Grow the connector line to fill the height of a taller sibling lane. */
  stretch?: boolean;
}) => {
  const Icon = direction === "down" ? ArrowDown : ArrowUp;
  const border =
    style === "dashed"
      ? "border-dashed"
      : style === "dotted"
        ? "border-dotted"
        : "border-solid";

  return (
    <div
      className={`flex flex-col items-center gap-1.5 py-3 ${
        stretch ? "h-full" : ""
      }`}
    >
      {direction === "up" && (
        <Icon size={14} className="text-muted-foreground" aria-hidden="true" />
      )}
      <motion.span
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`border-l ${border} border-border ${
          stretch ? "min-h-5 flex-1" : "h-5"
        } ${direction === "down" ? "origin-top" : "origin-bottom"}`}
        aria-hidden="true"
      />
      {direction === "down" && (
        <Icon size={14} className="text-muted-foreground" aria-hidden="true" />
      )}
      {label && (
        <p className="max-w-xs text-center text-[11px] leading-snug text-muted-foreground">
          {label}
        </p>
      )}
    </div>
  );
};

const LaneLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="mb-4 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
    {children}
  </p>
);

/* ---------------------------------------------------------------------- */
/* Diagram                                                                */
/* ---------------------------------------------------------------------- */

const ArchitectureDiagram = () => {
  return (
    <div className="rounded-3xl border border-border bg-card/30 p-5 backdrop-blur-xl sm:p-7 lg:p-10">
      {/* ---------------- WRITE PATH ---------------- */}
      <section aria-label="Write path — document changes">
        <LaneLabel>Write path · document changes</LaneLabel>

        <Chain>
          <Node
            icon={PencilLine}
            label="Client editor"
            sub="the browser, where a keystroke starts"
          />
          <Node
            icon={Users}
            label="Collaborative state"
            sub="Liveblocks + Yjs over BlockNote"
          />
          <Node
            icon={Timer}
            label="Debounced, coalesced autosave"
            sub="also runs in the browser"
          />
        </Chain>

        {/* The save forks: straight to Postgres, and into the RAG index */}
        <div className="grid gap-2 md:grid-cols-2 md:gap-8">
          {/* Fork A — the autosave writes straight to the database */}
          <div className="flex flex-col">
            <Edge
              label="browser writes directly — RLS is the only gate"
              stretch
            />
          </div>

          {/* Fork B — indexing, off a successful save */}
          <div className="flex flex-col">
            <Edge label="on save success" />
            <div className="flex flex-1 flex-col gap-2 rounded-2xl border border-dashed border-border/80 p-4">
              <Chain>
                <Node
                  icon={Server}
                  label="Next.js API route"
                  sub="/api/rag/index"
                  mono
                />
                <Node
                  icon={FileStack}
                  label="RAG chunking + embedding"
                  sub="write path only"
                />
              </Chain>
            </div>
            <Edge label="chunks written back through RLS" />
          </div>
        </div>
      </section>

      {/* ---------------- THE DATABASE ---------------- */}
      <section
        aria-label="Supabase / Postgres — the only place the two paths meet"
        className="rounded-2xl border border-primary/30 bg-secondary/30 p-5 backdrop-blur-xl transition-colors duration-500 hover:border-primary/50 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
          <Database size={16} className="text-primary" aria-hidden="true" />
          <p
            className="font-display text-sm font-semibold"
            style={{ color: "hsl(var(--text-primary))" }}
          >
            Supabase / Postgres
          </p>
          <span className="text-[11px] text-muted-foreground">
            Row Level Security on every query
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Node
            icon={FileStack}
            label="documents + versions"
            sub="persisted document state and history"
          />
          <Node
            icon={Database}
            label="document_chunks"
            sub="pgvector — an extension in this same database"
          />
        </div>

        <p className="mt-4 border-l-2 border-primary/40 pl-3 text-[11px] leading-relaxed text-muted-foreground">
          This is the only place the write path and the read path meet. There is
          deliberately no server between the autosave and the database — the
          browser holds a Supabase client carrying the Clerk token and writes
          straight to Postgres. RLS is what makes that safe.
        </p>
      </section>

      {/* ---------------- READ PATH ---------------- */}
      <section aria-label="Read path — triggered by a question" className="pt-1">
        {/* the retrieval step reads back out of the database above */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-start-2 md:col-start-4">
            <Edge
              label="permission-scoped retrieval reads document_chunks"
              direction="up"
            />
          </div>
        </div>

        <LaneLabel>Read path · triggered by a question</LaneLabel>

        <Chain>
          <Node
            icon={MessageSquare}
            label="User asks a question"
            sub="in the assistant panel"
          />
          <Node
            icon={Server}
            label="Next.js API route"
            sub="the browser stops here"
          />
          <Node icon={Gauge} label="Rate-limit check" sub="Postgres-backed" />
          <Node
            icon={ShieldCheck}
            label="Permission-scoped retrieval"
            sub="RLS-enforced similarity search"
          />
        </Chain>

        <div className="grid sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-start-2 md:col-start-4">
            <Edge />
          </div>
        </div>

        <Chain>
          <Node
            icon={Sparkles}
            label="Gemini generation"
            sub="grounded in the retrieved chunks only"
          />
          <Node
            icon={Quote}
            label="Cited answer"
            sub="each claim carries its evidence passage"
          />
          <Node
            icon={LocateFixed}
            label="Live-block navigation"
            sub="by stable block ID"
          />
        </Chain>
      </section>

      {/* ---------------- RETURN EDGE ---------------- */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-dotted border-primary/40 bg-card/40 p-4 backdrop-blur-sm transition-colors duration-300 hover:border-primary/70 sm:flex-row sm:items-center"
      >
        <CornerDownLeft
          size={16}
          className="shrink-0 text-primary"
          aria-hidden="true"
        />
        <p className="text-[12px] leading-snug text-muted-foreground">
          <span
            className="font-display font-semibold"
            style={{ color: "hsl(var(--text-primary))" }}
          >
            Jump to the live block
          </span>{" "}
          — the citation navigates back into the client editor at the top of the
          write path, and the loop closes.
        </p>
      </motion.div>

      {/* ---------------- IDENTITY ---------------- */}
      <section
        aria-label="Identity"
        className="mt-6 rounded-2xl border border-dashed border-border bg-card/20 p-4 backdrop-blur-sm sm:p-5"
      >
        <LaneLabel>Identity · separate from data flow</LaneLabel>
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,2fr)] lg:items-center">
          <Node
            icon={KeyRound}
            label="Clerk identity"
            sub="issues the access token"
            dimmed
          />
          <div
            className="flex items-center justify-center text-muted-foreground"
            aria-hidden="true"
          >
            <ArrowDown size={15} className="lg:hidden" />
            <ArrowRight size={15} className="hidden lg:block" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Node
              icon={Database}
              label="Supabase / Postgres"
              sub="identity → RLS evaluates this"
              dimmed
            />
            <Node
              icon={Radio}
              label="Liveblocks auth endpoint"
              sub="authorizes the realtime room"
              dimmed
            />
          </div>
        </div>
      </section>

      {/* ---------------- LEGEND ---------------- */}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5">
        {[
          { style: "border-solid", label: "Data flow" },
          { style: "border-dashed", label: "Auth / permissions" },
          { style: "border-dotted", label: "User navigation" },
        ].map((item) => (
          <span
            key={item.label}
            className="flex items-center gap-2 text-[11px] text-muted-foreground"
          >
            <span
              className={`h-0 w-7 border-t ${item.style} border-muted-foreground/70`}
              aria-hidden="true"
            />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
