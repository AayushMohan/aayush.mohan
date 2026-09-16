"use client";

import { motion, useScroll } from "framer-motion";

/** Scroll progress rule, matching the one under the blog post header. */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden bg-border">
      <motion.div
        className="h-full origin-left bg-primary"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
};

/**
 * Slow-breathing accent wash, as used behind the home hero.
 *
 * The animation lives on an inner element so its `scale` cannot collide with
 * positioning transforms (`-translate-x-1/2`) applied by the caller.
 */
export const AmbientGlow = ({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute ${className}`}
  >
    <div
      className="h-full w-full animate-ambient-drift rounded-full"
      style={{
        animationDelay: `${delay}s`,
        background:
          "radial-gradient(circle, hsl(var(--accent) / 0.14), transparent 70%)",
      }}
    />
  </div>
);

/** The small pulsing accent dot used across the skills and contact sections. */
export const PulseDot = ({
  delay = 0,
  className = "",
}: {
  delay?: number;
  className?: string;
}) => (
  <span
    aria-hidden="true"
    className={`animate-accent-pulse shrink-0 rounded-full bg-primary ${
      className || "h-2 w-2"
    }`}
    style={{ animationDelay: `${delay}s` }}
  />
);
