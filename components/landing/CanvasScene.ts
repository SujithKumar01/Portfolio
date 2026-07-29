/* ============================================================================
   CANVAS SCENE — the only requestAnimationFrame loop on the page

   Owns the canvas, the camera, the layer stack and every listener. React never
   re-renders because of scroll or pointer movement: the loop reads
   window.scrollY directly and writes to the canvas and to a handful of ref'd
   DOM nodes.

   Everything registered here is torn down by destroy(): rAF, listeners,
   ResizeObserver. No leaks.
   ============================================================================ */

import { resolveScene, scenes, type Scene } from "@/lib/scenes";
import type { Layer, Quality, SceneFrame } from "./scene";
import { clamp01, lerp, rgba } from "./scene";
import { CameraController } from "./CameraController";
import { ParticleField } from "./ParticleField";
import { NeuralNetwork } from "./NeuralNetwork";
import { DataStreams } from "./DataStreams";

export interface SceneTargets {
  /** Solid base colour layer. */
  base: HTMLElement | null;
  /** Blurred colour wash. */
  glow: HTMLElement | null;
  /** Technical grid. */
  grid: HTMLElement | null;
  /** Scene-tinted vignette. */
  vignette: HTMLElement | null;
}

function detectQuality(): Quality {
  const w = window.innerWidth;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (coarse && w < 820) return "low";
  if (coarse || w < 1100) return "medium";
  return "high";
}

export class CanvasScene {
  private ctx: CanvasRenderingContext2D;
  private camera = new CameraController();
  private network = new NeuralNetwork();
  private layers: Layer[];

  private w = 0;
  private h = 0;
  private dpr = 1;
  private quality: Quality = "high";

  private raf = 0;
  private running = false;
  private destroyed = false;

  /** Section-centre scroll offsets, one per scene. */
  private anchors: number[] = [];
  private excite = 0;
  private exciteTarget = 0;

