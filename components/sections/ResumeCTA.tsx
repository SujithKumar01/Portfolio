"use client";

import { Download } from "lucide-react";
import { profile } from "@/data/config";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { WordReveal } from "@/components/ui/TextReveal";

export function ResumeCTA() {
  return (
    <section className="container-page py-20 md:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-surface/30 px-6 py-16 text-center backdrop-blur-sm sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(167,139,250,0.2), transparent 70%)",
            }}
          />
          <div className="relative">
            <span className="label-mono">Curriculum Vitae</span>

            <h2 className="mx-auto mt-5 max-w-2xl text-3xl leading-tight font-semibold sm:text-4xl md:text-5xl">
              <WordReveal
                text="Let's build something"
                wordClassName="text-gradient"
                delay={0.05}
              />{" "}
              <span className="text-gradient-accent font-display italic">
                intelligent.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-muted">
              The full CV covers every role, project, certification and language
              in detail.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <MagneticButton href={profile.resume} download>
                <Download className="h-4 w-4" strokeWidth={2} />
                Download CV
              </MagneticButton>
              <MagneticButton href={profile.linkedin} external variant="ghost">
                <LinkedinIcon className="h-4 w-4" />
                View LinkedIn
              </MagneticButton>
              <MagneticButton href={profile.github} external variant="ghost">
                <GithubIcon className="h-4 w-4" />
                View GitHub
              </MagneticButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
