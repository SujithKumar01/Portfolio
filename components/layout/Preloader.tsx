"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/utils";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { profile } from "@/data/config";

/**
 * Brief counter curtain on first paint. Skipped entirely for reduced-motion
 * users, and never holds the page for more than ~0.85s.
 */
export function Preloader() {
  const prefersCalm = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (prefersCalm) return;

    const tick = setInterval(() => {
      setPct((p) => Math.min(100, p + Math.max(2, (100 - p) * 0.22)));
    }, 22);

    const finish = setTimeout(() => {
      clearInterval(tick);
      setPct(100);
      setDone(true);
    }, 850);

    return () => {
      clearInterval(tick);
      clearTimeout(finish);
    };
  }, [prefersCalm]);

  if (prefersCalm) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-canvas"
        >
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex flex-col items-center gap-6"
          >
            <span className="label-mono">{profile.title}</span>
            <span className="text-gradient-accent font-display text-6xl italic tabular-nums">
              {Math.round(pct)}
            </span>
            <div className="h-px w-40 overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-accent to-cyan"
                style={{ width: `${pct}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
