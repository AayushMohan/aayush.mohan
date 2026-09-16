"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Github,
  GitCompare,
  History,
  ShieldCheck,
} from "lucide-react";

import MagneticButton from "@/components/MagneticButton";
import SpotlightCard from "@/components/SpotlightCard";
import ArchitectureDiagram from "./ArchitectureDiagram";
import { AmbientGlow, PulseDot } from "./CaseStudyChrome";
import {
  synapticArchitecture,
  synapticClose,
  synapticDivider,
  synapticHardProblems,
  synapticHero,
  synapticLimits,
  synapticLinks,
  synapticProblem,
  synapticScope,
  synapticStack,
  synapticWalkthrough,
} from "@/components/data/synapticCaseStudy";

/* ---------------------------------------------------------------------- */
/* Shared motion + chrome                                                 */
/* ---------------------------------------------------------------------- */

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" } as const,
  transition: { duration: 0.8, ease: EASE },
};

/** Cursor-tracked tilt, as used on the home page project cards. */
const TiltCard = ({
  children,
  className = "",
  strength = 6,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [strength, -strength]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-strength, strength]), {
    stiffness: 200,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`perspective-1000 ${className}`}
    >
      {children}
    </motion.div>
  );
};

const Eyebrow = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, x: -16 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, ease: EASE }}
    className="mb-6 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 backdrop-blur-sm"
  >
    <PulseDot delay={delay} className="h-1.5 w-1.5" />
    <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-primary">
      {children}
    </p>
  </motion.div>
);

