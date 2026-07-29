/* ============================================================================
   SCENE SYSTEM

   The background is ONE persistent particle field, not seven different
   backgrounds. Each scene is a set of parameters; scroll position produces a
   fractional index into this array, and every parameter is linearly
   interpolated between the two neighbouring scenes.

   The result is that particles never unmount or reset — the same field
   physically travels from the hero to the contact section, changing density,
   direction, colour and connectedness on the way. That is what makes the page
   read as one continuous journey rather than seven stacked sections.
   ============================================================================ */

export type RGB = [number, number, number];

export interface Scene {
  id: string;
  /** DOM id of the section this scene belongs to. */
  section: string;
  /** 0–1 multiplier over the particle budget. */
  density: number;
  /** Global velocity multiplier. */
  speed: number;
  /** Constant drift, px/frame at speed 1. Gives the field a travel direction. */
  drift: [number, number];
  /** Max px distance at which two particles are joined by a line. */
  link: number;
  /** Opacity of connection lines. */
  linkAlpha: number;
  /** Particle radius in px. */
  size: number;
  /** Field colour, and the colour links fade toward. */
  color: RGB;
  accent: RGB;
  /** Technical grid overlay strength. */
  grid: number;
  /** Additive glow around particles. */
  glow: number;
  /**
   * The page's base colour for this scene. Deep and saturated rather than
   * black — this is what stops the site reading as a flat dark theme. Kept
   * dark enough that ink/muted/faint all still clear WCAG AA on top.
   */
  bg: RGB;
}

const INDIGO: RGB = [79, 125, 251];
const CYAN: RGB = [34, 211, 238];
const VIOLET: RGB = [167, 139, 250];
const ICE: RGB = [125, 211, 252];

export const scenes: Scene[] = [
  {
    // DATA — a calm neural field, slowly rising.
    id: "hero",
    section: "top",
    density: 0.72,
    speed: 0.55,
    drift: [0.04, -0.16],
    link: 104,
    linkAlpha: 0.4,
    size: 1.5,
    color: INDIGO,
    accent: CYAN,
    grid: 0.5,
    glow: 1,
    bg: [13, 18, 38],
  },
  {
    // The field begins to fall — data starting to move through a system.
    id: "about",
    section: "about",
    density: 0.85,
    speed: 0.9,
    drift: [-0.05, 0.3],
    link: 86,
    linkAlpha: 0.42,
    size: 1.4,
    color: INDIGO,
    accent: ICE,
    grid: 0.35,
    glow: 0.9,
    bg: [10, 21, 40],
  },
  {
    // Career timeline — the field travels sideways, sparsely linked.
    id: "experience",
    section: "experience",
    density: 0.6,
    speed: 1.05,
    drift: [0.42, 0.04],
    link: 72,
    linkAlpha: 0.3,
    size: 1.3,
    color: ICE,
    accent: CYAN,
    grid: 0.28,
    glow: 0.7,
    bg: [9, 24, 38],
  },
  {
    // Projects — structured, technical, grid-forward.
    id: "projects",
    section: "projects",
    density: 0.5,
    speed: 0.7,
    drift: [0.16, -0.1],
    link: 98,
    linkAlpha: 0.22,
    size: 1.2,
    color: CYAN,
    accent: INDIGO,
    grid: 0.85,
    glow: 0.55,
    bg: [8, 26, 36],
  },
  {
    // Skills — dense constellation, highly connected.
    id: "skills",
    section: "skills",
    density: 1,
    speed: 0.85,
    drift: [-0.12, -0.2],
    link: 108,
    linkAlpha: 0.45,
    size: 1.5,
    color: VIOLET,
    accent: CYAN,
    grid: 0.3,
    glow: 1.15,
    bg: [24, 16, 44],
  },
  {
    // Deployment — directed flow, like packets down a pipeline.
    id: "devops",
    section: "devops",
    density: 0.78,
    speed: 1.5,
    drift: [0.62, 0.05],
    link: 80,
    linkAlpha: 0.35,
    size: 1.3,
    color: CYAN,
    accent: VIOLET,
    grid: 0.7,
    glow: 0.85,
    bg: [8, 28, 42],
  },
  {
    // Education — settling.
    id: "education",
    section: "education",
    density: 0.55,
    speed: 0.5,
    drift: [-0.08, -0.12],
    link: 88,
    linkAlpha: 0.32,
    size: 1.3,
    color: VIOLET,
    accent: INDIGO,
    grid: 0.25,
    glow: 0.7,
    bg: [21, 15, 40],
  },
  {
    // Contact — quiet, sparse, still.
    id: "contact",
    section: "contact",
    density: 0.34,
    speed: 0.32,
    drift: [0.02, -0.07],
    link: 98,
    linkAlpha: 0.26,
    size: 1.4,
    color: INDIGO,
    accent: ICE,
    grid: 0.12,
    glow: 0.6,
    bg: [12, 17, 36],
  },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const lerpRGB = (a: RGB, b: RGB, t: number): RGB => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];

/** Smoothstep — removes the visible "kink" at scene boundaries. */
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * Resolve a fractional scene index (e.g. 2.37) into a concrete parameter set.
 */
export function resolveScene(index: number): Scene {
  const clamped = Math.max(0, Math.min(scenes.length - 1, index));
  const i = Math.floor(clamped);
  const j = Math.min(scenes.length - 1, i + 1);
  const t = ease(clamped - i);
  const a = scenes[i];
  const b = scenes[j];

  return {
    id: a.id,
    section: a.section,
    density: lerp(a.density, b.density, t),
    speed: lerp(a.speed, b.speed, t),
    drift: [lerp(a.drift[0], b.drift[0], t), lerp(a.drift[1], b.drift[1], t)],
    link: lerp(a.link, b.link, t),
    linkAlpha: lerp(a.linkAlpha, b.linkAlpha, t),
    size: lerp(a.size, b.size, t),
    color: lerpRGB(a.color, b.color, t),
    accent: lerpRGB(a.accent, b.accent, t),
    grid: lerp(a.grid, b.grid, t),
    glow: lerp(a.glow, b.glow, t),
    bg: lerpRGB(a.bg, b.bg, t),
  };
}

export const rgba = (c: RGB, alpha: number) =>
  `rgba(${c[0] | 0}, ${c[1] | 0}, ${c[2] | 0}, ${alpha})`;
