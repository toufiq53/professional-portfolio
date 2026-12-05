'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { HexagonAvatar } from './HexagonAvatar';
// import { StatsBar } from './StatsBar';
import { FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon } from '../ui/BrandIcons';

export function HeroSection() {
  return (
    <section
      className="
        
        border-b border-slate-200 dark:border-white/5
        pt-8 pb-16
        md:pt-16 md:pb-24
        transition-colors duration-300
      "
    >

      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div
          className="
            absolute -left-40 top-20
            h-80 w-80
            rounded-full
            bg-cyan-500/[0.04]
            dark:bg-cyan-500/5
            blur-[120px]
          "
        />

        <div
          className="
            absolute right-[-100px] top-10
            h-[450px] w-[450px]
            rounded-full
            bg-blue-500/[0.035]
            dark:bg-emerald-500/5
            blur-[140px]
          "
        />

        <div
          className="
            absolute bottom-0 left-1/2
            h-60 w-60
            -translate-x-1/2
            rounded-full
            bg-blue-500/[0.035]
            dark:bg-blue-500/5
            blur-[120px]
          "
        />

      </div>

      <div className="relative flex flex-col items-center gap-12 md:grid md:grid-cols-12 md:gap-8 lg:gap-12">

        {/* ================= LEFT COLUMN ================= */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.8,
            ease: 'easeOut',
          }}
          className="w-full md:col-span-7 flex flex-col items-center gap-5 text-center md:items-start md:gap-6 md:pr-6 md:text-left"
        >

          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="
              inline-flex items-center gap-2
              rounded-full
              border border-emerald-500/30
              bg-white/70 dark:bg-white/[0.03]
              px-3.5 py-1.5
              text-xs font-medium
              text-slate-700 dark:text-slate-300
              shadow-sm
              backdrop-blur-md
            "
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>

            <span>Available for projects</span>
          </motion.div>

          {/* Hero Title */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl"
          >
            <span className="text-slate-900 dark:text-white">
               __Toufiq Talukder
            </span>

            <br />

            <span className="text-slate-600 dark:text-slate-300">
              I'm a{' '}
            </span>

            <span className="bg-gradient-to-r from-cyan-500 dark:from-[#00f5ff] via-indigo-500 dark:via-indigo-300 to-pink-500 dark:to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,245,255,0.18)] dark:drop-shadow-[0_0_25px_rgba(0,245,255,0.35)]">
              Full Stack Developer
            </span>
          </motion.h1>

          {/* Hero Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400 md:max-w-xl md:text-base"
          >
            I'm a Full Stack Developer &amp; I'm very passionate and dedicated
            to my work. I have acquired the skills and knowledge necessary to
            make your project a success.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="flex w-full flex-row items-center justify-center gap-3 pt-1 sm:w-auto md:justify-start"
          >

            {/* About Me */}
            <a
              href="/MyResume.pdf"
              download="Toufiq_Resume.pdf"
              className="
                   group
                flex-1
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-full
                border
                border-slate-200 dark:border-white/10
                bg-white/60 dark:bg-white/[0.03]
                px-5 py-3
                text-xs font-semibold
                text-slate-700 dark:text-slate-200
                backdrop-blur-md
                transition-all duration-300
                hover:border-cyan-500/40
                hover:bg-slate-50 dark:hover:bg-white/10
                hover:text-slate-900 dark:hover:text-white
                active:scale-95
                sm:flex-initial
                sm:px-7
                sm:text-sm
              "
            >
              <Download className="w-3.5 h-3.5 text-cyan-600 dark:text-[#00f5ff]" />
              <span>Resume</span>

            </a>

            {/* My Works */}
            <a
              href="#portfolio"
              className="
                group
                flex-1
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-full
                border
                border-slate-200 dark:border-white/10
                bg-white/60 dark:bg-white/[0.03]
                px-5 py-3
                text-xs font-semibold
                text-slate-700 dark:text-slate-200
                backdrop-blur-md
                transition-all duration-300
                hover:border-cyan-500/40
                hover:bg-slate-50 dark:hover:bg-white/10
                hover:text-slate-900 dark:hover:text-white
                active:scale-95
                sm:flex-initial
                sm:px-7
                sm:text-sm
              "
            >
              <span>My Works</span>

              <ArrowRight
                className="
                  h-3.5 w-3.5
                  text-cyan-600 dark:text-[#00f5ff]
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </a>

          </motion.div>

          {/* Small Tech Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="
              mt-2
              flex items-center gap-3
              text-[10px] uppercase
              tracking-[0.25em]
              text-slate-400 dark:text-slate-600
              sm:text-xs
            "
          >
            <span className="h-px w-8 bg-slate-300 dark:bg-slate-700" />
            {/* Social Links */}
            <div className="flex items-center gap-2.5 sm:gap-3 pt-1">

              <a
                href="https://facebook.com/ishraq313"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Profile"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl glass-card border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-[#00f5ff] hover:border-[#00f5ff]/40 hover:scale-110 active:scale-95 transition-all"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/mhmad_toufiq"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl glass-card border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-pink-500 dark:hover:text-pink-400 hover:border-pink-500/40 hover:scale-110 active:scale-95 transition-all"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl glass-card border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-[#00f5ff] hover:border-[#00f5ff]/40 hover:scale-110 active:scale-95 transition-all"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>

              <a
                href="https://github.com/toufiq53"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl glass-card border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-purple-500 dark:hover:text-purple-400 hover:border-purple-500/40 hover:scale-110 active:scale-95 transition-all"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>

            </div>


            <span className="h-px w-8 bg-slate-300 dark:bg-slate-700" />
          </motion.div>

        </motion.div>

        {/* ================= RIGHT COLUMN ================= */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            duration: 0.9,
            ease: 'easeOut',
            delay: 0.15,
          }}
          className="relative flex w-full items-center justify-center md:col-span-5 md:my-0"
        >

          {/* Right Side Ambient Glow */}
          <div
            className="
              pointer-events-none
              absolute
              h-[280px] w-[280px]
              rounded-full
              bg-cyan-400/[0.04]
              dark:bg-cyan-400/5
              blur-[90px]
              sm:h-[360px] sm:w-[360px]
            "
          />

          <HexagonAvatar />

        </motion.div>

        {/* ================= STATS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.65,
            duration: 0.7,
            ease: 'easeOut',
          }}
          className="w-full md:col-span-12"
        >
          {/* <StatsBar /> */}
          {/* Hero Bottom Transition */}
<div className="mt-8 flex justify-center md:mt-10">
  <div className="h-px w-24 bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
</div>
        </motion.div>

      </div>
    </section>
  );
}