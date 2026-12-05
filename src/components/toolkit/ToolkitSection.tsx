'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { frontendTech, backendTech } from '@/data/portfolioData';
import { TechCard } from './TechCard';

export function ToolkitSection() {
  return (
    <section
      className="
        py-20 md:py-28
        border-b
        border-slate-200 dark:border-white/5
        transition-colors duration-300
      "
      id="toolkit"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16"
      >

        {/* Left Side */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <span className="text-xs font-mono tracking-widest text-cyan-600 dark:text-[#00f5ff] uppercase font-semibold">
            Toolkit
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Tools behind
            <span className="block text-slate-400 dark:text-slate-500">
              the work.
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm sm:text-base leading-7 text-slate-600 dark:text-slate-400">
            A collection of technologies I use to build modern, scalable and
            user-focused web applications.
          </p>

          {/* Stats */}
<div className="mt-8 max-w-sm">
  <p className="text-sm font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4">
    Languages
  </p>

  <div className="grid grid-cols-2 gap-x-6 gap-y-4">
    {/* C */}
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center">
        <span className="text-sm font-bold text-cyan-500 dark:text-cyan-400">
          C
        </span>
      </div>

      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        C
      </span>
    </div>

    {/* C++ */}
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-purple-500/10 border border-purple-400/30 flex items-center justify-center">
        <span className="text-xs font-bold text-purple-500 dark:text-purple-400">
          C++
        </span>
      </div>

      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        C++
      </span>
    </div>

    {/* Python */}
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-yellow-500/10 border border-yellow-400/30 flex items-center justify-center">
        <span className="text-[10px] font-bold text-yellow-600 dark:text-yellow-400">
          Py
        </span>
      </div>

      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        Python
      </span>
    </div>

    {/* Java */}
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-red-500/10 border border-red-400/30 flex items-center justify-center">
        <span className="text-xs font-bold text-red-500 dark:text-red-400">
          J
        </span>
      </div>

      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        Java
      </span>
    </div>
  </div>
</div>
        </div>

        {/* Right Side */}
        <div className="lg:col-span-8">

          {/* Frontend */}
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400">
                01
              </span>

              <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-800 dark:text-slate-200">
                Frontend
              </h3>

              <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {frontendTech.map((tech, idx) => (
                <TechCard
                  key={tech.name}
                  item={tech}
                  index={idx}
                />
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="mt-12">
            <div className="flex items-center gap-4 mb-5">
              <span className="text-xs font-mono text-purple-600 dark:text-purple-400">
                02
              </span>

              <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-800 dark:text-slate-200">
                Backend
              </h3>

              <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {backendTech.map((tech, idx) => (
                <TechCard
                  key={tech.name}
                  item={tech}
                  index={idx + 5}
                />
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}