"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile, heroCopy } from "@/data/config";
import { techTicker } from "@/data/skills";
import { stats } from "@/data/experience";
import { EASE } from "@/lib/utils";
import { WordReveal, ShimmerText } from "@/components/ui/TextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Marquee } from "@/components/ui/Marquee";
import { CountUp } from "@/components/ui/CountUp";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { ScrollCue } from "@/components/landing/ScrollCue";

/**
 * All meaningful content is HTML — name, headline, description, buttons and
 * links — so it stays selectable, crawlable and screen-reader accessible. The
 * canvas behind it carries only atmosphere.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The hero doesn't stop — it recedes into the same environment the next
  // section arrives in, so there's no seam between them.
  const y = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const opacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const blur = useTransform(scrollYProgress, [0.25, 0.9], [0, 7]);
  // portrait drifts against the copy — parallax depth within the hero
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);

  // Hovering a CTA nudges the canvas scene. Called imperatively so pointer
  // movement never re-renders React.
  const excite = useCallback((v: number) => {
    window.__sceneExcite?.(v);
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-svh flex-col justify-center pt-32"
    >
      <motion.div
        style={{ y, opacity, scale, filter }}
        className="container-page flex flex-1 flex-col justify-center py-10"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* ═════════════ copy column ═════════════ */}
          <div>
          {/* ───────── eyebrow ───────── */}
          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            className="label-mono mb-7 text-accent-soft"
          >
            {heroCopy.eyebrow}
          </motion.p>

          {/* ───────── the name dominates its column ─────────
              Sized to wrap as "Sujith Kumar / Thangella" — two big lines read
              stronger beside a portrait than one cramped line. */}
          <h1 className="text-[clamp(2.5rem,5.6vw,4.6rem)] leading-[0.98] font-semibold">
            <WordReveal
              text={heroCopy.name}
              wordClassName="text-gradient"
              delay={0.32}
              stagger={0.075}
            />
          </h1>

          {/* ───────── supporting headline ───────── */}
          <motion.p
            initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: EASE, delay: 0.78 }}
            className="mt-7 max-w-xl text-lg leading-snug font-medium sm:text-xl md:text-[1.4rem]"
          >
            <span className="text-ink">Machine Learning Engineer</span>{" "}
            <span className="text-muted">
              building{" "}
              <span className="text-gradient-accent font-display italic">
                intelligent systems
              </span>{" "}
              from data to deployment.
            </span>
          </motion.p>

          {/* ───────── description ───────── */}
          <motion.p
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.94 }}
            className="mt-7 max-w-xl leading-relaxed text-muted"
          >
            {heroCopy.summary}
          </motion.p>

          {/* ───────── buttons last ───────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.12 }}
            className="mt-11 flex flex-wrap items-center gap-3"
            onPointerEnter={() => excite(1)}
            onPointerLeave={() => excite(0)}
          >
            <MagneticButton href="#projects">
              View My Work
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </MagneticButton>
            <MagneticButton href={profile.resume} download variant="ghost">
              <Download className="h-4 w-4" strokeWidth={1.9} />
              Download CV
            </MagneticButton>
          </motion.div>

          {/* ───────── meta + subtle social links ───────── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.3 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <span className="flex items-center gap-2 text-sm text-faint">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} />
              {profile.location}
            </span>

            <span className="flex items-center gap-2.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <ShimmerText className="text-xs font-medium">
                Open to Werkstudent &amp; ML roles
              </ShimmerText>
            </span>

            <span className="flex items-center gap-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-sm text-faint transition-colors duration-200 hover:text-ink"
              >
                <span className="flex items-center gap-1.5">
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-sm text-faint transition-colors duration-200 hover:text-ink"
              >
                <span className="flex items-center gap-1.5">
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </span>
              </a>
            </span>
          </motion.div>
          </div>

          {/* ═════════════ portrait column ═════════════ */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.92, filter: "blur(18px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.5 }}
            className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm lg:mx-0 lg:ml-auto lg:max-w-none"
          >
            <div className="relative aspect-square">
              {/* rotating conic ring */}
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 rounded-full opacity-80"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, rgba(79,125,251,0.7) 100deg, rgba(34,211,238,0.6) 190deg, transparent 280deg)",
                  maskImage:
                    "radial-gradient(circle, transparent 66%, #000 67.5%, #000 70%, transparent 71.5%)",
                  WebkitMaskImage:
                    "radial-gradient(circle, transparent 66%, #000 67.5%, #000 70%, transparent 71.5%)",
                }}
              />

              {/* glow bloom behind the disc */}
              <div
                aria-hidden
                className="absolute inset-8 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(79,125,251,0.34), transparent 70%)",
                }}
              />

              <div className="relative h-full w-full overflow-hidden rounded-full border border-white/12 bg-surface">
                <Image
                  src="/profile.jpg"
                  alt={`Portrait of ${heroCopy.name}`}
                  fill
                  sizes="(max-width: 640px) 19rem, (max-width: 1024px) 24rem, 26rem"
                  quality={88}
                  priority
                  className="object-cover"
                />
                {/* scrim so the disc settles into the environment instead of
                    sitting on top of it as a hard cut-out */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-canvas/55 via-transparent to-transparent"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* ───────── scroll cue, in flow above the stats ───────── */}
      <div className="mb-10 flex justify-center">
        <ScrollCue />
      </div>

      {/* ───────── stats — outside the receding wrapper so they stay readable ───────── */}
      <div className="container-page">
        <motion.dl
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.45 }}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.05] sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-canvas/70 px-5 py-6 backdrop-blur-sm">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-4xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </span>
                <span className="mt-1.5 block text-xs leading-snug text-faint">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* ───────── tech ticker ───────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="mt-14 border-t border-white/[0.07] py-4"
      >
        <Marquee speed={46} gap="3rem">
          {techTicker.map((t, i) => (
            <span key={`${t}-${i}`} className="label-mono whitespace-nowrap">
              {t}
            </span>
          ))}
        </Marquee>
      </motion.div>

    </section>
  );
}
