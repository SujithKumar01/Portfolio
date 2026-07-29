"use client";

import { motion, useScroll, useTransform } from "motion/react";

/**
 * "SCROLL TO EXPLORE" with a drawing line. Fades out on the first scroll —
 * driven by scroll position rather than a timer, so it never lingers after the
 * user has already moved.
 */
export function ScrollCue() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 140], [1, 0]);
  const y = useTransform(scrollY, [0, 140], [0, 16]);

  return (
    // In normal flow, not absolutely positioned: the hero ends with a stats
    // grid and a ticker, and an absolute cue pinned to the section bottom
    // landed on top of them.
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none flex flex-col items-center gap-3"
    >
      <span className="label-mono">Scroll to explore</span>
      <span className="relative block h-10 w-px overflow-hidden bg-white/10">
        <motion.span
          className="absolute inset-x-0 top-0 block h-1/2 bg-gradient-to-b from-transparent via-accent-soft to-transparent"
          animate={{ y: ["-100%", "200%"] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 0.3,
          }}
        />
      </span>
    </motion.div>
  );
}
