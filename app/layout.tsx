
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Inter } from "next/font/google";

import CursorBackground from "../components/CursorBackground";
import LoadingDots from "../components/LoadingDots";

const inter = Inter({ subsets: ["latin"] });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sujith Kumar | Machine Learning Engineer",
  description:
    "Machine Learning Engineer specializing in Audio AI, speaker diarization, noise reduction, and production-grade ML systems.",

  openGraph: {
    title: "Sujith Kumar | Machine Learning Engineer",
    description:
      "Production-grade ML systems for audio intelligence, large-scale pipelines, and speaker identification.",
    url: "https://YOUR-VERCEL-URL.vercel.app",
    siteName: "Sujith Kumar Portfolio",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Sujith Kumar Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0b0f19] text-white antialiased`}>
        <CursorBackground />
        {/* Loading animation overlay (example, can be conditionally rendered) */}
        <div id="global-loading" style={{ position: "fixed", top: 24, right: 32, zIndex: 10000 }}>
          <LoadingDots color="#3b82f6" size={14} />
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
      </body>
    </html>
  );
}

