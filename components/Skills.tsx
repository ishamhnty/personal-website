"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    category: "Languages",
    skills: ["Python", "Java", "C++", "SQL", "JavaScript"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["pandas", "NumPy", "scikit-learn", "TensorFlow", "Flask", "Node.js"],
  },
  {
    category: "Infrastructure & Tools",
    skills: [
      "PostgreSQL",
      "REST APIs",
      "Git",
      "GitHub",
      "Cloudflare Workers",
      "Cloudflare KV",
      "Solana",
      "Azure Data Lake",
    ],
  },
  {
    category: "Certifications",
    skills: [
      "Statistics with Python — U of Michigan",
      "Software Engineering Fundamentals — Duke",
    ],
  },
];

const highlights = [
  { label: "1st Place", sub: "UIUC Trading Competition (Jump Trading Game)" },
  { label: "3.9 GPA", sub: "CS @ Grainger College of Engineering" },
  { label: "Quant Trader", sub: "Quant at Illinois" },
  { label: "Algo Trader", sub: "Illini Blockchain" },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="skills" className="py-24 px-6 max-w-5xl mx-auto w-full">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <p className="text-indigo-500 text-xs font-mono font-semibold tracking-widest uppercase mb-2">
          04. Skills & Recognition
        </p>
        <h2 className="text-3xl font-bold text-slate-900">What I Work With</h2>
      </motion.div>

      {/* Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
        {highlights.map((h, i) => (
          <motion.div
            key={h.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-xl p-4"
          >
            <p className="text-lg font-bold text-indigo-600 mb-1">{h.label}</p>
            <p className="text-xs text-slate-500 leading-snug">{h.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Skill groups */}
      <div className="space-y-10">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.08, duration: 0.4 }}
          >
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3 font-mono">
              {group.category}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.04, y: -1 }}
                  className="text-sm px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg font-mono cursor-default hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
