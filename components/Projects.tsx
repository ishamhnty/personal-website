"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    name: "Adela",
    subtitle: "HackIllinois — Blockchain Payments Infrastructure",
    description:
      "A Solana-based payment disbursement API built for the HackIllinois Stripe track. Enables single-use code redemption and secure transfers to verified wallets, backed by a Cloudflare-managed transaction ledger.",
    tags: ["Solana", "Cloudflare Workers", "Cloudflare KV", "Blockchain", "REST API"],
    wip: false,
    link: null,
  },
  {
    name: "Itinerate",
    subtitle: "AI Trip Planner Platform",
    description:
      "A customer-centric travel planning platform built on extensive user feedback. Integrates ChatGPT API for personalized recommendations with secure authentication and version-controlled development.",
    tags: ["ChatGPT API", "JavaScript", "Auth", "GitHub"],
    wip: true,
    link: null,
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="group relative bg-white border border-slate-100 rounded-2xl p-7 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <h3 className="text-lg font-bold text-slate-900">{project.name}</h3>
            {project.wip && (
              <span className="text-xs px-2 py-0.5 bg-amber-50 text-amber-600 border border-amber-100 rounded-full font-medium">
                WIP
              </span>
            )}
          </div>
          <p className="text-xs text-indigo-500 font-medium">{project.subtitle}</p>
        </div>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-slate-400 hover:text-indigo-600 transition-colors"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        )}
      </div>

      <p className="text-sm text-slate-500 leading-relaxed mb-5">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 bg-slate-50 text-slate-500 rounded-md font-mono border border-slate-100"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="projects" className="py-24 px-6 max-w-5xl mx-auto w-full">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <p className="text-indigo-500 text-xs font-mono font-semibold tracking-widest uppercase mb-2">
          03. Projects
        </p>
        <h2 className="text-3xl font-bold text-slate-900">Things I&apos;ve Built</h2>
        <p className="text-slate-400 text-sm mt-2">
          Some projects are still cooking —{" "}
          <span className="text-amber-500 font-medium">WIP</span> means more coming soon.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