  private readonly reducedQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );
  private readonly coarseQuery = window.matchMedia("(pointer: coarse)");

  private resizeTimer = 0;
  private anchorTimer = 0;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly targets: SceneTargets,
  ) {
    const ctx = canvas.getContext("2d", { alpha: true });
    // Caller checks canDraw() and shows the CSS fallback if this failed.
    if (!ctx) throw new Error("2d context unavailable");
    this.ctx = ctx;

    const particles = new ParticleField();
    const streams = new DataStreams(this.network);
    // Draw order is depth order: field behind, network, then packets on top.
    // DataStreams MUST follow NeuralNetwork — it reads that frame's cache.
    this.layers = [particles, this.network, streams];

    this.measure();
    this.bind();
  }

  /* ── lifecycle ──────────────────────────────────────────────────────── */

  private bind() {
    window.addEventListener("resize", this.onResize, { passive: true });
    window.addEventListener("orientationchange", this.onResize, { passive: true });
    document.addEventListener("visibilitychange", this.onVisibility);
    if (!this.coarseQuery.matches) {
      window.addEventListener("pointermove", this.onPointer, { passive: true });
      document.addEventListener("pointerleave", this.onPointerLeave);
    }
    this.reducedQuery.addEventListener("change", this.onReducedChange);

    // Sections mount after this constructor in some render orders.
    this.anchorTimer = window.setTimeout(this.measureAnchors, 600);
  }

  start() {
    if (this.running || this.destroyed) return;

    // A page opened in a background tab shouldn't burn frames unseen — but it
    // also shouldn't sit on an empty canvas, or switching to the tab shows a
    // blank flash before the first frame lands. So: paint once, then park.
    if (document.hidden) {
      this.renderOnce();
      return;
    }

    this.running = true;
    this.raf = requestAnimationFrame(this.frame);
  }

  /** Draw a single frame outside the loop. */
  private renderOnce() {
    this.running = true;
    this.frame(performance.now());
    this.stop();
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  destroy() {
    this.destroyed = true;
    this.stop();
    window.clearTimeout(this.resizeTimer);
    window.clearTimeout(this.anchorTimer);
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("orientationchange", this.onResize);
    document.removeEventListener("visibilitychange", this.onVisibility);
    window.removeEventListener("pointermove", this.onPointer);
    document.removeEventListener("pointerleave", this.onPointerLeave);
    this.reducedQuery.removeEventListener("change", this.onReducedChange);
  }

  /** Nudged by HeroContent when a CTA is hovered. */
  setExcite(v: number) {
    this.exciteTarget = clamp01(v);
  }

  /* ── handlers (arrow props so removeEventListener matches) ───────────── */

  private onResize = () => {
    window.clearTimeout(this.resizeTimer);
    this.resizeTimer = window.setTimeout(() => this.measure(), 150);
  };

  private onVisibility = () => {
    if (document.hidden) this.stop();
    else this.start();
  };

  private onPointer = (e: PointerEvent) => {
    this.camera.setPointer(
      (e.clientX / window.innerWidth) * 2 - 1,
      (e.clientY / window.innerHeight) * 2 - 1,
    );
  };

  private onPointerLeave = () => this.camera.resetPointer();

  private onReducedChange = () => this.measure();

  /* ── sizing ─────────────────────────────────────────────────────────── */

  private measure() {
    if (this.destroyed) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.quality = detectQuality();

    this.canvas.width = Math.floor(this.w * this.dpr);
    this.canvas.height = Math.floor(this.h * this.dpr);
    this.canvas.style.width = `${this.w}px`;
    this.canvas.style.height = `${this.h}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    this.camera.setQuality(this.quality);
    this.camera.setViewportHeight(this.h);
    for (const l of this.layers) l.resize(this.w, this.h, this.quality);

    this.measureAnchors();
  }

  private measureAnchors = () => {
    if (this.destroyed) return;
    this.anchors = scenes.map((s) => {
      const el = document.getElementById(s.section);
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      return r.top + window.scrollY + r.height / 2 - this.h / 2;
    });
  };

  /** Smoothed scroll → fractional index into `scenes`. */
  private sceneIndex(scroll: number) {
    const a = this.anchors;
    if (a.length === 0) return 0;
    if (scroll <= a[0]) return 0;
    for (let i = 0; i < a.length - 1; i++) {
      if (scroll < a[i + 1]) {
        const span = a[i + 1] - a[i];
        return span > 0 ? i + (scroll - a[i]) / span : i;
      }
    }
    return a.length - 1;
  }

  /* ── the loop ───────────────────────────────────────────────────────── */

  private frame = (now: number) => {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.frame);

    const reduced = this.reducedQuery.matches;
    this.camera.update(window.scrollY, reduced);
    this.excite = lerp(this.excite, reduced ? 0 : this.exciteTarget, 0.08);

    const scene = resolveScene(this.sceneIndex(this.camera.smoothedScroll));
    const lean = this.camera.pointerLean;

    const f: SceneFrame = {
      ctx: this.ctx,
      w: this.w,
      h: this.h,
      camera: this.camera.camera,
      scene,
      progress: this.camera.progress,
      time: now * 0.001,
      reduced,
      quality: this.quality,
      pointerX: lean.x,
      pointerY: lean.y,
      excite: this.excite,
    };

    this.ctx.clearRect(0, 0, this.w, this.h);
    for (const l of this.layers) l.draw(f);

    this.paintDom(scene, f.progress);
  };

  /**
   * The four DOM layers behind the canvas. Each is a single element, so this
   * is a handful of style writes — not a cascade across the document.
   */
  private paintDom(scene: Scene, progress: number) {
    const t = this.targets;
    if (t.base) t.base.style.backgroundColor = rgba(scene.bg, 1);

    if (t.grid) {
      // The grid recedes as the journey starts — the environment opens out.
      t.grid.style.opacity = String(scene.grid * 0.22 * (1 - progress * 0.35));
    }

    if (t.glow) {
      const lift = 1 + progress * 0.25;
      t.glow.style.background =
        `radial-gradient(ellipse 75% 60% at 50% 38%, ${rgba(scene.color, 0.26 * lift)}, transparent 72%),` +
        `radial-gradient(ellipse 65% 55% at 14% 10%, ${rgba(scene.accent, 0.22)}, transparent 74%),` +
        `radial-gradient(ellipse 60% 55% at 88% 82%, ${rgba(scene.accent, 0.16)}, transparent 76%)`;
    }

    if (t.vignette) {
      t.vignette.style.background = `radial-gradient(ellipse 95% 68% at 50% 42%, transparent 26%, ${rgba(scene.bg, 0.88)} 100%)`;
    }
  }
}
