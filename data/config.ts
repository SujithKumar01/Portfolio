/* ============================================================================
   CENTRAL CONFIGURATION
   Every external link and personal detail lives here. Update this one file
   and the whole site follows.

   ⚠️  ITEMS MARKED `TODO` ARE PLACEHOLDERS — they were not present in the CV
   or the repository, so they have deliberately NOT been invented.
   ============================================================================ */

export const profile = {
  name: "Sujith Kumar Thangella",
  shortName: "Sujith",
  title: "Machine Learning Engineer",
  discipline: "Data Science",
  location: "Berlin, Germany",
  /** From the CV. */
  email: "sujithkumar0109@gmail.com",
  github: "https://github.com/SujithKumar01",
  linkedin: "https://www.linkedin.com/in/thangella-sujith-kumar/",
  /** Existing asset in /public. */
  resume: "/Sujith_Kumar_Resume.pdf",
  /** TODO: replace with the real deployed domain before launch. */
  siteUrl: "https://sujith-portfolio.vercel.app",
} as const;

/** Roles cycled by the hero role-morph. All supported by the CV. */
export const roles = [
  "Machine Learning Engineer",
  "Data Scientist",
  "Data Analyst",
  "AI Engineer",
] as const;

export const heroCopy = {
  eyebrow: "MACHINE LEARNING • AI • DATA • CLOUD",
  /** The name is the headline — it dominates the opening screen. */
  name: "Sujith Kumar Thangella",
  headline:
    "Machine Learning Engineer building intelligent systems from data to deployment.",
  /** Grounded in the CV's professional summary. */
  summary:
    "I build machine learning, data and cloud solutions that move from experimentation to production.",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Delivery", href: "#devops" },
  { label: "Contact", href: "#contact" },
] as const;

/** What I actually do, grounded in the CV and the projects. */
export const focusAreas = [
  {
    title: "Machine Learning & AI",
    icon: "brain",
    desc: "Speaker diarization, neural noise suppression (GAN, DeepFilterNet, DTLN) and classification models — built, evaluated and run in production.",
  },
  {
    title: "Data & Analytics",
    icon: "chart",
    desc: "Cleaning, feature engineering and statistical analysis in Python, communicated through Power BI dashboards non-technical stakeholders can read.",
  },
  {
    title: "Cloud & Deployment",
    icon: "cloud",
    desc: "Containerised services with Docker on Linux, orchestrated with Kubernetes (K3s) on AWS EC2, and shipped by a GitHub Actions pipeline that builds, publishes and rolls out on every push.",
  },
] as const;

export const aboutCopy = {
  bio: "Results-driven ML Engineer with 1.5+ years of industry experience — including a 7-month internship and a full-time role at Pinaca Technologies — building and implementing machine learning models for real-world audio intelligence systems. Proficient in statistical analysis, data visualization, predictive modeling and Python-based ML workflows.",
  now: "Currently pursuing advanced studies in Data Science in Germany, and seeking a Werkstudent position to apply and expand that ML expertise in a real engineering environment.",
} as const;

/**
 * Video backgrounds are optional. Drop files at these paths to enable them —
 * the site renders an animated canvas fallback when a file is absent, so a
 * missing video never breaks or blocks the page.
 */
export const sceneVideos = {
  hero: "/videos/hero.mp4",
  about: "/videos/about.mp4",
  experience: "/videos/experience.mp4",
  projects: "/videos/projects.mp4",
  skills: "/videos/skills.mp4",
  contact: "/videos/contact.mp4",
} as const;
