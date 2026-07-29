import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

import { profile, heroCopy } from "@/data/config";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CinematicBackground } from "@/components/visuals/CinematicBackground";
import { SceneVideo } from "@/components/visuals/SceneVideo";
import { GrainOverlay } from "@/components/visuals/GrainOverlay";
import { CustomCursor } from "@/components/ui/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-src",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-src",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  variable: "--font-serif-src",
  display: "swap",
});

const TITLE = `${profile.name} | Machine Learning Engineer | Data & AI`;

export const viewport: Viewport = {
  themeColor: "#0b1024",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: TITLE, template: `%s | ${profile.shortName}` },
  description: heroCopy.summary,
  keywords: [
    "Machine Learning Engineer",
    "Data Scientist",
    "Data Analyst",
    "AI Engineer",
    "Audio AI",
    "Speaker Diarization",
    "Python",
    "Docker",
    "Kubernetes",
    "AWS",
    "Power BI",
    "Berlin",
    "Werkstudent",
    profile.name,
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: heroCopy.summary,
    url: profile.siteUrl,
    siteName: `${profile.name} — Portfolio`,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.title}`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: heroCopy.summary,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

/** Structured data — helps recruiter tooling and search results parse the page. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  url: profile.siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Berlin",
    addressCountry: "DE",
  },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "Machine Learning",
    "Deep Learning",
    "Audio Signal Processing",
    "Data Analytics",
    "Python",
    "Docker",
    "Kubernetes",
    "AWS",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${mono.variable} ${serif.variable} font-sans antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        <Preloader />
        <SmoothScroll />

        {/* ONE continuous background field for the entire page */}
        <SceneVideo />
        <CinematicBackground />

        <ScrollProgress />
        <CustomCursor />

        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-canvas"
        >
          Skip to content
        </a>

        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <GrainOverlay />
      </body>
    </html>
  );
}
