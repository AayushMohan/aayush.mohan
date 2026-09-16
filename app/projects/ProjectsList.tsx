"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";

import SpotlightCard from "@/components/SpotlightCard";
import { projects } from "@/components/data/projectsData";

const EASE = [0.22, 1, 0.36, 1] as const;

const ProjectsList = () => (
  <div className="grid gap-6 md:grid-cols-2">
    {projects.map((project, i) => (
      <motion.article
        key={project.title}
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
          <div className="p-3 pb-0">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-secondary/40">
              <Image
                src={project.image}
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col p-7">
            <h2
              className="heading-md transition-colors duration-300 group-hover:text-primary"
              style={{ color: "hsl(var(--text-primary))" }}
            >
              {project.title}
            </h2>
            <p className="body-lg mt-3 flex-1 text-base">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.caseStudy && (
                <Link
                  href={project.caseStudy}
                  className="group/cs glow-gold inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-display text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Read the case study
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover/cs:translate-x-0.5"
                  />
                </Link>
              )}
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-5 py-2.5 font-display text-sm font-medium text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:text-primary"
              >
                Live demo
                <ArrowUpRight size={15} />
              </a>
              {project.code && (
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-5 py-2.5 font-display text-sm font-medium text-muted-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:text-primary"
                >
                  <Github size={15} />
                  Code
                </a>
              )}
            </div>
          </div>
        </SpotlightCard>
      </motion.article>
    ))}
  </div>
);

export default ProjectsList;
