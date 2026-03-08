"use client";


import { motion } from "framer-motion";
import AnimateSection from "./AnimateSection";

export default function Contact() {
  return (
    <AnimateSection>
      <section
        id="contact"
        className="max-w-5xl mx-auto px-6 py-28 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight">
          <span className="text-white">Get in Touch</span>
        </h2>

        <p className="text-gray-300 text-lg mb-10">
          I’m open to <span className="text-blue-400 font-medium">ML/AI Engineer</span>, <span className="text-blue-400 font-medium">Data Analyst</span>, and <span className="text-blue-400 font-medium">Data Scientist</span> roles, internships, and collaborations in applied AI, data science, and analytics.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          <motion.a
            href="mailto:sujithkumar0109@gmail.com"
            whileHover={{ scale: 1.08, backgroundColor: "#fff", color: "#000" }}
            className="bg-white text-black px-8 py-3 rounded-md font-semibold shadow-md hover:scale-105 transition-all duration-200"
          >
            Email Me
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/thangella-sujith-kumar/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08, borderColor: "#fff" }}
            className="border border-white/30 px-8 py-3 rounded-md font-semibold text-white hover:border-white transition-all duration-200"
          >
            LinkedIn
          </motion.a>

          <motion.a
            href="https://github.com/SujithKumar01"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08, borderColor: "#fff" }}
            className="border border-white/30 px-8 py-3 rounded-md font-semibold text-white hover:border-white transition-all duration-200"
          >
            GitHub
          </motion.a>
        </div>
      </section>
    </AnimateSection>
  );
}
