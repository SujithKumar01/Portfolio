"use client";

import { useMotionValue, useMotionTemplate, motion } from "motion/react";
import type { ReactNode, MouseEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * Card whose border and surface pick up a radial glow that tracks the cursor.
 * Pure CSS mask over two stacked layers — no re-renders on mousemove.
 */
export function SpotlightCard({
  children,
  className,
  glow = "79, 125, 251",
  radius = 340,
}: {
  children: ReactNode;
  className?: string;
  /** rgb triplet string */
  glow?: string;
  radius?: number;
}) {
  const mouseX = useMotionValue(-9999);
  const mouseY = useMotionValue(-9999);

  function onMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  function onMouseLeave() {
    mouseX.set(-9999);
    mouseY.set(-9999);
  }

  const border = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, rgba(${glow}, 0.55), transparent 70%)`;
  const fill = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, rgba(${glow}, 0.10), transparent 70%)`;

  return (
    <div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.07]",
        "bg-surface/60 backdrop-blur-xl transition-colors duration-300",
        className,
      )}
    >
      {/* animated border glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: border,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: 1,
        }}
      />
      {/* interior wash */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: fill }}
      />
      {/* top hairline */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
