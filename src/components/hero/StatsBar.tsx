'use client';

import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Born In', value: 'Sirajganj', highlight: false },
  { label: 'Date of Birth', value: '20 November 2007', highlight: false },
];

export function StatsBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="
        w-full
        md:col-span-12
        flex items-center justify-between
        p-3.5 sm:p-5
        glass-card
        rounded-2xl
        border border-slate-200 dark:border-white/10
        text-center
        shadow-[0_8px_32px_rgba(15,23,42,0.08)]
        dark:shadow-[0_8px_32px_rgba(0,0,0,0.37)]
        mt-4 md:mt-2
        transition-colors duration-300
      "
    >
      {stats.map((stat, idx) => (
        <div
          key={stat.label}
          className={`
            flex-1
            px-1 sm:px-4
            ${
              idx === 1
                ? 'border-x border-slate-200 dark:border-white/10'
                : ''
            }
          `}
        >
          <span
            className="
              block
              text-[10px] sm:text-xs
              uppercase
              font-mono
              tracking-wider
              text-slate-500 dark:text-slate-400
              font-medium
            "
          >
            {stat.label}
          </span>

          <p
            className={`
              text-xs sm:text-sm md:text-base
              font-bold
              mt-0.5
              tracking-tight
              ${
                stat.highlight
                  ? 'text-cyan-600 dark:text-[#00f5ff] drop-shadow-[0_0_12px_rgba(0,245,255,0.25)] dark:drop-shadow-[0_0_12px_rgba(0,245,255,0.4)]'
                  : 'text-slate-900 dark:text-white'
              }
            `}
          >
            {stat.value}
          </p>
        </div>
      ))}
    </motion.div>
  );
}