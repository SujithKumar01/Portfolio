"use client";

import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
    glow: "79, 125, 251",
  },
  {
    label: "LinkedIn",
    value: "thangella-sujith-kumar",
    href: profile.linkedin,
    Icon: LinkedinIcon,
    glow: "34, 211, 238",
    external: true,
  },
  {
    label: "GitHub",
    value: "SujithKumar01",
    href: profile.github,
    Icon: GithubIcon,
    glow: "167, 139, 250",
    external: true,
  },
];

export function Contact() {
  return (
    <section id="contact" className="container-page scroll-mt-28 py-28 md:py-36">
      <div className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-surface/30 px-6 py-20 backdrop-blur-sm sm:px-12">
        <div className="relative">
          <SectionHeading
            align="center"
            eyebrow="07 — Contact"
            title="Let's build something"
            accent="meaningful."
            description="Open to Werkstudent positions, ML/AI engineering, data analysis and data science roles — in Germany and across the EU. Email is the fastest way to reach me."
          />

          <Reveal delay={0.08} className="flex flex-wrap justify-center gap-3">
            <MagneticButton href={`mailto:${profile.email}`}>
              Get in touch
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </MagneticButton>
            <MagneticButton href={profile.resume} download variant="ghost">
              Download CV
            </MagneticButton>
          </Reveal>

          <RevealGroup
            stagger={0.09}
            delay={0.14}
            className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-3"
          >
            {channels.map(({ label, value, href, Icon, glow, external }) => (
              <RevealItem key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="block h-full cursor-pointer"
                >
                  <SpotlightCard glow={glow} className="h-full p-6">
                    <div className="flex items-center justify-between">
                      <Icon
                        className="h-4.5 w-4.5 text-accent-soft"
                        strokeWidth={1.7}
                      />
                      <ArrowUpRight
                        className="h-4 w-4 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                        strokeWidth={1.8}
                      />
                    </div>
                    <p className="label-mono mt-6">{label}</p>
                    <p className="mt-1.5 truncate text-sm text-ink">{value}</p>
                  </SpotlightCard>
                </a>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2}>
            <p className="mt-10 flex items-center justify-center gap-2 text-sm text-faint">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} />
              {profile.location}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
