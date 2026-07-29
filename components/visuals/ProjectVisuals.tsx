"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------------------
   A bespoke abstract visual per project type. All SVG, all deterministic —
   no stock imagery, no randomness, nothing to download.
   --------------------------------------------------------------------------- */

const STROKE = "rgba(255,255,255,0.14)";

function Frame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/40 backdrop-blur-sm",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px)," +
            "linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {children}
    </div>
  );
}

/* ── Kubernetes / cloud topology ─────────────────────────────────────────── */

export function InfrastructureVisual({ accent = "#22d3ee" }: { accent?: string }) {
  const calm = useReducedMotion();
  const pods = [
    { x: 70, y: 150 },
    { x: 160, y: 150 },
    { x: 250, y: 150 },
  ];

  return (
    <Frame>
      <svg viewBox="0 0 320 240" className="absolute inset-0 h-full w-full">
        {/* ingress → pods */}
        {pods.map((p, i) => (
          <path
            key={`e${i}`}
            d={`M160 66 C160 100, ${p.x} 106, ${p.x} ${p.y - 18}`}
            fill="none"
            stroke={STROKE}
            strokeWidth="1"
          />
        ))}
        {/* pods → db */}
        {pods.map((p, i) => (
          <path
            key={`d${i}`}
            d={`M${p.x} ${p.y + 18} C${p.x} 178, 160 182, 160 196`}
            fill="none"
            stroke={STROKE}
            strokeWidth="1"
          />
        ))}

        {/* travelling packets */}
        {!calm &&
          pods.map((p, i) => (
            <motion.circle
              key={`p${i}`}
              r="2.6"
              fill={accent}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: i * 0.45,
                ease: "easeInOut",
              }}
            >
              <animateMotion
                dur="2.4s"
                repeatCount="indefinite"
                begin={`${i * 0.45}s`}
                path={`M160 66 C160 100, ${p.x} 106, ${p.x} ${p.y - 18}`}
              />
            </motion.circle>
          ))}

        {/* load balancer */}
        <rect
          x="112"
          y="44"
          width="96"
          height="24"
          rx="6"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(255,255,255,0.16)"
        />
        <text
          x="160"
          y="60"
          textAnchor="middle"
          className="fill-white/60"
          style={{ fontSize: 9, fontFamily: "monospace", letterSpacing: 1 }}
        >
          INGRESS
        </text>

        {/* pods */}
        {pods.map((p, i) => (
          <g key={`pod${i}`}>
            <motion.rect
              x={p.x - 26}
              y={p.y - 18}
              width="52"
              height="36"
              rx="6"
              fill="rgba(255,255,255,0.04)"
              stroke={accent}
              strokeOpacity="0.45"
              animate={calm ? {} : { strokeOpacity: [0.25, 0.7, 0.25] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            />
            <text
              x={p.x}
              y={p.y + 4}
              textAnchor="middle"
              className="fill-white/50"
              style={{ fontSize: 8, fontFamily: "monospace" }}
            >
              pod-{i + 1}
            </text>
          </g>
        ))}

        {/* database */}
        <ellipse cx="160" cy="200" rx="34" ry="8" fill="rgba(255,255,255,0.05)" stroke={STROKE} />
        <path
          d="M126 200 v16 a34 8 0 0 0 68 0 v-16"
          fill="rgba(255,255,255,0.03)"
          stroke={STROKE}
        />
        <text
          x="160"
          y="234"
          textAnchor="middle"
          className="fill-white/40"
          style={{ fontSize: 8, fontFamily: "monospace", letterSpacing: 1 }}
        >
          MYSQL
        </text>
      </svg>
    </Frame>
  );
}

/* ── Neural network ──────────────────────────────────────────────────────── */

