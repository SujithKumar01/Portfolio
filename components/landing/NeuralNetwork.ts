/* ============================================================================
   NEURAL NETWORK

   A real layered graph in world space — Input → Hidden → Hidden → Output —
   sitting ahead of the camera. It is not a diagram pasted on the background:
   the camera genuinely flies toward it, through it, and past it, at which
   point the whole structure recycles further ahead so the journey continues.

   Nodes drift on their own sine phases and edges fade by depth, so it reads as
   a living system rather than a static SVG.

   Edges are built once at construction. Nothing is allocated per frame.
   ============================================================================ */

import type { Layer, Quality, SceneFrame } from "./scene";
import { NEAR, newProjected, project, ramp, rgba } from "./scene";

/** Node counts per layer: input → hidden → hidden → output. */
const SHAPE = [5, 8, 8, 4] as const;
/** World gap between successive layers along Z. */
const LAYER_GAP = 300;
/** Vertical spacing between nodes within a layer. */
const NODE_GAP = 118;
/** Where the structure first sits, in front of the camera's start. */
const START_Z = 1500;
/** How far ahead it jumps once the camera has passed it. */
const RESPAWN_AHEAD = 4200;

interface Edge {
  a: number;
  b: number;
  /** Whether a data packet runs along this edge. */
  carries: boolean;
}

export class NeuralNetwork implements Layer {
  /** Base world positions, before per-frame drift. */
  private nx: Float32Array;
  private ny: Float32Array;
  private nz: Float32Array;
  private phase: Float32Array;
  /** Layer index per node. */
  private layerOf: Uint8Array;
  private edges: Edge[] = [];

  /** Z offset applied to the whole structure, advanced on recycle. */
  private originZ = START_Z;

  // per-frame screen cache
  private sx: Float32Array;
  private sy: Float32Array;
  private sa: Float32Array;
  private sk: Float32Array;
  private readonly p = newProjected();

  private quality: Quality = "high";

  constructor() {
    const total = SHAPE.reduce((a, b) => a + b, 0);
    this.nx = new Float32Array(total);
    this.ny = new Float32Array(total);
    this.nz = new Float32Array(total);
    this.phase = new Float32Array(total);
    this.layerOf = new Uint8Array(total);
    this.sx = new Float32Array(total);
    this.sy = new Float32Array(total);
    this.sa = new Float32Array(total);
    this.sk = new Float32Array(total);

    // lay out nodes
    let i = 0;
    const offsets: number[] = [];
    SHAPE.forEach((n, li) => {
      offsets.push(i);
      for (let k = 0; k < n; k++, i++) {
        this.layerOf[i] = li;
        // horizontal fan so the graph reads as a pipeline left→right as well
        this.nx[i] = (li - (SHAPE.length - 1) / 2) * 210;
        this.ny[i] = (k - (n - 1) / 2) * NODE_GAP;
        this.nz[i] = li * LAYER_GAP;
        this.phase[i] = Math.random() * Math.PI * 2;
      }
    });

    // fully connect adjacent layers, marking a deterministic subset as carriers
    let e = 0;
    for (let li = 0; li < SHAPE.length - 1; li++) {
      const aStart = offsets[li];
      const bStart = offsets[li + 1];
      for (let a = 0; a < SHAPE[li]; a++) {
        for (let b = 0; b < SHAPE[li + 1]; b++, e++) {
          this.edges.push({
            a: aStart + a,
            b: bStart + b,
            // ~1 in 5 carries a packet: enough to read as flow, not noise
            carries: e % 5 === 0,
          });
        }
      }
    }
  }

  /** Edges flagged as carriers — DataStreams rides these. */
  get carrierEdges(): ReadonlyArray<Edge> {
    return this.edges.filter((x) => x.carries);
  }

  /** Screen position + alpha of a node this frame. Valid after draw(). */
  nodeScreen(i: number) {
    return { x: this.sx[i], y: this.sy[i], a: this.sa[i], k: this.sk[i] };
  }

  resize(_w: number, _h: number, quality: Quality) {
    this.quality = quality;
  }

  draw(f: SceneFrame) {
    const { ctx, scene } = f;

    // Recycle the whole structure once the camera has flown past it.
    const deepest = this.originZ + (SHAPE.length - 1) * LAYER_GAP;
    if (deepest - f.camera.z < NEAR) this.originZ += RESPAWN_AHEAD;
    else if (this.originZ - f.camera.z > RESPAWN_AHEAD + START_Z)
      this.originZ -= RESPAWN_AHEAD;

    // The network emerges as the landing journey begins and stays present
    // afterwards — it is the environment, not an intro flourish.
    const emerge = ramp(f.progress, 0.04, 0.42);
    if (emerge < 0.01) {
      this.sa.fill(0);
      return;
    }

    const wobble = f.reduced ? 0 : 1;

    // ── project every node ────────────────────────────────────────────────
    for (let i = 0; i < this.nx.length; i++) {
      const ph = this.phase[i];
      const dx = wobble * Math.sin(f.time * 0.55 + ph) * 16;
      const dy = wobble * Math.cos(f.time * 0.43 + ph * 1.3) * 14;

      project(
        f,
        this.nx[i] + dx,
        this.ny[i] + dy,
        this.originZ + this.nz[i],
        this.p,
      );

      if (!this.p.visible) {
        this.sa[i] = 0;
        continue;
      }
      // fade in from distance, out as it passes the lens
      const depthFade =
        ramp(this.p.dz - NEAR, 0, 500) * ramp(4200 - this.p.dz, 0, 1600);
      this.sx[i] = this.p.x;
      this.sy[i] = this.p.y;
      this.sk[i] = this.p.k;
      this.sa[i] = depthFade * emerge;
    }

    // ── edges ─────────────────────────────────────────────────────────────
    // Connection strength grows through the journey: the network "wires up".
    const wiring = ramp(f.progress, 0.1, 0.6);
    const step = this.quality === "low" ? 3 : this.quality === "medium" ? 2 : 1;

    ctx.lineWidth = 1;
    for (let i = 0; i < this.edges.length; i += step) {
      const { a, b } = this.edges[i];
      const aa = this.sa[a];
      const ab = this.sa[b];
      if (aa < 0.03 || ab < 0.03) continue;

      const alpha = Math.min(aa, ab) * wiring * 0.3;
      if (alpha < 0.006) continue;

      ctx.strokeStyle = rgba(scene.color, alpha);
      ctx.beginPath();
      ctx.moveTo(this.sx[a], this.sy[a]);
      ctx.lineTo(this.sx[b], this.sy[b]);
      ctx.stroke();
    }

    // ── nodes ─────────────────────────────────────────────────────────────
    for (let i = 0; i < this.nx.length; i++) {
      const a = this.sa[i];
      if (a < 0.03) continue;

      const pulse = f.reduced
        ? 0.9
        : 0.72 + 0.28 * Math.sin(f.time * 1.15 + this.phase[i]);
      const r = Math.max(0.7, this.sk[i] * 5.5 * pulse);
      // input and output layers take the accent so the pipeline direction reads
      const li = this.layerOf[i];
      const c = li === 0 || li === SHAPE.length - 1 ? scene.accent : scene.color;

      ctx.fillStyle = rgba(c, a * 0.1 * scene.glow * pulse);
      ctx.beginPath();
      ctx.arc(this.sx[i], this.sy[i], r * 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = rgba(c, a * 0.9 * pulse);
      ctx.beginPath();
      ctx.arc(this.sx[i], this.sy[i], r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
