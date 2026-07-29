"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import {
  projects,
  moreProjects,
  categories,
  type Project,
  type Category,
} from "@/data/projects";
import { profile } from "@/data/config";
import { EASE, cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { projectVisuals } from "@/components/visuals/ProjectVisuals";

const accentHex: Record<Project["accent"], string> = {
  cloud: "#22d3ee",
  ai: "#a78bfa",
  vision: "#c4b5fd",
  data: "#7fa3ff",
  ml: "#4f7dfb",
};

const accentRGB: Record<Project["accent"], string> = {
  cloud: "34, 211, 238",
  ai: "167, 139, 250",
  vision: "196, 181, 253",
  data: "127, 163, 255",
  ml: "79, 125, 251",
};

export function Projects() {
  const [filter, setFilter] = useState<Category | "All">("All");

  const shown = useMemo(
    () =>
      filter === "All" ? projects : projects.filter((p) => p.category === filter),
    [filter],
  );
  const shownMore = useMemo(
    () =>
      filter === "All"
        ? moreProjects
        : moreProjects.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <section id="projects" className="relative scroll-mt-28 py-28 md:py-36">
      <div className="container-page">
        <SectionHeading
          eyebrow="03 — Projects"
          title="From notebook to"
          accent="production."
          description="Work across AI engineering, machine learning, data analytics and DevOps — every entry links to its own repository."
        />

        {/* ───────── discipline filter ───────── */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="mb-4 flex flex-wrap gap-2"
        >
          {(["All", ...categories] as const).map((c) => {
            const on = filter === c;
            const count =
              c === "All"
                ? projects.length + moreProjects.length
                : projects.filter((p) => p.category === c).length +
                  moreProjects.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(c)}
                className={cn(
                  "relative cursor-pointer rounded-full px-4 py-2 text-sm transition-colors duration-200",
                  on ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {on && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">
                  {c}
                  <span className="ml-1.5 text-faint">{count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ───────── featured panels ───────── */}
      <div>
        {shown.map((project, i) => (
          <ProjectPanel key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* ───────── additional repositories ───────── */}
      {shownMore.length > 0 && (
        <div className="container-page mt-24">
          <Reveal>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-accent/70" />
              <span className="label-mono text-accent-soft">Also on GitHub</span>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {shownMore.map((p, i) => (
              <Reveal key={p.repo} delay={i * 0.05}>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="view"
                  className="group flex h-full cursor-pointer flex-col rounded-2xl border border-white/[0.07] bg-surface/40 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-accent/30 hover:bg-surface/60"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="label-mono">{p.category}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      strokeWidth={1.8}
                    />
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {p.blurb}
                  </p>

                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {p.stack.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-white/[0.07] px-2 py-0.5 font-mono text-[10px] tracking-tight text-faint"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-12 flex justify-center">
            <MagneticButton href={profile.github} external variant="ghost">
              <GithubIcon className="h-4 w-4" />
              All repositories
            </MagneticButton>
          </Reveal>
        </div>
      )}
    </section>
  );
}

function ProjectPanel({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const numberY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const Visual = projectVisuals[project.visual];
  const flip = index % 2 === 1;

  return (
    <article
      ref={ref}
      className="container-page relative border-t border-white/[0.06] py-20 md:py-28"
    >
      <motion.span
        aria-hidden
        style={{ y: numberY }}
        className={cn(
          "pointer-events-none absolute top-10 font-display text-[7rem] leading-none italic text-white/[0.04] select-none md:text-[11rem]",
          flip ? "right-6" : "left-6",
        )}
      >
        {project.index}
      </motion.span>

      <div
        className={cn(
          "relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
          flip && "lg:[&>*:first-child]:order-2",
        )}
      >
        {/* ───────── copy ───────── */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={
            inView
              ? { opacity: 1, y: 0, filter: "blur(0px)" }
              : { opacity: 0, y: 30, filter: "blur(10px)" }
          }
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="h-px w-6"
              style={{
                background: `linear-gradient(to right, transparent, ${accentHex[project.accent]})`,
              }}
            />
            <span className="label-mono">Project {project.index}</span>
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase"
              style={{
                color: accentHex[project.accent],
                background: `rgba(${accentRGB[project.accent]}, 0.1)`,
              }}
            >
              {project.category}
            </span>
          </div>

          <h3 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {project.title}
          </h3>
          <p
            className="mt-2 font-display text-xl italic"
            style={{ color: accentHex[project.accent] }}
          >
            {project.subtitle}
          </p>

          <dl className="mt-8 space-y-5">
            <div>
              <dt className="label-mono mb-2">Problem</dt>
              <dd className="text-sm leading-relaxed text-muted">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="label-mono mb-2">Approach</dt>
              <dd className="text-sm leading-relaxed text-muted">
                {project.solution}
              </dd>
            </div>
          </dl>

          <ul className="mt-7 space-y-2 border-t border-white/[0.07] pt-6">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                <span
                  aria-hidden
                  className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full"
                  style={{ background: accentHex[project.accent] }}
                />
                {f}
              </li>
            ))}
          </ul>

          <ul className="mt-7 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li
                key={t}
                className="rounded-full border bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] tracking-tight text-muted transition-colors duration-200 hover:text-ink"
                style={{ borderColor: `rgba(${accentRGB[project.accent]}, 0.16)` }}
              >
                {t}
              </li>
            ))}
          </ul>

          {(project.repo || project.demo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="view"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-ink transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.04]"
                >
                  <GithubIcon className="h-4 w-4" />
                  View source
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="view"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-ink transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.04]"
                >
                  <ExternalLink className="h-4 w-4" strokeWidth={1.9} />
                  Live demo
                </a>
              )}
            </div>
          )}
        </motion.div>

        {/* ───────── visual ───────── */}
        <motion.div
          style={{ y: visualY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
          transition={{ duration: 1, ease: EASE, delay: 0.12 }}
        >
          <Visual accent={accentHex[project.accent]} />
        </motion.div>
      </div>
    </article>
  );
}
