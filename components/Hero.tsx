
"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import MorphSVG from "./MorphSVG";
import DrawSVG from "./DrawSVG";

const containerVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: "backOut", delay: 0.3 } },
  hover: { scale: 1.12, boxShadow: "0 0 60px #3b82f6cc" },
};

// Parallax layers config
const LAYERS = [
  { speed: 0.04, style: { zIndex: 1 } }, // Foreground
  { speed: 0.02, style: { zIndex: 0 } }, // Midground
  { speed: 0.01, style: { zIndex: -1 } }, // Background
];

export default function Hero() {
  // Parallax state
  const [parallax, setParallax] = useState({ x: 0, y: 0, scroll: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    function handleMouseMove(e) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setParallax((prev) => ({ ...prev, x: (e.clientX - w / 2) / w, y: (e.clientY - h / 2) / h }));
    }
    function handleScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      setParallax((prev) => ({ ...prev, scroll: scrollY }));
    }
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.section
      ref={heroRef}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen flex items-center justify-center text-center px-6 bg-linear-to-b from-black via-gray-900 to-gray-950 relative z-10 overflow-hidden"
      style={{ perspective: 1200 }}
    >
      {/* Parallax layers */}
      {LAYERS.map((layer, idx) => (
        <div
          key={idx}
          style={{
            ...layer.style,
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            transform: `translate3d(${parallax.x * 60 * layer.speed}px, ${parallax.y * 60 * layer.speed + parallax.scroll * layer.speed}px, 0) scale(${1 + layer.speed * 0.2})`,
            transition: "transform 0.1s cubic-bezier(.4,1.6,.6,1)",
          }}
        >
          {/* Example: add a subtle gradient or SVG for each layer if desired */}
          {idx === 2 && (
            <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
              <defs>
                <radialGradient id="bgParallax" cx="50%" cy="50%" r="80%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#000" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#bgParallax)" />
            </svg>
          )}
        </div>
      ))}

      <motion.div
        className="max-w-3xl w-full"
        variants={itemVariants}
        style={{ position: "relative", zIndex: 2 }}
      >
        {/* Profile Image */}
        <motion.div
          className="flex justify-center mb-10"
          variants={itemVariants}
        >
          <motion.div
            variants={imageVariants}
            whileHover="hover"
            style={{ borderRadius: "50%", boxShadow: "0 0 0 0 #3b82f6" }}
            whileTap={{ scale: 0.96, boxShadow: "0 0 0 8px #3b82f633" }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            <Image
              src="/profile.jpg"
              alt="Sujith Kumar profile picture"
              width={240}
              height={240}
              className="rounded-full border-4 border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.5)] transition-all duration-200 hover:shadow-[0_0_80px_rgba(59,130,246,0.7)]"
              priority
            />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight"
          variants={itemVariants}
        >
          <span className="text-white drop-shadow-lg">Machine Learning Engineer</span>
          <br />
          <span className="text-blue-500 drop-shadow-lg">
            Aspiring Data Scientist
          </span>
        </motion.h1>



        {/* SVG Line Drawing Animation */}
        <div style={{ display: "flex", justifyContent: "center", margin: "24px 0 8px 0" }}>
          <DrawSVG
            path="M10,40 Q80,10 160,40 T310,40"
            width={320}
            height={60}
            stroke="#3b82f6"
            strokeWidth={4}
            duration={2.2}
          />
        </div>

        {/* SVG Morphing Animation */}
        <div style={{ display: "flex", justifyContent: "center", margin: "0 0 24px 0" }}>
          <MorphSVG
            paths={[
              "M10,40 Q80,10 160,40 T310,40",
              "M10,40 Q80,70 160,40 T310,40",
              "M10,40 Q80,10 160,60 T310,40",
              "M10,40 Q80,70 160,20 T310,40"
            ]}
            width={320}
            height={60}
            stroke="#3b82f6"
            strokeWidth={4}
            duration={2.2}
          />
        </div>

        {/* Subtitle */}
        <motion.p
          className="text-gray-300 text-lg md:text-xl mb-10"
          variants={itemVariants}
        >
          Building scalable ML pipelines for speaker identification,
          noise reduction, and real-world audio intelligence.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex justify-center gap-6 flex-wrap"
          variants={itemVariants}
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.08, backgroundColor: "#2563eb", color: "#fff", boxShadow: "0 4px 32px #2563eb55" }}
            whileTap={{ scale: 0.96 }}
            className="bg-blue-500 text-white px-8 py-3 rounded-md font-semibold shadow-md hover:bg-blue-600 hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-blue-400"
            tabIndex={0}
          >
            View Projects
          </motion.a>

          <motion.a
            href="/Sujith_Kumar_Resume.pdf"
            download
            whileHover={{ scale: 1.08, backgroundColor: "#2563eb", color: "#fff", borderColor: "#2563eb", boxShadow: "0 4px 32px #2563eb33" }}
            whileTap={{ scale: 0.96 }}
            className="border border-blue-500 text-blue-500 px-8 py-3 rounded-md font-semibold hover:bg-blue-500 hover:text-white hover:border-blue-600 transition-all duration-200 focus:ring-2 focus:ring-blue-400"
            tabIndex={0}
          >
            Download Resume
          </motion.a>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
