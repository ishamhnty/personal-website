"use client";

import { motion, type Transition } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" } as Transition,
});

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-16 max-w-5xl mx-auto w-full">
      <motion.p
        {...fadeUp(0.1)}
        className="text-indigo-500 text-sm font-mono font-semibold tracking-widest uppercase mb-4"
      >
        Hi, I&apos;m
      </motion.p>

      <motion.h1
        {...fadeUp(0.2)}
        className="text-6xl md:text-8xl font-bold tracking-tight text-slate-900 mb-4 leading-none"
      >
        Isha Mohanty
      </motion.h1>

      <motion.h2
        {...fadeUp(0.3)}
        className="text-2xl md:text-3xl font-medium text-slate-400 mb-8"
      >
        CS @ UIUC &middot; Math Minor &middot; Builder
      </motion.h2>

      <motion.p
        {...fadeUp(0.4)}
        className="text-lg text-slate-600 max-w-2xl leading-relaxed mb-10"
      >
        I&apos;m a Computer Science student at the University of Illinois Urbana-Champaign
        passionate about the intersection of technology and finance. I&apos;ve built everything
        from ML pipelines and blockchain payment APIs to customer segmentation models —
        and I&apos;m always looking for the next problem to sink my teeth into.
      </motion.p>

      <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg hover:border-indigo-300 hover:text-indigo-600 transition-colors"
        >
          Get in Touch
        </a>
        <a
          href="https://github.com/ishamhnty"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg hover:border-indigo-300 hover:text-indigo-600 transition-colors"
        >
          GitHub
        </a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-xs text-slate-300 tracking-widest uppercase font-mono">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-0.5 h-6 bg-gradient-to-b from-slate-300 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
