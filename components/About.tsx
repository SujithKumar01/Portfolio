"use client";

import { motion } from "framer-motion";
import AnimateSection from "./AnimateSection";
import type { Variants } from "framer-motion";

const containerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};


export default function About() {
  return (
    <AnimateSection>
      <section
        id="about"
        className="max-w-6xl mx-auto px-6 py-28"
      >
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-white tracking-tight">
          <span className="text-white">About</span> <span className="text-blue-500">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 bg-gradient-to-br from-gray-900/80 to-black/80 rounded-2xl p-8">
          {/* Left side – Text */}
          <div className="text-gray-400 text-lg leading-relaxed">
            <h3 className="text-2xl font-bold text-white mb-2">SUJITH KUMAR THANGELLA</h3>
            <p className="mb-2 text-blue-400 font-semibold">ML/AI Engineer | Data Analyst | Data Scientist</p>
            <p className="mb-6">
              Results-driven ML/AI Engineer, Data Analyst, and aspiring Data Scientist with 1.5+ years of industry experience — including a 7-month internship and full-time role at Pinaca Technologies — building and implementing machine learning models for real-world audio intelligence systems. Proficient in statistical analysis, data visualization, predictive modeling, and Python-based ML workflows. Currently pursuing advanced studies in Data Science in Germany; seeking opportunities in ML/AI engineering, data analysis, or data science to apply and expand expertise in real-world engineering environments.
            </p>
            <div className="mb-4">
              <span className="block text-white font-medium">Location:</span>
              <span className="block">Berlin, Germany</span>
            </div>
          </div>

          {/* Right side – Animated Highlight Cards */}
          <motion.div
            className="space-y-6"
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                title: "🎙 Audio Machine Learning",
                desc: "Speaker diarization, noise reduction (GANs, DTLN), and speaker detection in real-world audio.",
              },
              {
                title: "⚙️ Production ML Systems",
                desc: "Large-scale batch processing, automation, MongoDB, and containerized pipelines.",
              },
              {
                title: "🔁 Continuous Improvement",
                desc: "Vector embeddings, false-positive reduction, and automated retraining workflows.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={cardVariant}
                whileHover={{ scale: 1.03 }}
                className="border border-white/10 rounded-xl p-6 bg-black/40
                           hover:border-blue-500/40 transition"
              >
                <h3 className="font-semibold text-blue-500 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </AnimateSection>
  );
}
