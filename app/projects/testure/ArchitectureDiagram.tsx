"use client";

import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Database,
  FileCode2,
  Inbox,
  Mail,
  MonitorSmartphone,
  Pencil,
  Search,
  Server,
  ShieldCheck,
  Terminal,
  Timer,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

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
    transition={{ duration: 0.5, ease: EASE }}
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

/** Left-to-right on desktop, top-to-bottom on mobile. */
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

const Edge = ({
  label,
  direction = "down",
  style = "solid",
  stretch = false,
}: {
  label?: string;
  direction?: "down" | "up";
  style?: "solid" | "dashed" | "dotted";
  stretch?: boolean;
}) => {
  const Icon = direction === "down" ? ArrowDown : ArrowRight;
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
      <motion.span
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`origin-top border-l ${border} border-border ${
          stretch ? "min-h-5 flex-1" : "h-5"
        }`}
        aria-hidden="true"
      />
      <Icon size={14} className="text-muted-foreground" aria-hidden="true" />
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

const ArchitectureDiagram = () => (
  <div className="rounded-3xl border border-border bg-card/30 p-5 backdrop-blur-xl sm:p-7 lg:p-10">
    {/* ---------------- PUBLISH PATH ---------------- */}
    <section aria-label="Publish path — the client">
      <LaneLabel>Publish path · the client</LaneLabel>

      <Chain>
        <Node
          icon={Pencil}
          label="Sanity Studio"
          sub="hosted by Sanity, not embedded in the app"
        />
        <Node
          icon={Database}
          label="Sanity dataset"
          sub="the content layer both paths share"
        />
      </Chain>

      <p className="mt-4 border-l-2 border-primary/40 pl-3 text-[11px] leading-relaxed text-muted-foreground">
        The Studio is hosted by Sanity rather than embedded in the application,
        so the client&rsquo;s editing tool cannot be broken by a site
        deployment.
      </p>
    </section>

    <Edge label="read at request time" />

    {/* ---------------- CONTENT READ + FALLBACK ---------------- */}
    <section aria-label="Content read and the resilience fallback">
      <div className="grid gap-2 md:grid-cols-2 md:gap-8">
        <div className="flex flex-col">
          <Node
            icon={Search}
            label="GROQ queries"
            sub="products, categories, industries, pages"
          />
          <Edge label="content returned" />
          <Node
            icon={Timer}
            label="ISR cache"
            sub="60s revalidation — no deployment needed"
          />
        </div>

        {/* Dashed resilience branch — the visual statement of Problem 01 */}
        <div className="flex flex-col rounded-2xl border border-dashed border-border/80 p-4">
          <p className="mb-3 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Resilience branch · query returns nothing
          </p>
          <Node
            icon={FileCode2}
            label="Typed static fallback content"
            sub="compiled into the build — not a separate service"
            dimmed
          />
          <Edge label="renders instead of a gap" style="dashed" />
        </div>
      </div>
    </section>

    {/* Both merge into the same rendered page */}
    <section
      aria-label="Rendered page — where both content sources converge"
      className="rounded-2xl border border-primary/30 bg-secondary/30 p-5 backdrop-blur-xl transition-colors duration-500 hover:border-primary/50 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
        <MonitorSmartphone
          size={16}
          className="text-primary"
          aria-hidden="true"
        />
        <p
          className="font-display text-sm font-semibold"
          style={{ color: "hsl(var(--text-primary))" }}
        >
          Rendered page
        </p>
        <span className="text-[11px] text-muted-foreground">
          CMS content when present, fallback when not
        </span>
      </div>
      <p className="border-l-2 border-primary/40 pl-3 text-[11px] leading-relaxed text-muted-foreground">
        This is the only place the publish path and the request path meet. A
        client edit never triggers a deployment, and a buyer&rsquo;s request
        never waits for one.
      </p>
    </section>

    {/* ---------------- REQUEST PATH ---------------- */}
    <section aria-label="Request path — the buyer" className="pt-1">
      <Edge label="served from the edge cache, already rendered" />
      <LaneLabel>Request path · the buyer</LaneLabel>

      <Chain>
        <Node
          icon={Search}
          label="Buyer"
          sub="arrives from a search result"
        />
        <Node
          icon={Server}
          label="Vercel edge / ISR cache"
          sub="no render on the critical path"
        />
        <Node
          icon={MonitorSmartphone}
          label="Product or category page"
          sub="specifications and structured data in place"
        />
      </Chain>

      <Edge label="inquiry submitted" />

      <Chain>
        <Node
          icon={Server}
          label="Next.js API route"
          sub="/api/inquiry · /api/contact"
          mono
        />
        <Node
          icon={ShieldCheck}
          label="Shared request guard"
          sub="method · content-type · body cap · origin allowlist · per-IP rate limit"
        />
        <Node icon={Mail} label="Resend" sub="transactional delivery" />
      </Chain>

      <Edge />

      {/* The business outcome, not a page render */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: EASE }}
        className="flex flex-col items-start gap-3 rounded-2xl border border-primary/40 bg-card/50 p-4 backdrop-blur-sm transition-colors duration-300 hover:border-primary/70 sm:flex-row sm:items-center"
      >
        <Inbox size={16} className="shrink-0 text-primary" aria-hidden="true" />
        <p className="text-[12px] leading-snug text-muted-foreground">
          <span
            className="font-display font-semibold"
            style={{ color: "hsl(var(--text-primary))" }}
          >
            Factory inbox
          </span>{" "}
          — the actual deliverable. The outcome of this system is an email
          arriving at the factory, not a page rendering.
        </p>
      </motion.div>
    </section>

    {/* ---------------- BUILD-TIME / OPS ---------------- */}
    <section
      aria-label="Build-time and operations"
      className="mt-6 rounded-2xl border border-dashed border-border bg-card/20 p-4 backdrop-blur-sm sm:p-5"
    >
      <LaneLabel>Build-time &amp; ops · separate from request flow</LaneLabel>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="flex flex-col">
          <Node
            icon={Terminal}
            label="CLI seed + sync scripts"
            sub="repeatable content loads into the dataset"
            dimmed
          />
        </div>
        <div className="flex flex-col">
          <Node
            icon={BarChart3}
            label="GA4 + Microsoft Clarity"
            sub="route-level pageviews from the rendered page"
            dimmed
          />
        </div>
      </div>
    </section>

    {/* ---------------- LEGEND ---------------- */}
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5">
      {[
        { style: "border-solid", label: "Content & request flow" },
        { style: "border-dashed", label: "Fallback / build-time & ops" },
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

export default ArchitectureDiagram;
