"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useInView } from "motion/react";
import { MapPin } from "lucide-react";
import { experience } from "@/data/experience";
import { EASE } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Experience() {
  const rail = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: rail,
    offset: ["start 65%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="container-page scroll-mt-28 py-28 md:py-36"
    >
      <SectionHeading
        eyebrow="02 — Experience"
        title="Where the work"
        accent="shipped."
        description="Four roles across audio intelligence, data science, and applied deep learning — each one ending in something that ran in production."
      />

      <div ref={rail} className="relative">
        {/* rail track */}
        <div
          aria-hidden
          className="absolute top-2 bottom-2 left-[7px] w-px bg-white/[0.08] md:left-[calc(9rem+7px)]"
        />
        {/* rail fill — draws as the section scrolls */}
        <motion.div
          aria-hidden
          style={{ scaleY }}
          className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gradient-to-b from-accent via-cyan to-violet md:left-[calc(9rem+7px)]"
        />

        <ol className="space-y-5">
          {experience.map((job, i) => (
            <TimelineRow key={`${job.company}-${job.period}`} job={job} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function TimelineRow({
  job,
  index,
}: {
  job: (typeof experience)[number];
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
      animate={
        inView
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : { opacity: 0, y: 30, filter: "blur(8px)" }
      }
      transition={{ duration: 0.75, ease: EASE, delay: index * 0.05 }}
      className="relative flex flex-col gap-4 pl-9 md:flex-row md:gap-0 md:pl-0"
    >
      {/* period gutter (desktop) */}
      <div className="hidden w-36 shrink-0 pt-6 pr-8 text-right md:block">
        <span className="label-mono block leading-relaxed">{job.period}</span>
        <span className="mt-2 block text-xs text-faint">{job.type}</span>
      </div>

      {/* node */}
      <span
        aria-hidden
        className="absolute top-7 left-0 flex h-[15px] w-[15px] items-center justify-center md:left-36"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: index * 0.05 + 0.2 }}
          className="h-[15px] w-[15px] rounded-full border-2 border-accent bg-canvas"
        />
      </span>

      <SpotlightCard className="w-full p-7 md:ml-8 md:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {job.role}
          </h3>
          <span className="text-sm font-medium text-accent-soft">
            {job.company}
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-faint">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3" strokeWidth={1.8} />
            {job.location}
          </span>
          <span className="md:hidden">{job.period}</span>
        </div>

        <ul className="mt-5 space-y-3">
          {job.points.map((point, j) => (
            <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted">
              <span
                aria-hidden
                className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent/60"
              />
              {point}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2">
          {job.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] tracking-tight text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </SpotlightCard>
    </motion.li>
  );
}
