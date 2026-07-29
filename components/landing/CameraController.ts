/* ============================================================================
   CAMERA CONTROLLER

   Scroll is the only input to the journey. Two separate quantities come out:

   • camera.z — a monotonic forward flight driven by total page scroll, so the
     whole page is one continuous move rather than per-section animations.
   • x / y / roll — an organic path: two out-of-phase sine terms plus pointer
     lean. Never a straight line, never a shake.

   Scroll is low-pass filtered before use. Lenis already smooths the *actual*
   scroll position; this second filter removes the residual step quantisation
   from wheel and trackpad events, which is what shows up as jitter in the
   projection.
   ============================================================================ */

import type { Camera, Quality } from "./scene";
import { clamp01, lerp } from "./scene";

/** World units travelled per pixel scrolled. */
const SCROLL_TO_Z = 0.55;

const DRIFT = { high: 1, medium: 0.6, low: 0.3 } as const;

export class CameraController {
  readonly camera: Camera = { x: 0, y: 0, z: 0, roll: 0 };

  /** Filtered scroll offset in px. */
  private scroll = 0;
  /** Landing journey 0..1. */
  private _progress = 0;

  private pointerTargetX = 0;
  private pointerTargetY = 0;
  private pointerX = 0;
  private pointerY = 0;

  private quality: Quality = "high";
  private viewportH = 800;
  private primed = false;

  setQuality(q: Quality) {
    this.quality = q;
  }

  setViewportHeight(h: number) {
    this.viewportH = Math.max(1, h);
  }

  setPointer(nx: number, ny: number) {
    this.pointerTargetX = nx;
    this.pointerTargetY = ny;
  }

  resetPointer() {
    this.pointerTargetX = 0;
    this.pointerTargetY = 0;
  }

  get progress() {
    return this._progress;
  }

  get smoothedScroll() {
    return this.scroll;
  }

  get pointerLean() {
    return { x: this.pointerX, y: this.pointerY };
  }

  /**
   * @param rawScroll window.scrollY
   * @param reduced   prefers-reduced-motion
   */
  update(rawScroll: number, reduced: boolean) {
    // Snap on the first frame so a deep-link / restored scroll position
    // doesn't animate the camera in from zero.
    if (!this.primed) {
      this.scroll = rawScroll;
      this.primed = true;
    }
    this.scroll = lerp(this.scroll, rawScroll, 0.12);

    // Landing progress. Spread over ~1.5 viewports rather than one: the hero
    // section is taller than the fold (stats + ticker below it), and the
    // journey's beats — network emerging, wiring up, data flowing — need room
    // to land in sequence instead of firing all at once.
    this._progress = clamp01(this.scroll / (this.viewportH * 1.5));

    if (reduced) {
      this.camera.x = 0;
      this.camera.y = 0;
      this.camera.z = 0;
      this.camera.roll = 0;
      this.pointerX = 0;
      this.pointerY = 0;
      return;
    }

    this.pointerX = lerp(this.pointerX, this.pointerTargetX, 0.045);
    this.pointerY = lerp(this.pointerY, this.pointerTargetY, 0.045);

    const amp = DRIFT[this.quality];
    // Normalised distance travelled — drives the wander independently of
    // viewport height so the path is the same shape on every screen.
    const t = this.scroll / 1600;

    this.camera.z = this.scroll * SCROLL_TO_Z;

    // Two sines at incommensurate frequencies: the path curves and never
    // repeats obviously. Both start at zero so the camera opens dead-centre
    // and drifts *away* — a phase offset here would mean the very first frame
    // is already off-axis.
    this.camera.x =
      (Math.sin(t * 0.75) * 130 + Math.sin(t * 0.31) * 70) * amp +
      this.pointerX * 150 * amp;
    this.camera.y =
      (Math.sin(t * 0.58) * 85 + Math.sin(t * 0.24) * 45) * amp +
      this.pointerY * 105 * amp;

    // Roll is deliberately tiny — enough to feel hand-held, not enough to notice.
    this.camera.roll =
      (Math.sin(t * 0.42) * 0.016 + this.pointerX * 0.01) * amp;
  }
}
