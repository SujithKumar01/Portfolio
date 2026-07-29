/* ============================================================================
   DATA STREAMS

   Packets running along the network's carrier edges, always input → output.
   This is the "input → processing → model → output" story told visually rather
   than with labels.

   Each packet holds a normalised position along its edge. Positions are read
   from NeuralNetwork's per-frame screen cache, so the packets inherit the
   network's perspective, drift and depth fade for free — and cost almost
   nothing: no projection of their own, no allocation.

   Must be drawn AFTER NeuralNetwork each frame so that cache is current.
   ============================================================================ */

import type { Layer, Quality, SceneFrame } from "./scene";
import type { NeuralNetwork } from "./NeuralNetwork";
import { rgba } from "./scene";

const COUNT: Record<Quality, number> = { high: 26, medium: 14, low: 0 };

export class DataStreams implements Layer {
  private edgeIndex = new Uint16Array(0);
  private t = new Float32Array(0);
  private speed = new Float32Array(0);
  private count = 0;

  constructor(private readonly net: NeuralNetwork) {}

  resize(_w: number, _h: number, quality: Quality) {
    const carriers = this.net.carrierEdges;
    const want = Math.min(COUNT[quality], carriers.length);
    if (want === this.count) return;

    this.count = want;
    this.edgeIndex = new Uint16Array(want);
    this.t = new Float32Array(want);
    this.speed = new Float32Array(want);

    for (let i = 0; i < want; i++) {
      // spread packets over distinct edges, staggered along their length
      this.edgeIndex[i] = i % carriers.length;
      this.t[i] = Math.random();
      this.speed[i] = 0.28 + Math.random() * 0.34;
    }
  }

  draw(f: SceneFrame) {
    if (this.count === 0) return;

    // Flow ramps up through the journey and speeds up on CTA hover.
    const flow = Math.max(0, Math.min(1, (f.progress - 0.14) / 0.42));
    if (flow < 0.02) return;

    const carriers = this.net.carrierEdges;
    const { ctx, scene } = f;
    const dt = f.reduced ? 0 : 0.016;
    const rate = (0.7 + flow * 0.9) * (1 + f.excite * 0.8);

    for (let i = 0; i < this.count; i++) {
      const edge = carriers[this.edgeIndex[i]];
      if (!edge) continue;

      this.t[i] += this.speed[i] * rate * dt;
      if (this.t[i] > 1) {
        this.t[i] -= 1;
        // hop to another carrier so packets don't loop the same wire forever
        this.edgeIndex[i] = (this.edgeIndex[i] + 7) % carriers.length;
      }

      const a = this.net.nodeScreen(edge.a);
      const b = this.net.nodeScreen(edge.b);
      if (a.a < 0.05 || b.a < 0.05) continue;

      // ease along the wire so packets accelerate out of a node and settle
      const raw = this.t[i];
      const e = raw * raw * (3 - 2 * raw);
      const x = a.x + (b.x - a.x) * e;
      const y = a.y + (b.y - a.y) * e;

      // brightest mid-flight, fading at both ends
      const life = Math.sin(raw * Math.PI);
      const alpha = life * flow * Math.min(a.a, b.a);
      if (alpha < 0.02) continue;

      const k = a.k + (b.k - a.k) * e;
      const r = Math.max(0.8, k * 3.4);

      // short motion trail back along the wire
      const trail = 0.09;
      const te = Math.max(0, raw - trail);
      const tx = a.x + (b.x - a.x) * (te * te * (3 - 2 * te));
      const ty = a.y + (b.y - a.y) * (te * te * (3 - 2 * te));

      ctx.strokeStyle = rgba(scene.accent, alpha * 0.4);
      ctx.lineWidth = Math.max(0.6, r * 0.7);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.fillStyle = rgba(scene.accent, alpha * 0.16);
      ctx.beginPath();
      ctx.arc(x, y, r * 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = rgba(scene.accent, Math.min(1, alpha * 1.15));
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
