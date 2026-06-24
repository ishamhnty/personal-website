"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const interests = ["Poker", "Yoga", "House Music", "Reading"];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto w-full">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <p className="text-indigo-500 text-xs font-mono font-semibold tracking-widest uppercase mb-2">
          01. About
        </p>
        <h2 className="text-3xl font-bold text-slate-900">A Bit About Me</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4 text-slate-600 leading-relaxed"
        >
          <p>
            I&apos;m a second-year CS student at{" "}
            <span className="text-indigo-600 font-medium">
              UIUC&apos;s Grainger College of Engineering
            </span>{" "}
            with a minor in Mathematics, maintaining a 3.9 GPA. My coursework
            spans data structures, numerical methods, linear algebra, and
            combinatorics — the kind of foundation that makes hard problems tractable.
          </p>
          <p>
            I&apos;m drawn to places where software meets real-world complexity:
            quantitative trading, data engineering, and building products that
            actually get used. I&apos;ve interned across insurance tech, sports apps,
            and fintech — and I&apos;m currently trading algorithmically at{" "}
            <span className="text-indigo-600 font-medium">Quant at Illinois</span> and{" "}
            <span className="text-indigo-600 font-medium">Illini Blockchain</span>.
          </p>
          <p>
            Outside the terminal, I&apos;m probably at a poker table, on a yoga mat,
            at a house music show, or halfway through a good book.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono mb-4">
              Education
            </h3>
            <div>
              <p className="font-semibold text-slate-900">
                University of Illinois Urbana-Champaign
              </p>
              <p className="text-sm text-indigo-600 font-medium mt-0.5">
                B.S. Computer Science &middot; Math Minor
              </p>
              <p className="text-xs text-slate-400 mt-1 font-mono">
                Expected May 2028 &middot; GPA: 3.9
              </p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono mb-4">
              Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="text-sm px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono mb-4">
              Coursework
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Data Structures & Algorithms",
                "Linear Algebra",
                "Combinatorics",
                "Numerical Methods",
                "Discrete Structures",
                "Multivariable Calc",
                "Differential Equations",
              ].map((course) => (
                <span
                  key={course}
                  className="text-xs px-2.5 py-1 bg-white border border-slate-200 text-slate-500 rounded-md font-mono"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
