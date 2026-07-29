"use client";

import { Award, GraduationCap, Languages as LanguagesIcon } from "lucide-react";
import { education, certifications, languages } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section id="education" className="container-page scroll-mt-28 py-28 md:py-36">
      <SectionHeading
        eyebrow="06 — Education"
        title="Foundations and"
        accent="the paper trail."
        description="Signal processing roots in electronics, formalised into applied machine learning."
      />

      <RevealGroup stagger={0.12} className="grid gap-4 md:grid-cols-2">
        {education.map((edu) => (
          <RevealItem key={edu.degree}>
            <SpotlightCard glow="167, 139, 250" className="h-full p-8 sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                  <GraduationCap className="h-5 w-5 text-violet" strokeWidth={1.7} />
                </div>
                <span className="label-mono pt-2">{edu.period}</span>
              </div>

              <h3 className="mt-7 text-xl leading-snug font-semibold tracking-tight text-ink">
                {edu.degree}
              </h3>
              <p className="mt-2 text-sm font-medium text-accent-soft">
                {edu.institute}
              </p>
              <p className="mt-1 text-xs text-faint">{edu.location}</p>

              <ul className="mt-7 space-y-2.5 border-t border-white/[0.07] pt-6">
                {edu.extra.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                    <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet/80" strokeWidth={1.9} />
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* ───────── certifications + languages ───────── */}
      <div className="mt-4 grid gap-4 md:grid-cols-[1.4fr_0.6fr]">
        <Reveal delay={0.08}>
          <SpotlightCard className="h-full p-8">
            <div className="mb-6 flex items-center gap-2.5">
              <Award className="h-4 w-4 text-accent-soft" strokeWidth={1.8} />
              <span className="label-mono">Certifications &amp; Awards</span>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {certifications.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-muted">
                  <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                  {c}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.16}>
          <SpotlightCard glow="34, 211, 238" className="h-full p-8">
            <div className="mb-6 flex items-center gap-2.5">
              <LanguagesIcon className="h-4 w-4 text-cyan" strokeWidth={1.8} />
              <span className="label-mono">Languages</span>
            </div>
            <dl className="space-y-3">
              {languages.map((l) => (
                <div key={l.name} className="flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-ink">{l.name}</dt>
                  <dd className="font-mono text-[11px] text-faint">{l.level}</dd>
                </div>
              ))}
            </dl>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
