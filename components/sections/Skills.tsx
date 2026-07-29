"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Brain,
  ChartNoAxesCombined,
  Cloud,
  Code2,
  Database,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { skillGroups, type Skill, type SkillLevel } from "@/data/skills";
import { EASE, cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<string, LucideIcon> = {
  code: Code2,
  brain: Brain,
  chart: ChartNoAxesCombined,
  cloud: Cloud,
  database: Database,
  sparkles: Sparkles,
};

const levelCopy: Record<SkillLevel, string> = {
  production: "Used in production",
  project: "Used in projects",
  learning: "Actively learning",
};

const levelDot: Record<SkillLevel, string> = {
  production: "bg-accent-soft",
  project: "bg-cyan/70",
  learning: "border border-dashed border-violet bg-transparent",
};

/** Deterministic ring layout — no randomness, so SSR and client agree. */
function layout(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const inner = count <= 5;
    const ring = inner || i < Math.ceil(count / 2) ? 0 : 1;
    const ringCount = inner
      ? count
      : ring === 0
        ? Math.ceil(count / 2)
        : count - Math.ceil(count / 2);
    const ringIndex = ring === 0 ? i : i - Math.ceil(count / 2);
    const radius = ring === 0 ? 82 : 136;
    const offset = ring === 0 ? -Math.PI / 2 : -Math.PI / 2 + Math.PI / ringCount;
    const angle = offset + (ringIndex / ringCount) * Math.PI * 2;
    return {
      x: 170 + Math.cos(angle) * radius,
      y: 170 + Math.sin(angle) * radius * 0.82,
    };
  });
}

