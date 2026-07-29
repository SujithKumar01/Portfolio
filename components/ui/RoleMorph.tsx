"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE, cn } from "@/lib/utils";

/**
 * Cycles job titles with a clip-path wipe — not a typewriter.
 * Under reduced motion it renders the full list statically instead of cycling.
 */
export function RoleMorph({
  roles,
  interval = 2600,
  className,
}: {
  roles: readonly string[];
  interval?: number;
  className?: string;
}) {
  const calm = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (calm) return;
    const id = setInterval(() => setI((v) => (v + 1) % roles.length), interval);
    return () => clearInterval(id);
  }, [calm, interval, roles.length]);

  if (calm) {
    return (
      <span className={cn("text-gradient-accent font-display italic", className)}>
        {roles.join(" · ")}
      </span>
    );
  }

  return (
    <span
      // padding widens the clip box so ascenders/descenders aren't shaved;
      // the negative margin keeps the line box the same height
      className={cn(
        "relative inline-grid -my-[0.2em] overflow-hidden py-[0.2em] align-bottom",
        className,
      )}
      // reserve the width of the longest role so the line never reflows
      style={{ gridTemplateAreas: '"slot"' }}
    >
      {/* invisible sizer */}
      <span
        aria-hidden
        className="invisible font-display italic whitespace-nowrap"
        style={{ gridArea: "slot" }}
      >
        {roles.reduce((a, b) => (a.length >= b.length ? a : b))}
      </span>

      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i]}
          style={{ gridArea: "slot" }}
          className="text-gradient-accent font-display italic whitespace-nowrap"
          initial={{ y: "0.85em", opacity: 0, filter: "blur(10px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-0.85em", opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.62, ease: EASE }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>

      <span className="sr-only">{roles.join(", ")}</span>
    </span>
  );
}
