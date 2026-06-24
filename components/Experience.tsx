"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    company: "Gallagher",
    role: "Business Intelligence Intern",
    period: "Jun 2026 – Sep 2026",
    current: true,
    bullets: [
      "Incoming intern supporting technology and analytics initiatives across insurance and client service workflows.",
    ],
  },
  {
    company: "GamePlay Inc.",
    role: "Software Intern",
    period: "Jan 2026 – May 2026",
    bullets: [
      "Built an ML image recognition pipeline using Python and TensorFlow to classify and process 1,000+ images.",
      "Developed PostgreSQL backend functionality for a sports-focused mobile application.",
      "Integrated ML and backend data workflows with mobile app features, collaborating with cross-functional teams.",
    ],
  },
  {
    company: "Disruption Lab",
    role: "Strategy Analyst",
    period: "Sep 2025 – Dec 2025",
    bullets: [
      "Defined product requirements for an LLM-powered chatbot improving student access to UIUC resources.",
      "Collaborated with engineers and designers to evaluate chatbot workflows and deployment feasibility.",
      "Developed scalability and deployment strategy for institutional adoption.",
    ],
  },
  {
    company: "State Farm",
    role: "Intern",
    period: "Jun 2024 – Sep 2024",
    bullets: [
      "Built customer segmentation insights identifying $50K in potential revenue opportunities.",
      "Developed targeted marketing recommendations that improved customer engagement by 35%.",
      "Led social media performance analysis contributing to a 50% increase in brand engagement.",
    ],
  },
  {
    company: "Epic Insurance Brokers & Consultants",
    role: "Data Analyst",
    period: "Jun 2023 – Sep 2023",
    bullets: [
      "Developed Python and SQL data cleansing workflows to process and validate 1M+ records monthly.",
      "Built ETL logic reducing recurring data errors by 85%.",
      "Designed validation checks and transformation logic for Azure Data Lake data quality framework.",
    ],
  },
];

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof experiences)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-2 bottom-0 w-px bg-slate-100" />
      {/* Timeline dot */}
      <div
        className={`absolute left-[-4px] top-2 w-2 h-2 rounded-full border-2 ${
          exp.current
            ? "bg-indigo-500 border-indigo-500"
            : "bg-white border-slate-300"
        }`}
      />

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
        <div>
          <h3 className="font-semibold text-slate-900 text-base">
            {exp.role}
          </h3>
          <p className="text-indigo-600 text-sm font-medium">{exp.company}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {exp.current && (
            <span className="text-xs px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full font-medium border border-indigo-100">
              Current
            </span>
          )}
          <span className="text-xs text-slate-400 font-mono">{exp.period}</span>
        </div>
      </div>

      <ul className="space-y-1.5">
        {exp.bullets.map((b, i) => (
          <li key={i} className="text-sm text-slate-500 leading-relaxed flex gap-2">
            <span className="text-indigo-300 mt-1.5 shrink-0">—</span>
            {b}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto w-full">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <p className="text-indigo-500 text-xs font-mono font-semibold tracking-widest uppercase mb-2">
          02. Experience
        </p>
        <h2 className="text-3xl font-bold text-slate-900">Where I&apos;ve Worked</h2>
      </motion.div>

      <div>
        {experiences.map((exp, i) => (
          <ExperienceCard key={exp.company} exp={exp} index={i} />
        ))}
      </div>
    </section>
  );
}