export function Skills() {
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState<Skill | null>(null);
  const calm = useReducedMotion();

  const group = skillGroups[active];
  const positions = useMemo(() => layout(group.skills.length), [group.skills.length]);
  const detail = focused ?? group.skills[0];

  return (
    <section id="skills" className="relative scroll-mt-28 py-28 md:py-36">
      <div className="container-page">
        <SectionHeading
          eyebrow="04 — Skills"
          title="The stack behind"
          accent="the systems."
          description="Grouped by what they do. Hover or tap any node to see where it was actually used — every entry traces to a role or a project."
        />

        {/* ───────── category switcher ───────── */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-10 flex flex-wrap gap-2"
        >
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon] ?? Brain;
            const on = i === active;
            return (
              <button
                key={g.id}
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setActive(i);
                  setFocused(null);
                }}
                className={cn(
                  "relative flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors duration-200",
                  on ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {on && (
                  <motion.span
                    layoutId="skill-tab"
                    className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon className="relative h-4 w-4" strokeWidth={1.8} />
                <span className="relative">{g.title}</span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* ───────── constellation ───────── */}
          {/* flex column: the svg takes the leftover space, the legend always
              keeps its own — previously the svg was h-full *and* had a sibling,
              so the legend overflowed and got sliced by overflow-hidden */}
          <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-surface/40 p-4 backdrop-blur-sm">
            {/* Capped square. Without max-w the svg takes its intrinsic 1:1
                ratio at full column width and the card balloons to ~760px with
                a dead zone under the diagram. */}
            <svg
              viewBox="0 0 340 340"
              preserveAspectRatio="xMidYMid meet"
              className="mx-auto aspect-square w-full max-w-[420px]"
              role="presentation"
            >
              {/* keyed remount rather than AnimatePresence: `mode="wait"` held
                  the outgoing group on screen until its exit finished, which
                  showed the previous category's nodes after a tab switch */}
              <motion.g
                key={group.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                  {/* hub links */}
                  {positions.map((p, i) => (
                    <line
                      key={`l${i}`}
                      x1={170}
                      y1={170}
                      x2={p.x}
                      y2={p.y}
                      stroke="rgba(255,255,255,0.10)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* central hub */}
                  <circle cx="170" cy="170" r="26" fill="rgba(11,16,36,0.9)" stroke="rgba(255,255,255,0.16)" />
                  <text
                    x="170"
                    y="167"
                    textAnchor="middle"
                    className="fill-white/70"
                    style={{ fontSize: 8.5, fontFamily: "monospace", letterSpacing: 1 }}
                  >
                    {group.title.split(" ")[0].toUpperCase()}
                  </text>
                  <text
                    x="170"
                    y="179"
                    textAnchor="middle"
                    className="fill-white/35"
                    style={{ fontSize: 7.5, fontFamily: "monospace" }}
                  >
                    {group.skills.length} tools
                  </text>

                  {/* Skill nodes.
                      The hit target is a STATIONARY circle and the visuals
                      float inside a pointer-events-none group. Previously the
                      handlers sat on the floating group, so a node would drift
                      out from under a motionless cursor, fire hoverEnd, drift
                      back, fire hoverStart — thrashing state and making the
                      detail panel flicker. */}
                  {group.skills.map((skill, i) => {
                    const p = positions[i];
                    const on = focused?.name === skill.name;
                    return (
                      <g key={skill.name}>
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r="26"
                          fill="transparent"
                          style={{ cursor: "pointer" }}
                          onPointerEnter={() => setFocused(skill)}
                        />
                        <motion.g
                          className="pointer-events-none"
                          animate={calm ? {} : { y: [0, i % 2 === 0 ? -3 : 3, 0] }}
                          transition={{
                            duration: 4 + (i % 4),
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          <motion.circle
                            cx={p.x}
                            cy={p.y}
                            fill={
                              skill.level === "learning"
                                ? "rgba(11,16,36,1)"
                                : skill.level === "project"
                                  ? "rgba(34,211,238,0.75)"
                                  : "rgba(127,163,255,0.95)"
                            }
                            stroke={
                              skill.level === "learning" ? "#a78bfa" : "transparent"
                            }
                            strokeDasharray={
                              skill.level === "learning" ? "2 2" : undefined
                            }
                            animate={{ r: on ? 7.5 : 5 }}
                            transition={{ duration: 0.2 }}
                          />
                          <text
                            x={p.x}
                            y={p.y - 13}
                            textAnchor="middle"
                            className={on ? "fill-white" : "fill-white/55"}
                            style={{ fontSize: 8.5, fontFamily: "monospace" }}
                          >
                            {skill.name}
                          </text>
                        </motion.g>
                      </g>
                    );
                  })}
                </motion.g>
            </svg>

            {/* legend — shrink-0 so it can never be squeezed out by the svg */}
            <ul className="mt-4 flex shrink-0 flex-wrap gap-x-5 gap-y-2 border-t border-white/[0.07] px-2 pt-4">
              {(Object.keys(levelCopy) as SkillLevel[]).map((lvl) => (
                <li
                  key={lvl}
                  className="flex items-center gap-2 text-[11px] whitespace-nowrap text-faint"
                >
                  <span className={cn("h-2 w-2 shrink-0 rounded-full", levelDot[lvl])} />
                  {levelCopy[lvl]}
                </li>
              ))}
            </ul>
          </div>

          {/* ───────── detail panel ───────── */}
          <div className="rounded-2xl border border-white/[0.07] bg-surface/40 p-8 backdrop-blur-sm">
            <p className="label-mono">{group.title}</p>
            <p className="mt-3 text-sm text-muted">{group.blurb}</p>

            <div className="mt-8 border-t border-white/[0.07] pt-8">
              {/* Deliberately NOT keyed. Keying by detail.name remounts on
                  every hover and replays the entry animation, which reads as
                  flicker when the pointer sweeps across nodes. An inspector
                  should update instantly — the content is the feedback. */}
              {/* min-height absorbs the varying `where` text length so the
                  card doesn't resize as the pointer moves between nodes */}
              <div className="min-h-[9.5rem]">
                <h3 className="text-2xl font-semibold tracking-tight text-ink">
                  {detail.name}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-xs text-faint">
                  <span className={cn("h-2 w-2 rounded-full", levelDot[detail.level])} />
                  {levelCopy[detail.level]}
                </p>
                <p className="mt-5 leading-relaxed text-muted">{detail.where}</p>
              </div>
            </div>

            {/* accessible, keyboard-reachable list of the same data */}
            <ul className="mt-8 flex flex-wrap gap-2 border-t border-white/[0.07] pt-6">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <button
                    onFocus={() => setFocused(skill)}
                    onMouseEnter={() => setFocused(skill)}
                    onClick={() => setFocused(skill)}
                    aria-label={`${skill.name} — ${skill.where}`}
                    className={cn(
                      "cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs transition-colors duration-200",
                      focused?.name === skill.name
                        ? "border-accent/40 bg-accent/[0.1] text-ink"
                        : "border-white/[0.07] bg-white/[0.03] text-muted hover:text-ink",
                    )}
                  >
                    {skill.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
