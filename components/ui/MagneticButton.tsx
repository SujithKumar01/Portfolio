"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import type { ReactNode, MouseEvent } from "react";
import { cn } from "@/lib/utils";

/**
 * Anchor that leans toward the cursor, then springs back.
 * `variant="primary"` adds a conic shimmer ring.
 */
export function MagneticButton({
  children,
  href,
  download,
  external,
  variant = "primary",
  className,
  strength = 0.35,
}: {
  children: ReactNode;
  href: string;
  download?: boolean;
  external?: boolean;
  variant?: "primary" | "ghost";
  className?: string;
  strength?: number;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  function onMove(e: MouseEvent<HTMLAnchorElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  const isPrimary = variant === "primary";

  return (
    <motion.a
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden",
        "rounded-full px-7 py-3.5 text-sm font-medium tracking-tight",
        "transition-colors duration-300",
        isPrimary
          ? "bg-ink text-canvas hover:bg-white"
          : "border border-white/15 text-ink hover:border-white/35 hover:bg-white/[0.04]",
        className,
      )}
    >
      {isPrimary && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-accent/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
      )}
      <span className="relative flex items-center gap-2">{children}</span>
    </motion.a>
  );
}
