"use client";

import { experience } from "@/data/experience";
import { motion } from "framer-motion";
import AnimateSection from "./AnimateSection";

export default function Experience() {
  return (
    <AnimateSection>
      <section id="experience" className="max-w-6xl mx-auto px-6 py-28">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-white tracking-tight">
          <span className="text-white">Experience</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              whileHover={{ scale: 1.03, boxShadow: "0 4px 24px #3b82f655" }}
              className="border border-white/10 rounded-2xl p-8 bg-gradient-to-br from-gray-900/80 to-black/80 hover:border-blue-500/60 transition-all duration-200 shadow-lg relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-1.5 top-2 w-3 h-3 rounded-full bg-blue-500 shadow-lg" />

              {/* Role */}
              <h3 className="text-xl font-bold text-blue-500 tracking-tight mb-1">
                {exp.role}
              </h3>

              {/* Company & Period */}
              <p className="text-gray-300 mb-3">
                {exp.company} 2 {exp.period}
              </p>

              {/* Points */}
              <ul className="list-disc ml-5 text-gray-400 space-y-2 text-sm">
                {exp.points.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </AnimateSection>
  );
}
