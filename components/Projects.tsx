"use client";

import AnimateSection from "./AnimateSection";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <AnimateSection>
      <section id="projects" className="max-w-6xl mx-auto px-6 py-28">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-white tracking-tight">
          <span className="text-white">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              whileHover={{ scale: 1.03, boxShadow: "0 4px 32px #3b82f655" }}
              className="border border-white/10 rounded-2xl p-8 bg-gradient-to-br from-gray-900/80 to-black/80 hover:border-blue-500/60 transition-all duration-200 shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-3 text-white tracking-tight">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-6 text-base">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full border border-blue-500/40 text-blue-400 bg-blue-500/10 font-medium tracking-wide"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="list-disc ml-6 text-gray-400 space-y-2 text-sm">
                {project.highlights.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </AnimateSection>
  );
}