export function NeuralVisual({ accent = "#a78bfa" }: { accent?: string }) {
  const calm = useReducedMotion();
  const layers = [4, 6, 6, 3];
  const colX = (i: number) => 46 + i * 76;
  const nodeY = (count: number, i: number) => 120 + (i - (count - 1) / 2) * 30;

  return (
    <Frame>
      <svg viewBox="0 0 320 240" className="absolute inset-0 h-full w-full">
        {layers.slice(0, -1).map((count, li) =>
          Array.from({ length: count }).map((_, i) =>
            Array.from({ length: layers[li + 1] }).map((_, j) => (
              <motion.line
                key={`${li}-${i}-${j}`}
                x1={colX(li)}
                y1={nodeY(count, i)}
                x2={colX(li + 1)}
                y2={nodeY(layers[li + 1], j)}
                stroke={accent}
                strokeWidth="0.6"
                initial={{ opacity: 0.06 }}
                animate={calm ? {} : { opacity: [0.05, 0.28, 0.05] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  delay: (li * 6 + i + j) * 0.08,
                  ease: "easeInOut",
                }}
              />
            )),
          ),
        )}

        {layers.map((count, li) =>
          Array.from({ length: count }).map((_, i) => (
            <motion.circle
              key={`n${li}-${i}`}
              cx={colX(li)}
              cy={nodeY(count, i)}
              r="4.5"
              fill="rgba(11,16,36,1)"
              stroke={accent}
              strokeWidth="1.2"
              animate={calm ? {} : { r: [4, 5.4, 4] }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                delay: (li + i) * 0.16,
                ease: "easeInOut",
              }}
            />
          )),
        )}

        <text
          x="46"
          y="228"
          textAnchor="middle"
          className="fill-white/35"
          style={{ fontSize: 7.5, fontFamily: "monospace", letterSpacing: 1 }}
        >
          INPUT
        </text>
        <text
          x="274"
          y="228"
          textAnchor="middle"
          className="fill-white/35"
          style={{ fontSize: 7.5, fontFamily: "monospace", letterSpacing: 1 }}
        >
          OUTPUT
        </text>
      </svg>
    </Frame>
  );
}

/* ── Analytics / dashboard ───────────────────────────────────────────────── */

export function ChartVisual({ accent = "#7fa3ff" }: { accent?: string }) {
  const calm = useReducedMotion();
  const bars = [38, 62, 47, 88, 71, 96, 58, 79];

  return (
    <Frame>
      <svg viewBox="0 0 320 240" className="absolute inset-0 h-full w-full">
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1="34"
            y1={54 + i * 40}
            x2="292"
            y2={54 + i * 40}
            stroke={STROKE}
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        ))}

        {bars.map((h, i) => (
          <motion.rect
            key={i}
            x={44 + i * 31}
            width="18"
            rx="3"
            fill={accent}
            fillOpacity={0.32 + (h / 100) * 0.4}
            initial={{ y: 194, height: 0 }}
            whileInView={{ y: 194 - h * 1.35, height: h * 1.35 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: calm ? 0 : 0.9,
              delay: calm ? 0 : i * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        ))}

        {/* trend line */}
        <motion.path
          d={`M53 ${194 - bars[0] * 1.35} ${bars
            .map((h, i) => `L${53 + i * 31} ${194 - h * 1.35}`)
            .join(" ")}`}
          fill="none"
          stroke="#22d3ee"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: calm ? 0 : 1.5, delay: calm ? 0 : 0.5, ease: "easeOut" }}
        />

        <line x1="34" y1="194" x2="292" y2="194" stroke="rgba(255,255,255,0.22)" />
      </svg>
    </Frame>
  );
}

/* ── ML pipeline ─────────────────────────────────────────────────────────── */

export function PipelineVisual({ accent = "#4f7dfb" }: { accent?: string }) {
  const calm = useReducedMotion();
  const steps = ["DATA", "BALANCE", "TRAIN", "EVAL"];

  return (
    <Frame>
      <svg viewBox="0 0 320 240" className="absolute inset-0 h-full w-full">
        <line x1="52" y1="120" x2="268" y2="120" stroke={STROKE} strokeWidth="1.5" />

        {!calm && (
          <motion.circle
            cy="120"
            r="3.4"
            fill={accent}
            animate={{ cx: [52, 268], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        {steps.map((label, i) => {
          const x = 52 + i * 72;
          return (
            <g key={label}>
              <motion.circle
                cx={x}
                cy="120"
                r="15"
                fill="rgba(11,16,36,1)"
                stroke={accent}
                strokeWidth="1.3"
                strokeOpacity="0.5"
                animate={calm ? {} : { strokeOpacity: [0.3, 0.9, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.75 }}
              />
              <circle cx={x} cy="120" r="4" fill={accent} fillOpacity="0.7" />
              <text
                x={x}
                y="158"
                textAnchor="middle"
                className="fill-white/45"
                style={{ fontSize: 7.5, fontFamily: "monospace", letterSpacing: 1 }}
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

export const projectVisuals = {
  infrastructure: InfrastructureVisual,
  neural: NeuralVisual,
  chart: ChartVisual,
  pipeline: PipelineVisual,
} as const;
