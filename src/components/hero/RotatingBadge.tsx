'use client';

import React from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

export function RotatingBadge() {
  return (
    <div className="absolute -bottom-4 md:-bottom-5 z-20 flex items-center justify-center">
      <motion.a
        href="/MyResume.pdf"
        download="Toufiq_Resume.pdf"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        title="Download CV"
        className="
          relative
          w-20 h-20
          md:w-24 md:h-24
          rounded-full
          bg-gradient-to-tr
          from-violet-500
          to-purple-600
          flex items-center justify-center
          shadow-[0_0_25px_-4px_rgba(139,92,246,0.4)]
          dark:shadow-[0_0_25px_-4px_rgba(139,92,246,0.6)]
          border-2
          border-white
          dark:border-[#05070d]
          group
          transition-all
          cursor-pointer
        "
      >
        {/* Circular SVG Rotating Text */}
        <svg
          className="
            absolute inset-0
            w-full h-full
            rotate-badge
            text-[9px] md:text-[10px]
            tracking-widest
            uppercase
            font-semibold
            text-white/95
            fill-current
            pointer-events-none
            select-none
          "
          viewBox="0 0 100 100"
        >
          <path
            d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
            fill="transparent"
            id="circlePathMobile"
          />

          <text>
            <textPath href="#circlePathMobile" startOffset="0%">
              • DOWNLOAD CV • DOWNLOAD CV
            </textPath>
          </text>
        </svg>

        {/* Center Animated Icon */}
        <ArrowDown
          className="
            w-4 h-4
            md:w-5 md:h-5
            text-[#00f5ff]
            group-hover:translate-y-1
            transition-transform
            duration-300
          "
        />
      </motion.a>
    </div>
  );
}