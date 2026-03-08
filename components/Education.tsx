"use client";

import { motion } from "framer-motion";
import AnimateSection from "./AnimateSection";

export default function Education() {
  const education = [
    {
      degree: "B.Tech in Electronics & Communication Engineering",
      institute: "UCE Narasaraopet, JNTUK",
      period: "2018 – 2022",
      location: "India",
      highlight: true,
      extra: [
        "IEEE Member",
        "Organiser of College Technical Fest",
        "NSS Volunteer",
      ],
    },
    {
      degree: "PG Certificate — Data Analytics & Machine Learning",
      institute: "Imarticus Learning",
      period: "Nov 2022 – Aug 2023",
      location: "Hyderabad, India",
      extra: [
        "Top 10 finish in Imarticus Learning Hackathon (2023)",
      ],
    },
  ];

  return (
    <AnimateSection>
      <section id="education" className="max-w-6xl mx-auto px-6 py-28">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-12 text-white tracking-tight">
          Education
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ scale: 1.03, boxShadow: "0 4px 24px #3b82f655" }}
              className={`border border-white/10 rounded-2xl p-8 bg-gradient-to-br from-gray-900/80 to-black/80 hover:border-blue-500/60 transition-all duration-200 shadow-lg`}
            >
              <h3 className="text-xl font-bold text-blue-500 mb-1">
                {edu.degree}
              </h3>

              <p className="text-white font-medium">
                {edu.institute}
              </p>

              <p className="text-gray-400 mt-1">
                {edu.period}
              </p>

              <p className="text-gray-400 text-sm mt-1">
                {edu.location}
              </p>
              {edu.extra && (
                <ul className="list-disc ml-5 text-gray-400 text-sm mt-2 space-y-1">
                  {edu.extra.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </section>
    </AnimateSection>
  );
}
