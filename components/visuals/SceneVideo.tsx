"use client";

import { useEffect, useRef, useState } from "react";
import { scenes } from "@/lib/scenes";
import { sceneVideos } from "@/data/config";

/* ---------------------------------------------------------------------------
   OPTIONAL cinematic video layer.

   Drop files at the paths in `sceneVideos` and they light up automatically.
   If a file is missing the layer simply never mounts it — the canvas field in
   <CinematicBackground /> is the always-present fallback, so the page looks
   complete and never errors with an empty /public/videos directory.

   Only the current and next scene's videos are ever in the DOM.
   --------------------------------------------------------------------------- */

type Available = Record<string, string>;

export function SceneVideo() {
  const [available, setAvailable] = useState<Available>({});
  const [active, setActive] = useState(0);
  const layerRef = useRef<HTMLDivElement>(null);

  // ---- probe once, cheaply -------------------------------------------------
  useEffect(() => {
    let cancelled = false;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData === true;
    // Don't fetch video on reduced-motion or data-saver.
    if (calm.matches || saveData) return;

    (async () => {
      const found: Available = {};
      await Promise.all(
        Object.entries(sceneVideos).map(async ([scene, src]) => {
          try {
            const res = await fetch(src, { method: "HEAD" });
            if (res.ok) found[scene] = src;
          } catch {
            /* absent — fall back to the canvas field */
          }
        }),
      );
      if (!cancelled && Object.keys(found).length) setAvailable(found);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // ---- track which scene owns the viewport --------------------------------
  useEffect(() => {
    if (!Object.keys(available).length) return;

    const sections = scenes
      .map((s) => document.getElementById(s.section))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!top) return;
        const i = scenes.findIndex((s) => s.section === top.target.id);
        if (i >= 0) setActive(i);
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.3, 0.6, 1] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [available]);

  if (!Object.keys(available).length) return null;

  const current = scenes[active];
  const next = scenes[Math.min(scenes.length - 1, active + 1)];
  const mounted = [current, next].filter(
    (s, i, arr) => arr.findIndex((x) => x.id === s.id) === i,
  );

  return (
    <div ref={layerRef} aria-hidden className="pointer-events-none fixed inset-0 -z-20">
      {mounted.map((scene) => {
        const src = available[scene.id];
        if (!src) return null;
        return (
          <video
            key={scene.id}
            src={src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out"
            style={{
              opacity: scene.id === current.id ? 0.28 : 0,
              filter: "saturate(0.7) brightness(0.55)",
            }}
          />
        );
      })}
      {/* readability overlay */}
      <div className="absolute inset-0 bg-canvas/55" />
    </div>
  );
}
