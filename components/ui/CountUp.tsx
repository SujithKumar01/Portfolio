"use client";

import {
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Springs from 0 to `value` the first time it scrolls into view.
 * Writes straight to the DOM node rather than through React state — one
 * paint per frame instead of one render per frame.
 */
export function CountUp({
  value,
  suffix = "",
  decimals,
  className,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();

  const places = decimals ?? (Number.isInteger(value) ? 0 : 1);
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 18, mass: 0.8 });

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      if (ref.current) ref.current.textContent = value.toFixed(places) + suffix;
      return;
    }
    mv.set(value);
  }, [inView, reduce, value, places, suffix, mv]);

  useEffect(
    () =>
      spring.on("change", (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(places) + suffix;
      }),
    [spring, places, suffix],
  );

  return (
    <span ref={ref} className={className}>
      {(0).toFixed(places)}
      {suffix}
    </span>
  );
}
