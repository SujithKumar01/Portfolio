"use client";

import { ArrowUp, Mail } from "lucide-react";
import { profile, navLinks } from "@/data/config";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

const socials = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] pt-16 pb-10">
      <div className="container-page">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <p className="text-gradient font-display text-3xl italic">
              {profile.name}
            </p>
            <p className="label-mono mt-4">
              Machine Learning · Data · AI · Cloud · DevOps
            </p>
            <p className="mt-4 text-sm text-muted">{profile.location}</p>
          </div>

          <nav aria-label="Footer">
            <p className="label-mono mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="cursor-pointer text-sm text-muted transition-colors duration-200 hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label-mono mb-4">Elsewhere</p>
            <ul className="flex gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/10 text-muted transition-all duration-200 hover:border-accent/40 hover:bg-accent/10 hover:text-ink"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.8} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row">
          <p className="text-xs text-faint">
            © {new Date().getFullYear()} {profile.name}. Built with Next.js,
            Tailwind &amp; Motion.
          </p>
          <a
            href="#top"
            className="group flex cursor-pointer items-center gap-2 text-xs text-faint transition-colors duration-200 hover:text-ink"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
