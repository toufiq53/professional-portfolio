
'use client';

import { motion } from 'framer-motion';

export function BackgroundGlow() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-slate-50 dark:bg-[#08090c]">
      {/* =========================
          LARGE AURORA LIGHT
      ========================== */}

      <motion.div
        animate={{
          x: [0, 80, -60, 0],
          y: [0, -40, 50, 0],
          rotate: [0, 8, -5, 0],
          scale: [1, 1.08, 0.95, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          -top-40
          left-[10%]
          w-[700px]
          h-[300px]
          md:w-[1000px]
          md:h-[450px]
          rounded-full
          bg-gradient-to-r
          from-blue-500/[0.04] dark:from-blue-500/[0.08]
via-violet-500/[0.03] dark:via-violet-500/[0.06]
          to-transparent
          blur-[100px]
          rotate-[-15deg]
        "
      />

      {/* =========================
          SECOND AURORA
      ========================== */}

      <motion.div
        animate={{
          x: [0, -70, 40, 0],
          y: [0, 50, -30, 0],
          rotate: [0, -10, 6, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          top-[25%]
          -right-60
          w-[700px]
          h-[300px]
          md:w-[1000px]
          md:h-[400px]
          rounded-full
          bg-gradient-to-l
          from-indigo-500/[0.04] dark:from-indigo-500/[0.07]
via-blue-400/[0.025] dark:via-blue-400/[0.04]
          to-transparent
          blur-[110px]
          rotate-[20deg]
        "
      />

      {/* =========================
          BOTTOM AURORA
      ========================== */}

      <motion.div
        animate={{
          x: [0, 50, -40, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          bottom-[-180px]
          left-[10%]
          w-[700px]
          h-[300px]
          md:w-[1000px]
          md:h-[400px]
          rounded-full
          bg-gradient-to-r
          from-violet-500/[0.03] dark:from-violet-500/[0.05]
via-blue-500/[0.025] dark:via-blue-500/[0.04]
          to-transparent
          blur-[120px]
        "
      />

      {/* =========================
          SOFT LIGHT BEAM
      ========================== */}

      <motion.div
        animate={{
          opacity: [0.15, 0.35, 0.15],
          x: [-100, 100, -100],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          top-[15%]
          left-[25%]
          w-[2px]
          h-[500px]
          bg-gradient-to-b
          from-transparent
          via-cyan-500/[0.06] dark:via-white/[0.12]
          to-transparent
          blur-[2px]
          rotate-[25deg]
        "
      />

      <motion.div
        animate={{
          opacity: [0.1, 0.25, 0.1],
          x: [100, -100, 100],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          top-[30%]
          right-[25%]
          w-[2px]
          h-[450px]
          bg-gradient-to-b
          from-transparent
          via-blue-300/[0.08] dark:via-blue-300/[0.12]
          to-transparent
          blur-[2px]
          rotate-[-25deg]
        "
      />

      {/* =========================
          FLOATING PARTICLES
      ========================== */}

      <motion.div
        animate={{
          y: [0, -30, 0],
          opacity: [0.2, 0.7, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          top-[20%]
          left-[20%]
          w-1
          h-1
          rounded-full
          bg-slate-400 dark:bg-white
shadow-[0_0_12px_rgba(100,116,139,0.35)]
dark:shadow-[0_0_12px_rgba(255,255,255,0.7)]
        "
      />

      <motion.div
        animate={{
          y: [0, 40, 0],
          opacity: [0.15, 0.6, 0.15],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          top-[40%]
          left-[70%]
          w-1
          h-1
          rounded-full
          bg-blue-300
          shadow-[0_0_12px_rgba(147,197,253,0.7)]
        "
      />

      <motion.div
        animate={{
          y: [0, -25, 0],
          opacity: [0.1, 0.5, 0.1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          top-[65%]
          left-[45%]
          w-1
          h-1
          rounded-full
          bg-violet-300
          shadow-[0_0_12px_rgba(196,181,253,0.7)]
        "
      />

      <motion.div
        animate={{
          y: [0, 35, 0],
          opacity: [0.15, 0.5, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          top-[75%]
          right-[20%]
          w-1
          h-1
          rounded-full
          bg-white
          shadow-[0_0_12px_rgba(255,255,255,0.6)]
        "
      />

      {/* =========================
          CENTER DEPTH
      ========================== */}

      <div
        className="
    absolute
    inset-0
    bg-[radial-gradient(
      ellipse_at_center,
      transparent_0%,
      rgba(248,250,252,0.25)_55%,
      rgba(248,250,252,0.8)_100%
    )]
    dark:bg-[radial-gradient(
      ellipse_at_center,
      transparent_0%,
      rgba(8,9,12,0.25)_55%,
      rgba(8,9,12,0.9)_100%
    )]
  "
      />

    </div>
  );
}
