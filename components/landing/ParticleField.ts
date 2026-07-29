/* ============================================================================
   PARTICLE FIELD — three depth bands

   Depth is not faked with opacity: points hold real world (x, y, z) and are
   perspective-projected, so parallax falls out of the maths. The three bands
   exist to *bias* that — near points are fewer, larger and sweep past quickly;
   far points are numerous, tiny and barely move.

   Points are stored in flat typed arrays and recycled in place. Nothing is
   allocated after resize().
   ============================================================================ */

import type { Layer, Quality, SceneFrame } from "./scene";
import { NEAR, newProjected, project, ramp, rgba } from "./scene";

interface Band {
  /** Share of the total budget. */
  share: number;
  /** World half-extent on X/Y. */
  spread: number;
  /** Depth of the band in front of the camera. */
  depth: number;
  /** Radius multiplier. */
  size: number;
  /** Lateral drift multiplier. */
  drift: number;
}

/** Far → near. */
const BANDS: Band[] = [
  { share: 0.5, spread: 1500, depth: 3200, size: 0.75, drift: 0.35 },
  { share: 0.32, spread: 950, depth: 1900, size: 1.15, drift: 0.8 },
  { share: 0.18, spread: 620, depth: 950, size: 1.9, drift: 1.6 },
];

const CAP: Record<Quality, number> = { high: 120, medium: 70, low: 34 };

export class ParticleField implements Layer {
  private x = new Float32Array(0);
  private y = new Float32Array(0);
  private z = new Float32Array(0);
  private phase = new Float32Array(0);
  private band = new Uint8Array(0);
  private count = 0;

  private readonly p = newProjected();

  // screen-space cache, reused by the link pass
  private sx = new Float32Array(0);
  private sy = new Float32Array(0);
  private sa = new Float32Array(0);
  private live = new Uint8Array(0);

  resize(w: number, h: number, quality: Quality) {
    const byArea = Math.round((w * h) / 14000);
    const total = Math.max(24, Math.min(CAP[quality], byArea));
    if (total === this.count) return;

    this.count = total;
    this.x = new Float32Array(total);
    this.y = new Float32Array(total);
    this.z = new Float32Array(total);
    this.phase = new Float32Array(total);
    this.band = new Uint8Array(total);
    this.sx = new Float32Array(total);
    this.sy = new Float32Array(total);
    this.sa = new Float32Array(total);
    this.live = new Uint8Array(total);

    let i = 0;
    BANDS.forEach((b, bi) => {
      const n =
        bi === BANDS.length - 1
          ? total - i
          : Math.round(total * b.share);
      for (let k = 0; k < n && i < total; k++, i++) {
        this.band[i] = bi;
        this.respawn(i, NEAR + Math.random() * b.depth);
      }
    });
  }

  private respawn(i: number, z: number) {
    const b = BANDS[this.band[i]];
    this.x[i] = (Math.random() * 2 - 1) * b.spread;
    this.y[i] = (Math.random() * 2 - 1) * b.spread;
    this.z[i] = z;
    this.phase[i] = Math.random() * Math.PI * 2;
  }

  draw(f: SceneFrame) {
    const { ctx, scene } = f;
    const active = Math.max(8, Math.round(this.count * scene.density));
    const camZ = f.camera.z;
    const speed = f.reduced ? 0 : scene.speed;
    // Near bands accelerate slightly while a CTA is hovered.
    const boost = 1 + f.excite * 0.5;

    for (let i = 0; i < active; i++) {
      const b = BANDS[this.band[i]];

      this.x[i] += scene.drift[0] * speed * b.drift * 6 * boost;
      this.y[i] += scene.drift[1] * speed * b.drift * 6 * boost;
      if (this.x[i] > b.spread) this.x[i] -= b.spread * 2;
      else if (this.x[i] < -b.spread) this.x[i] += b.spread * 2;
      if (this.y[i] > b.spread) this.y[i] -= b.spread * 2;
      else if (this.y[i] < -b.spread) this.y[i] += b.spread * 2;

      // Recycle across the camera plane, in both scroll directions.
      let dz = this.z[i] - camZ;
      if (dz <= NEAR) {
        this.z[i] += b.depth;
        this.x[i] = (Math.random() * 2 - 1) * b.spread;
        this.y[i] = (Math.random() * 2 - 1) * b.spread;
        dz = this.z[i] - camZ;
      } else if (dz > NEAR + b.depth) {
        this.z[i] -= b.depth;
        dz = this.z[i] - camZ;
      }

      project(f, this.x[i], this.y[i], this.z[i], this.p);
      if (!this.p.visible) {
        this.live[i] = 0;
        continue;
      }

      const pulse = f.reduced
        ? 0.85
        : 0.7 + 0.3 * Math.sin(f.time * 0.8 + this.phase[i]);

      // fade in from the far plane, fade out as it sweeps past the lens
      const fogIn = ramp(1 - (dz - NEAR) / b.depth, 0, 0.45);
      const fadeNear = ramp(dz - NEAR, 0, 340);
      const alpha = fogIn * fadeNear * pulse;

      if (alpha < 0.02) {
        this.live[i] = 0;
        continue;
      }

      this.live[i] = 1;
      this.sx[i] = this.p.x;
      this.sy[i] = this.p.y;
      this.sa[i] = alpha;

      const r = Math.max(0.4, scene.size * this.p.k * 3 * b.size * pulse);
      const c = i % 7 === 0 ? scene.accent : scene.color;

      if (scene.glow > 0.01) {
        ctx.fillStyle = rgba(c, 0.085 * scene.glow * alpha);
        ctx.beginPath();
        ctx.arc(this.p.x, this.p.y, r * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = rgba(c, 0.85 * alpha);
      ctx.beginPath();
      ctx.arc(this.p.x, this.p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── ambient links, screen-space and depth-aware ──────────────────────
    // Skipped on low quality: it is the only O(n²) pass on the page.
    if (f.quality === "low") return;

    const linkSq = scene.link * scene.link;
    ctx.lineWidth = 1;
    for (let i = 0; i < active; i++) {
      if (!this.live[i]) continue;
      for (let j = i + 1; j < active; j++) {
        if (!this.live[j]) continue;
        const dx = this.sx[i] - this.sx[j];
        const dy = this.sy[i] - this.sy[j];
        const d2 = dx * dx + dy * dy;
        if (d2 > linkSq) continue;
        const alpha =
          (1 - d2 / linkSq) *
          scene.linkAlpha *
          0.3 *
          Math.min(this.sa[i], this.sa[j]);
        if (alpha < 0.004) continue;
        ctx.strokeStyle = rgba(scene.color, alpha);
        ctx.beginPath();
        ctx.moveTo(this.sx[i], this.sy[i]);
        ctx.lineTo(this.sx[j], this.sy[j]);
        ctx.stroke();
      }
    }
  }
}
