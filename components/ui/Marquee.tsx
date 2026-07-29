"use client";

import type { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Seamless CSS marquee. Two identical tracks sit side by side; each translates
 * its own full width plus one gap, so the hand-off is invisible.
 */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  gap = "2.5rem",
  className,
  pauseOnHover = true,
}: {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  gap?: string;
  className?: string;
  pauseOnHover?: boolean;
}) {
  const style = {
    "--gap": gap,
    "--duration": `${speed}s`,
    gap: "var(--gap)",
  } as CSSProperties;

  return (
    <div
      className={cn("mask-fade-x group flex overflow-hidden", className)}
      style={style}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn(
            "animate-marquee flex shrink-0 items-center",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
          )}
          style={{
            ...style,
            animationDirection: reverse ? "reverse" : "normal",
          }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
