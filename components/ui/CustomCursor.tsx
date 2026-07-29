"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/lib/useMediaQuery";

/* ---------------------------------------------------------------------------
   Dot + trailing ring. Position is written straight to the DOM inside a rAF
   loop, so moving the mouse never re-renders React.

   Label rules, driven by data attributes / element type:
     [data-cursor="view"]   → "VIEW"
     target="_blank"        → "↗"
     any other interactive  → ring expands
   Not rendered at all on touch devices or under reduced motion.
   --------------------------------------------------------------------------- */

export function CustomCursor() {
  const fine = useMediaQuery("(pointer: fine)");
  const calm = useMediaQuery("(prefers-reduced-motion: reduce)");
  const enabled = fine && !calm;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let scale = 1;
    let targetScale = 1;
    let raf = 0;
    // Stay invisible until the pointer actually moves — otherwise the ring
    // parks in the middle of the hero headline on load.
    let seen = false;

    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!seen) {
        seen = true;
        rx = mx;
        ry = my;
        ring.style.opacity = "1";
        dot.style.opacity = "1";
      }
    };

    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest?.(
        'a, button, [role="button"], input, textarea, [data-cursor]',
      ) as HTMLElement | null;

      if (!el) {
        targetScale = 1;
        label.textContent = "";
        return;
      }

      const kind = el.dataset.cursor;
      if (kind === "view") {
        targetScale = 2.8;
        label.textContent = "VIEW";
      } else if (el.getAttribute("target") === "_blank") {
        targetScale = 1.9;
        label.textContent = "↗";
      } else {
        // small chips and buttons — barely grow, so the ring never
        // swallows the thing it is pointing at
        targetScale = 1.5;
        label.textContent = "";
      }
    };

    const down = () => {
      scale *= 0.82;
    };

    const leave = () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };
    const enter = () => {
      if (!seen) return;
      ring.style.opacity = "1";
      dot.style.opacity = "1";
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      scale += (targetScale - scale) * 0.14;

      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
    };

    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={ringRef}
        // no backdrop-blur: over body text the ring reads as a smudge
        className="absolute top-0 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 opacity-0 transition-opacity duration-300"
      >
        <span
          ref={labelRef}
          className="font-mono text-[3.5px] font-medium tracking-[0.14em] text-ink"
        />
      </div>
      <div
        ref={dotRef}
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-accent-soft opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