const Section = ({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <section className={`relative px-6 py-20 md:px-12 md:py-28 lg:px-24 ${className}`}>
    <div className="relative z-10 mx-auto max-w-6xl">{children}</div>
  </section>
);

/** A product screenshot in a glass frame that zooms on card hover. */
const Shot = ({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
}) => (
  <div className="relative aspect-[3104/1964] w-full overflow-hidden rounded-xl border border-border bg-secondary/40">
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
    />
    <div
      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent opacity-60"
      aria-hidden="true"
    />
  </div>
);

/* ---------------------------------------------------------------------- */
/* Page body                                                              */
/* ---------------------------------------------------------------------- */

const CaseStudyBody = () => {
  const imageScope = synapticScope.filter((item) => item.image);
  const textScope = synapticScope.filter((item) => !item.image);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const shotY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // Brightness follows the screenshot itself, not the hero: dim while it is
  // mostly off-screen, fully lit while it sits in the viewport.
  const shotRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: shotProgress } = useScroll({
    target: shotRef,
    offset: ["start end", "end start"],
  });
  const shotOpacity = useTransform(
    shotProgress,
    [0, 0.35, 0.65, 1],
    [0.4, 1, 1, 0.4],
  );

  return (
    <>
      {/* ============ 1 · HOOK ============ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden px-6 pb-16 pt-28 md:px-12 md:pb-20 md:pt-32 lg:px-24"
      >
        <AmbientGlow className="-top-40 left-1/2 h-[620px] w-[620px] -translate-x-1/2" />
        <AmbientGlow
          className="-right-40 top-40 h-[420px] w-[420px]"
          delay={1.5}
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 backdrop-blur-sm"
          >
            <PulseDot className="h-1.5 w-1.5" />
            <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-primary">
              {synapticHero.eyebrow}
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.06, ease: EASE }}
            className="max-w-5xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
            style={{
              color: "hsl(var(--text-primary))",
              fontFamily: "var(--font-heading)",
            }}
          >
            {synapticHero.headlineLead}{" "}
            <span className="text-gradient-gold">
              {synapticHero.headlineAccent}
            </span>{" "}
            {synapticHero.headlineTrail}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
            className="body-lg mt-6 max-w-2xl"
          >
            {synapticHero.subline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-4 max-w-2xl text-sm text-muted-foreground"
          >
            {synapticHero.attribution}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: EASE }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <MagneticButton
              as="a"
              href={synapticLinks.live}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-gold group/cta inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-display text-sm font-semibold tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
            >
              Open the live demo
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              />
            </MagneticButton>
            <MagneticButton
              as="a"
              href={synapticLinks.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-7 py-3.5 font-display text-sm font-medium tracking-wide text-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:text-primary"
            >
              <Github size={16} />
              View the source
            </MagneticButton>
          </motion.div>

          {/* Outer element carries the scroll parallax, inner the entrance —
              motion values on `style` would otherwise override `animate`. */}
          <motion.div
            ref={shotRef}
            style={{ y: shotY, opacity: shotOpacity }}
          >
            <motion.figure
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
              className="mt-12 md:mt-16"
            >
              <TiltCard strength={4}>
                <SpotlightCard
                  glass
                  className="group p-2 transition-colors duration-500 hover:border-primary/30 sm:p-3"
                  spotlightColor="hsl(var(--accent) / 0.14)"
                >
                  <Shot
                    src={synapticHero.image.src}
                    alt={synapticHero.image.alt}
                    priority
                    sizes="(min-width: 1024px) 1152px, 100vw"
                  />
                </SpotlightCard>
              </TiltCard>
            </motion.figure>
          </motion.div>
        </div>
      </section>

      {/* ============ 2 · THE PROBLEM ============ */}
      <Section className="overflow-hidden">
        <AmbientGlow className="-left-52 top-10 h-[460px] w-[460px]" />
        <Eyebrow>The problem</Eyebrow>
        <motion.h2
          {...fadeUp}
          className="heading-lg max-w-3xl"
          style={{ color: "hsl(var(--text-primary))" }}
        >
          {synapticProblem.headingLead}{" "}
          <span className="text-gradient-gold">
            {synapticProblem.headingAccent}
          </span>{" "}
          {synapticProblem.headingTrail}
        </motion.h2>

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
          {synapticProblem.items.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: EASE }}
              whileHover={{ y: -6 }}
            >
              <SpotlightCard
                glass
                className="group h-full p-7 transition-colors duration-500 hover:border-primary/30 md:p-9"
              >
                <div className="flex items-center gap-3">
                  <PulseDot delay={i * 0.4} className="h-1.5 w-1.5" />
                  <p className="font-mono text-xs text-muted-foreground">
                    {item.number}
                  </p>
                </div>
                <h3
                  className="heading-md mt-6 transition-colors duration-300 group-hover:text-primary"
                  style={{ color: "hsl(var(--text-primary))" }}
                >
                  {item.title}
                </h3>
                <p className="body-lg mt-4 text-base">{item.body}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.2 }}
          className="mt-10 text-sm text-muted-foreground"
        >
          {synapticProblem.closing}
        </motion.p>
      </Section>

      {/* ============ 3 · WHAT I BUILT ============ */}
      <Section>
        <Eyebrow delay={0.3}>What I built</Eyebrow>
        <motion.h2
          {...fadeUp}
          className="heading-lg"
          style={{ color: "hsl(var(--text-primary))" }}
        >
          The scope of the <span className="text-gradient-gold">product</span>.
        </motion.h2>

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
          {imageScope.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: (i % 2) * 0.15, duration: 0.7, ease: EASE }}
              whileHover={{ y: -6 }}
            >
              <SpotlightCard
                glass
                className="group flex h-full flex-col transition-colors duration-500 hover:border-primary/30"
                spotlightColor="hsl(var(--accent) / 0.12)"
              >
                <figure className="flex flex-1 flex-col">
                  <div className="p-3 pb-0">
                    {item.image && (
                      <Shot src={item.image.src} alt={item.image.alt} />
                    )}
                  </div>
                  <figcaption className="p-7">
                    <h3 className="flex items-start gap-2.5 font-display text-lg font-semibold">
                      <Check
                        size={16}
                        className="mt-1 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span
                        className="transition-colors duration-300 group-hover:text-primary"
                        style={{ color: "hsl(var(--text-primary))" }}
                      >
                        {item.title}
                      </span>
                    </h3>
                    <p className="body-lg mt-3 pl-[26px] text-base">
                      {item.body}
                    </p>
                  </figcaption>
                </figure>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 grid gap-x-8 gap-y-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {textScope.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}
              whileHover={{ y: -4 }}
              className="group/item"
            >
              <h3 className="flex items-start gap-2.5 font-display text-base font-semibold">
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/50 backdrop-blur-sm transition-all duration-300 group-hover/item:border-primary/40 group-hover/item:bg-primary/5 group-hover/item:shadow-[0_0_20px_-5px_hsl(var(--accent)/0.25)]"
                  aria-hidden="true"
                >
                  <Check size={13} className="text-primary" />
                </span>
                <span
                  className="transition-colors duration-300 group-hover/item:text-primary"
                  style={{ color: "hsl(var(--text-primary))" }}
                >
                  {item.title}
                </span>
              </h3>
              <p className="mt-3 pl-[34px] text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ============ 4 · HOW IT WORKS ============ */}
      <Section className="overflow-hidden">
        <AmbientGlow className="-right-52 top-20 h-[460px] w-[460px]" delay={1} />
        <Eyebrow delay={0.6}>How it works</Eyebrow>
        <motion.h2
          {...fadeUp}
          className="heading-lg"
          style={{ color: "hsl(var(--text-primary))" }}
        >
          One <span className="text-gradient-gold">walkthrough</span>, start to
          finish.
        </motion.h2>

        <ol className="mt-12 md:mt-16">
          {synapticWalkthrough.map((step, i) => (
            <motion.li
              key={step}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
              className="group/step relative flex gap-6 pb-10 last:pb-0"
            >
              <div className="relative flex flex-col items-center">
                <span
                  className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-background ring-4 ring-background transition-colors duration-300 group-hover/step:border-primary"
                  aria-hidden="true"
                >
                  <PulseDot delay={i * 0.25} className="h-1.5 w-1.5" />
                </span>
                {i < synapticWalkthrough.length - 1 && (
                  <motion.span
                    className="absolute top-5 h-full w-px origin-top bg-border"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: i * 0.08 + 0.2,
                      duration: 0.5,
                      ease: "easeOut",
                    }}
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="body-lg pb-1 transition-colors duration-300 group-hover/step:text-foreground">
                {step}
              </p>
            </motion.li>
          ))}
        </ol>
      </Section>

      {/* ============ 5 · DIVIDER ============ */}
      <Section className="overflow-hidden border-y border-border bg-card/30 backdrop-blur-xl">
        <AmbientGlow className="left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2" />
        <Eyebrow delay={0.9}>{synapticDivider.label}</Eyebrow>
        <motion.h2
          {...fadeUp}
          className="heading-lg"
          style={{ color: "hsl(var(--text-primary))" }}
        >
          {synapticDivider.heading}
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="body-lg mt-6 max-w-3xl"
        >
          {synapticDivider.body}
        </motion.p>
      </Section>

      {/* ============ 6 · HARDEST PROBLEMS ============ */}
      <Section>
        <Eyebrow delay={1.2}>Hardest problems</Eyebrow>
        <motion.h2
          {...fadeUp}
          className="heading-lg max-w-3xl"
          style={{ color: "hsl(var(--text-primary))" }}
        >
          Problem, why it&rsquo;s hard,{" "}
          <span className="text-gradient-gold">how it was resolved</span>.
        </motion.h2>

        <div className="mt-12 flex flex-col gap-5 md:mt-16">
          {synapticHardProblems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: EASE }}
              whileHover={{ y: -4 }}
            >
              <SpotlightCard
                glass
                className="group transition-colors duration-500 hover:border-primary/30"
              >
                <article className="grid gap-8 p-7 md:p-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
                  <div>
                    {item.number && (
                      <div className="flex items-center gap-3">
                        <PulseDot delay={i * 0.3} className="h-1.5 w-1.5" />
                        <p className="font-mono text-xs text-muted-foreground">
                          {item.number}
                        </p>
                      </div>
                    )}
                    {item.badge && (
                      <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 font-display text-[11px] font-medium uppercase tracking-[0.14em] text-primary backdrop-blur-sm">
                        <ShieldCheck size={13} aria-hidden="true" />
                        {item.badge}
                      </p>
                    )}
                    <h3
                      className="heading-md mt-5 transition-colors duration-300 group-hover:text-primary"
                      style={{ color: "hsl(var(--text-primary))" }}
                    >
                      {item.title}
                    </h3>
                  </div>

                  <div>
                    <p className="mb-3 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Why it&rsquo;s hard
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.hard}
                    </p>
                  </div>

                  <div>
                    <p className="mb-3 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      Resolution
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "hsl(var(--text-secondary))" }}
                    >
                      {item.resolution}
                    </p>
                    {item.resolutionFile && (
                      <code className="mt-4 block break-all rounded-lg border border-border bg-secondary/50 px-3 py-2 font-mono text-[11px] leading-relaxed text-muted-foreground backdrop-blur-sm transition-colors duration-300 group-hover:border-primary/30">
                        {item.resolutionFile}
                      </code>
                    )}
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ============ 7 · ARCHITECTURE ============ */}
      <Section className="overflow-hidden">
        <AmbientGlow
          className="left-1/2 top-1/3 h-[700px] w-[700px] -translate-x-1/2"
          delay={0.5}
        />
        <Eyebrow delay={1.5}>Architecture</Eyebrow>
        <motion.h2
          {...fadeUp}
          className="heading-lg"
          style={{ color: "hsl(var(--text-primary))" }}
        >
          The path of a <span className="text-gradient-gold">keystroke</span>.
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="body-lg mt-6 max-w-3xl"
        >
          {synapticArchitecture.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-12 md:mt-16"
        >
          <ArchitectureDiagram />
        </motion.div>

        <motion.p
          {...fadeUp}
          className="mt-12 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground"
        >
          Notes · Supabase and version history
        </motion.p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {synapticArchitecture.annotations.map((note, i) => (
            <motion.div
              key={note.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7, ease: EASE }}
              whileHover={{ y: -4 }}
            >
              <SpotlightCard
                glass
                className="group h-full p-6 transition-colors duration-500 hover:border-primary/30"
              >
                <h3 className="flex items-start gap-3 font-display text-base font-semibold">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/50 backdrop-blur-sm transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/5"
                    aria-hidden="true"
                  >
                    {i === 0 ? (
                      <History size={14} className="text-primary" />
                    ) : (
                      <GitCompare size={14} className="text-primary" />
                    )}
                  </span>
                  <span
                    className="transition-colors duration-300 group-hover:text-primary"
                    style={{ color: "hsl(var(--text-primary))" }}
                  >
                    {note.title}
                  </span>
                </h3>
                <p className="mt-3 pl-[40px] text-sm leading-relaxed text-muted-foreground">
                  {note.body}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ============ 8 · JUDGMENT AND KNOWN LIMITS ============ */}
      <Section>
        <Eyebrow delay={1.8}>Judgment and known limits</Eyebrow>
        <motion.h2
          {...fadeUp}
          className="heading-lg max-w-3xl"
          style={{ color: "hsl(var(--text-primary))" }}
        >
          Knowing where the{" "}
          <span className="text-gradient-gold">edges are</span> is part of
          shipping it.
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="body-lg mt-6 max-w-3xl"
        >
          {synapticLimits.framing}
        </motion.p>

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
          {synapticLimits.items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: (i % 2) * 0.15, duration: 0.7, ease: EASE }}
              whileHover={{ y: -6 }}
            >
              <SpotlightCard
                glass
                className="group h-full p-7 transition-colors duration-500 hover:border-primary/30"
              >
                <h3
                  className="font-display text-lg font-semibold transition-colors duration-300 group-hover:text-primary"
                  style={{ color: "hsl(var(--text-primary))" }}
                >
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <motion.p
          {...fadeUp}
          className="mt-10 border-l-2 border-primary pl-6 font-display text-base"
          style={{ color: "hsl(var(--text-secondary))" }}
        >
          {synapticLimits.closing}
        </motion.p>
      </Section>

      {/* ============ 9 · STACK ============ */}
      <Section>
        <Eyebrow delay={2.1}>Stack</Eyebrow>
        <div className="flex flex-wrap gap-3">
          {synapticStack.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.45, ease: EASE }}
              whileHover={{ y: -4, scale: 1.04 }}
              className="cursor-default rounded-full border border-border bg-secondary/50 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors duration-300 hover:border-primary/40 hover:text-primary hover:shadow-[0_0_20px_-5px_hsl(var(--accent)/0.25)]"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </Section>

      {/* ============ 10 · CLOSE ============ */}
      <Section className="overflow-hidden border-t border-border">
        <AmbientGlow className="left-1/2 top-0 h-[560px] w-[820px] -translate-x-1/2" />
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-8 font-display text-3xl text-muted-foreground/40"
          >
            &rdquo;
          </motion.p>
          <motion.p
            {...fadeUp}
            className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl md:text-4xl"
            style={{
              color: "hsl(var(--text-primary))",
              fontFamily: "var(--font-heading)",
            }}
          >
            {synapticClose.lead}{" "}
            <span className="text-gradient-gold">{synapticClose.accent}</span>
            {synapticClose.trail}
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.15 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton
              as="a"
              href={synapticLinks.live}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-gold group/cta inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-display text-sm font-semibold tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
            >
              Live demo
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              />
            </MagneticButton>
            <MagneticButton
              as="a"
              href={synapticLinks.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-7 py-3.5 font-display text-sm font-medium tracking-wide text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:text-primary"
            >
              <Github size={16} />
              Source
            </MagneticButton>
            <motion.div whileHover={{ x: 4 }}>
              <Link
                href={synapticLinks.contact}
                className="group/link inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-7 py-3.5 font-display text-sm font-medium tracking-wide text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:text-primary"
              >
                Get in touch
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover/link:translate-x-0.5"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </Section>
    </>
  );
};

export default CaseStudyBody;
