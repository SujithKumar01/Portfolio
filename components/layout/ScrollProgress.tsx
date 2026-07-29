"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Minimal vertical progress rail, pinned to the right edge.
 * Hidden below `lg` where horizontal space is scarce, and hidden from
 * assistive tech — it duplicates information the scrollbar already conveys.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  // Stay out of the way until the journey has actually started.
  const opacity = useTransform(scrollYProgress, [0, 0.02, 0.97, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      aria-hidden
      style={{ opacity }}
      className="pointer-events-none fixed top-1/2 right-6 z-[70] hidden h-40 w-px -translate-y-1/2 bg-white/10 lg:block"
    >
      <motion.div
        style={{ scaleY }}
        className="h-full w-full origin-top bg-gradient-to-b from-accent via-cyan to-violet"
      />
    </motion.div>
  );
}
