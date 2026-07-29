# Sujith Kumar Thangella — Portfolio

Personal portfolio for a Machine Learning Engineer working in audio intelligence —
speaker diarization, neural noise suppression, and production ML pipelines.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion 12

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

---

## Design system

Everything is token-driven from `app/globals.css`. The style direction is
**Modern Dark / Cinema**: a near-black canvas (never pure `#000`, which smears on
OLED), layered glass surfaces, and a drifting indigo → cyan → violet aurora.

| Token | Value | Contrast on canvas |
| --- | --- | --- |
| `--color-canvas` | `#08090c` | — |
| `--color-ink` | `#f4f5f7` | 18.3:1 |
| `--color-muted` | `#9ba1ae` | 7.7:1 |
| `--color-faint` | `#787f8e` | 5.0:1 |
| `--color-accent` | `#4f7dfb` | 5.4:1 |
| `--color-accent-soft` | `#7fa3ff` | 8.1:1 |

All text pairs clear WCAG AA. The signature easing curve is expo-out
`cubic-bezier(0.16, 1, 0.3, 1)`, exported as `EASE` from `lib/utils.ts` so CSS
and Motion animations share one curve.

**Type:** Inter (UI/body) · Instrument Serif (italic display accents) ·
JetBrains Mono (eyebrow labels, data).

### Two naming traps worth knowing

1. The background token is `canvas`, **not** `base`. A `--color-base` token makes
   Tailwind's built-in `text-base` ambiguous and the colour utility wins — so
   `sm:text-base` silently sets text to near-black instead of a font size.
2. `next/font` variables are suffixed `-src` (`--font-mono-src`). Naming them
   after the Tailwind theme keys produces `--font-mono: var(--font-mono)`, a
   circular reference.

---

## Structure

```
app/
  layout.tsx          fonts, metadata, JSON-LD, chrome (preloader, background, nav, footer)
  page.tsx            section composition
  globals.css         design tokens, base layer, custom utilities, keyframes
  robots.ts           robots.txt
  sitemap.ts          sitemap.xml
components/
  layout/             Navbar · Footer · ScrollProgress · Preloader · SmoothScroll
  sections/           Hero · About · Experience · Projects · Skills ·
                      DevOpsArchitecture · Education · ResumeCTA · Contact
  ui/                 SpotlightCard · MagneticButton · TextReveal · Marquee ·
                      Reveal · SectionHeading · CountUp · RoleMorph ·
                      CustomCursor · BrandIcons
  visuals/            CinematicBackground · SceneVideo · ProjectVisuals · GrainOverlay
data/
  config.ts           name, links, hero copy, nav, focus areas   ← START HERE
  projects.ts         featured panels + the "Also on GitHub" grid
  experience.ts       roles and the hero stat tiles
  skills.ts           skill groups + the delivery pipeline
  education.ts        degrees, certifications, languages
lib/
  scenes.ts           the scroll-driven background scene definitions
  utils.ts            cn(), shared easing
  useMediaQuery.ts    SSR-safe media queries
```

All copy lives in `data/` — nothing is hardcoded inside a component, so the site
can be updated without touching JSX. Start with `data/config.ts`.

### Content rules this repo follows

Every project claim traces to a checkable source: a repository README, the CV, or
the repo name and language alone. Where no source exists, the field is left
`null` and **the UI hides the control** rather than rendering a dead link — see
`repo: string | null` in `data/projects.ts`. Keep it that way; a broken GitHub
link on a portfolio is worse than no link.

---

## Motion

Built on `motion` (v12). Components are written in the 21st.dev idiom:
self-contained, Tailwind + Motion, no runtime component dependencies.

- **Hero** — word-by-word blur reveal, scroll parallax, animated waveform
- **About** — bento grid; body copy brightens word-by-word as it scrolls through
- **Experience** — timeline rail whose gradient fill is bound to scroll progress
- **Projects** — cursor-tracking spotlight border plus a subtle 3D tilt
- **Navbar** — floating glass pill; the active indicator is a shared `layoutId`
- **Marquees** — two identical tracks translating `-100% - gap` for a seamless loop

`prefers-reduced-motion` is honoured throughout: the preloader is skipped
entirely, the cursor glow unmounts, transforms and blurs are dropped, and
`globals.css` neutralises every decorative CSS animation.

---

## Contact

- Email — [sujithkumar0109@gmail.com](mailto:sujithkumar0109@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/thangella-sujith-kumar/)
- [GitHub](https://github.com/SujithKumar01)
