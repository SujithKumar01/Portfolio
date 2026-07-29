"use client";

import { useEffect, useRef } from "react";
import { CanvasScene } from "@/components/landing/CanvasScene";

/**
 * Mounts the one canvas scene behind the whole page and hands it the four DOM
 * layers it paints (base colour, colour wash, grid, vignette).
 *
 * This component holds no animation state — see CanvasScene. If a 2D context
 * can't be acquired, `failed` flips and a static gradient stands in, so the
 * page is never damaged by a missing visual effect.
 */
export function CinematicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let scene: CanvasScene;
    try {
      scene = new CanvasScene(canvas, {
        base: baseRef.current,
        glow: glowRef.current,
        grid: gridRef.current,
        vignette: vignetteRef.current,
      });
    } catch {
      // No 2D context. Leave the static gradient showing and hide the dead
      // canvas. Handled imperatively rather than via state so this effect
      // never triggers a cascading re-render.
      canvas.style.display = "none";
      return;
    }

    // Canvas is live — retire the stand-in.
    if (fallbackRef.current) fallbackRef.current.style.display = "none";

    scene.start();
    // Expose only the hover hook the hero needs — not the whole scene.
    window.__sceneExcite = (v: number) => scene.setExcite(v);

    return () => {
      delete window.__sceneExcite;
      scene.destroy();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-canvas">
      {/* base hue — travels through indigo → ocean → teal → violet */}
      <div ref={baseRef} className="absolute inset-0 bg-canvas" />

      {/* colour wash */}
      <div ref={glowRef} className="absolute inset-0 blur-[90px]" />

      {/* technical grid */}
      <div
        ref={gridRef}
        className="absolute inset-0"
        style={{
          opacity: 0.1,
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px)," +
            "linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 70% at 50% 45%, #000 25%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 70% at 50% 45%, #000 25%, transparent 80%)",
        }}
      />

      {/* Static stand-in, rendered first so it also covers the pre-hydration
          frame. The effect hides it as soon as the canvas is confirmed live,
          and leaves it in place if the 2D context is unavailable. */}
      <div
        ref={fallbackRef}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 35%, rgba(79,125,251,0.22), transparent 70%)," +
            "radial-gradient(ellipse 60% 50% at 15% 12%, rgba(34,211,238,0.16), transparent 72%)",
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* vignette, tinted to the scene rather than to black */}
      <div ref={vignetteRef} className="absolute inset-0" />
    </div>
  );
}
