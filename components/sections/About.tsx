"use client";

import {
  Brain,
  ChartNoAxesCombined,
  Cloud,
  MapPin,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { profile, focusAreas, aboutCopy } from "@/data/config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ScrollHighlightText } from "@/components/ui/TextReveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

const icons: Record<string, LucideIcon> = {
  brain: Brain,
  chart: ChartNoAxesCombined,
  cloud: Cloud,
};

export function About() {
  return (
    <section id="about" className="container-page scroll-mt-28 py-28 md:py-36">
      <SectionHeading
        eyebrow="01 — About"
        title="Turning raw signal into"
        accent="decisions."
        description="I work where messy real-world data meets systems that have to stay up — from experimentation and analytics through to a containerised deployment."
      />

      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <SpotlightCard className="h-full p-8 sm:p-10">
            <div className="mb-6 flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-accent-soft" strokeWidth={1.8} />
              <span className="label-mono">Profile</span>
            </div>
            <ScrollHighlightText
              text={aboutCopy.bio}
              className="text-lg leading-relaxed text-ink sm:text-xl"
            />
            <p className="mt-8 border-t border-white/[0.07] pt-6 text-sm text-muted">
              {aboutCopy.now}
            </p>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-2">
          <SpotlightCard glow="34, 211, 238" className="h-full p-8">
            <span className="label-mono">Based in</span>
            <p className="text-gradient mt-5 font-display text-3xl leading-tight italic">
              {profile.location}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
              Open to Werkstudent, ML and data roles across Germany and the EU.
            </p>

            <dl className="mt-8 space-y-3 border-t border-white/[0.07] pt-6">
              {[
                ["Focus", "Audio AI · Data · Cloud"],
                ["Languages", "EN · DE (A1) · TE · HI"],
                ["Status", "Studying Data Science"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4">
                  <dt className="label-mono">{k}</dt>
                  <dd className="text-right text-sm text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </SpotlightCard>
        </Reveal>

        <RevealGroup
          stagger={0.1}
          className="grid gap-4 md:col-span-6 md:grid-cols-3"
        >
          {focusAreas.map((area) => {
            const Icon = icons[area.icon] ?? Sparkles;
            return (
              <RevealItem key={area.title}>
                <SpotlightCard className="h-full p-7">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <Icon className="h-5 w-5 text-accent-soft" strokeWidth={1.7} />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {area.desc}
                  </p>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
