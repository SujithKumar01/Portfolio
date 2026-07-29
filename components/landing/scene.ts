/* ============================================================================
   SHARED SCENE CONTRACT + PROJECTION MATH

   Every visual layer (particles, network, data streams) is a plain class with
   `resize()` and `draw(frame)`. They never touch React, never allocate inside
   draw, and share one camera and one canvas context.
   ============================================================================ */

import type { Scene } from "@/lib/scenes";

export interface Camera {
  x: number;
  y: number;
  z: number;
  /** Radians. Kept tiny — this is a lean, never a shake. */
  roll: number;
}

/** Quality tier, derived from viewport and input type. */
export type Quality = "high" | "medium" | "low";

export interface SceneFrame {
  ctx: CanvasRenderingContext2D;
  /** CSS pixels. */
  w: number;
  h: number;
  camera: Camera;
  /** Interpolated whole-page scene parameters (colour, density, link, …). */
  scene: Scene;
  /** Landing journey, 0 at the top → 1 once the hero has scrolled away. */
  progress: number;
  /** Seconds. */
  time: number;
  reduced: boolean;
  quality: Quality;
  /** Pointer in normalised −1..1, already eased. Zeroed on touch/reduced. */
  pointerX: number;
  pointerY: number;
  /** 0..1 — rises while a CTA is hovered, so layers can react. */
  excite: number;
}

export interface Layer {
  resize(w: number, h: number, quality: Quality): void;
  draw(f: SceneFrame): void;
}

/** Focal length. Larger = narrower, less distorted lens. */
export const FOCAL = 820;
/** Nothing is drawn closer than this. */
export const NEAR = 170;

export interface Projected {
  x: number;
  y: number;
  /** Perspective scale factor. */
  k: number;
  /** Distance in front of the camera. */
  dz: number;
  visible: boolean;
}

/**
 * Perspective-project a world point, including camera roll.
 * Writes into `out` so callers can reuse one object per point per frame.
 */
export function project(
  f: SceneFrame,
  x: number,
  y: number,
  z: number,
  out: Projected,
): Projected {
  const dz = z - f.camera.z;
  if (dz <= NEAR) {
    out.visible = false;
    out.dz = dz;
    return out;
  }
  const k = FOCAL / dz;
  let px = (x - f.camera.x) * k;
  let py = (y - f.camera.y) * k;

  if (f.camera.roll !== 0) {
    const c = Math.cos(f.camera.roll);
    const s = Math.sin(f.camera.roll);
    const rx = px * c - py * s;
    py = px * s + py * c;
    px = rx;
  }

  out.x = f.w / 2 + px;
  out.y = f.h / 2 + py;
  out.k = k;
  out.dz = dz;
  // generous margin so large near points don't pop at the edges
  out.visible = out.x > -200 && out.x < f.w + 200 && out.y > -200 && out.y < f.h + 200;
  return out;
}

export const newProjected = (): Projected => ({
  x: 0,
  y: 0,
  k: 0,
  dz: 0,
  visible: false,
});

/* ── easing / interpolation ───────────────────────────────────────────────── */

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export const smoothstep = (t: number) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};

export const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

/** Map v from [a,b] onto 0..1, smoothed. */
export const ramp = (v: number, a: number, b: number) =>
  smoothstep((v - a) / (b - a || 1));

/** rgba() from an [r,g,b] triplet without allocating a string array. */
export const rgba = (c: readonly number[], alpha: number) =>
  `rgba(${c[0] | 0}, ${c[1] | 0}, ${c[2] | 0}, ${alpha})`;
