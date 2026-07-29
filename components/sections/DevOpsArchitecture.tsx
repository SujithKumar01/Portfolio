"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import {
  Activity,
  Boxes,
  Cloud,
  Database,
  GitBranch,
  Hexagon,
  Package,
  TerminalSquare,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { pipeline } from "@/data/skills";
import { EASE } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<string, LucideIcon> = {
  terminal: TerminalSquare,
  git: GitBranch,
  workflow: Workflow,
  container: Boxes,
  package: Package,
  hexagon: Hexagon,
  cloud: Cloud,
  database: Database,
  activity: Activity,
};

/**
 * The CloudNotes delivery path, rendered as a living architecture.
 * The connecting rail fills with scroll; packets travel it continuously.
 */
export function DevOpsArchitecture() {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const fill = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="devops" className="relative scroll-mt-28 py-28 md:py-36">
      <div className="container-page">
        <SectionHeading
          eyebrow="05 — Delivery"
          title="A model isn't done until it's"
          accent="deployed."
          description="The path a change takes from my editor to a running, observable service — the architecture behind CloudNotes."
        />

        <div ref={ref} className="relative">
          {/* ─── desktop: horizontal rail ─── */}
          <div className="hidden lg:block">
            <div className="relative px-4 py-16">
              <div
                aria-hidden
                className="absolute top-1/2 right-4 left-4 h-px -translate-y-1/2 bg-white/[0.08]"
              />
              <motion.div
                aria-hidden
                style={{ scaleX: fill }}
                className="absolute top-1/2 right-4 left-4 h-px origin-left -translate-y-1/2 bg-gradient-to-r from-accent via-cyan to-violet"
              />

              {/* travelling packets */}
              {!calm &&
                [0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_12px_rgba(34,211,238,0.9)]"
                    initial={{ left: "1rem", opacity: 0 }}
                    animate={{
                      left: ["1rem", "calc(100% - 1rem)"],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      delay: i * 1.5,
                      ease: "linear",
                    }}
                  />
                ))}

              <ol className="relative flex justify-between">
                {pipeline.map((stage, i) => {
                  const Icon = icons[stage.icon] ?? Boxes;
                  return (
                    <motion.li
                      key={stage.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.6, ease: EASE, delay: i * 0.07 }}
                      className="group flex w-[11%] flex-col items-center text-center"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-canvas transition-colors duration-300 group-hover:border-accent/50 group-hover:bg-accent/[0.08]">
                        <Icon
                          className="h-5 w-5 text-accent-soft"
                          strokeWidth={1.7}
                        />
                      </div>
                      <p className="mt-4 text-sm font-medium text-ink">
                        {stage.label}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-faint">
                        {stage.detail}
                      </p>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* ─── mobile: vertical rail ─── */}
          <div className="lg:hidden">
            <div className="relative py-4 pl-12">
              <div
                aria-hidden
                className="absolute top-2 bottom-2 left-[23px] w-px bg-white/[0.08]"
              />
              <motion.div
                aria-hidden
                style={{ scaleY: fill }}
                className="absolute top-2 bottom-2 left-[23px] w-px origin-top bg-gradient-to-b from-accent via-cyan to-violet"
              />

              <ol className="space-y-6">
                {pipeline.map((stage, i) => {
                  const Icon = icons[stage.icon] ?? Boxes;
                  return (
                    <motion.li
                      key={stage.id}
                      initial={{ opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.55, ease: EASE, delay: i * 0.05 }}
                      className="relative flex items-center gap-4"
                    >
                      <div className="absolute -left-12 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-canvas">
                        <Icon
                          className="h-5 w-5 text-accent-soft"
                          strokeWidth={1.7}
                        />
                      </div>
                      <div className="pl-2">
                        <p className="text-sm font-medium text-ink">{stage.label}</p>
                        <p className="mt-0.5 text-xs text-faint">{stage.detail}</p>
                      </div>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted"
        >
          A push to <span className="font-mono text-accent-soft">main</span>{" "}
          triggers the workflow: it builds a multi-architecture image, publishes
          it to Docker Hub, then updates the running deployment on the K3s
          cluster — so shipping a change never means editing a server by hand.
        </motion.p>
      </div>
    </section>
  );
}
