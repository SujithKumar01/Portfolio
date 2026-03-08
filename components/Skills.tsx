"use client";

import { motion } from "framer-motion";
import AnimateSection from "./AnimateSection";

export default function Skills() {
  const skillGroups: [string, string[]][] = [
    [
      "ML / DL",
      [
        "TensorFlow",
        "Keras",
        "Scikit-learn",
        "PyTorch (basic)",
        "NLP",
        "NLTK",
        "TF-IDF",
      ],
    ],
    [
      "Data",
      [
        "Python (Pandas, NumPy, Matplotlib, Seaborn)",
        "MySQL",
        "MongoDB",
        "Excel",
      ],
    ],
    [
      "BI & Viz",
      [
        "Power BI",
        "Tableau",
      ],
    ],
    [
      "DevOps",
      [
        "Docker",
        "Git",
        "Linux",
        "Bash scripting",
        "Jupyter Notebook",
        "VS Code",
      ],
    ],
    [
      "Cloud",
      [
        "AWS (learning)",
        "containerised deployment workflows",
      ],
    ],
  ];

  return (
    <AnimateSection>
      <section id="skills" className="max-w-6xl mx-auto px-6 py-28">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-white tracking-tight">
          <span className="text-white">Skills</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map(([title, skills], i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              whileHover={{ scale: 1.06, boxShadow: "0 4px 24px #3b82f655" }}
              className="border border-white/10 rounded-2xl p-6 bg-gradient-to-br from-gray-900/80 to-black/80 hover:border-blue-500/60 transition-all duration-200 shadow-lg"
            >
              <h3 className="text-xl font-bold text-blue-500 mb-4 tracking-tight">
                {title}
              </h3>

              <ul className="text-gray-400 space-y-2">
                {skills.map((skill, j) => (
                  <li key={j}>{skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </AnimateSection>
  );
}
