'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { SpotlightCard } from '../ui/SpotlightCard';

export function AboutSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('hello@example.com');
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };

  return (
<section
  id="about"
  className="
    relative
    px-4 sm:px-6 lg:px-8
    py-16 sm:py-20
  "
>
  <div className="max-w-5xl mx-auto">

    {/* Header */}
    <div className="mb-8 sm:mb-10">
      <div className="flex items-center gap-3 mb-2">
        <span className="h-px w-8 bg-cyan-400" />

        <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-cyan-500">
          About Me
        </span>
      </div>

      <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
        A little about{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
          me.
        </span>
      </h2>
    </div>


    {/* Main Card */}
    <div
      className="
        grid
        grid-cols-1
        md:grid-cols-12
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        dark:border-white/10
        bg-white
        dark:bg-[#080d17]
      "
    >

      {/* Picture */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="
          relative
          md:col-span-4
          h-72
          sm:h-80
          md:h-auto
          min-h-[320px]
          overflow-hidden
          bg-slate-950
          group
        "
      >
        <Image
          src="/aboutAvatar.jpeg"
          alt="Toufiq Talukder Portrait"
          fill
          sizes="(max-width: 768px) 100vw, 350px"
          className="
            object-cover
            object-center
            grayscale
            contrast-125
            brightness-[0.45]
            saturate-0
            transition-transform
            duration-700
            group-hover:scale-105
          "
        />

        {/* Dark overlay */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-[#020617]
            via-transparent
            to-transparent
          "
        />

        {/* Name */}
        <div className="absolute bottom-5 left-5">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />

            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300">
              Available
            </span>
          </div>

          <h3 className="text-xl font-bold text-white">
            Toufiq Talukder
          </h3>

          <p className="text-xs text-slate-300 mt-1">
            Full Stack Developer
          </p>
        </div>
      </motion.div>


      {/* Details */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="
          md:col-span-8
          p-6
          sm:p-8
          flex
          flex-col
          justify-center
        "
      >

        {/* Intro */}
        <div className="mb-5">
          <p className="text-lg font-semibold text-slate-900 dark:text-white">
            Hey, I'm Toufiq! <span className="text-cyan-400">🚀</span>
          </p>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-6">
            I’m a passionate developer who turns coffee and curiosity
            into pixel-perfect applications.
          </p>
        </div>


        {/* Two Small Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

          <div
            className="
              rounded-xl
              border
              border-slate-200
              dark:border-white/10
              bg-slate-50
              dark:bg-white/[0.03]
              p-4
            "
          >
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-500">
              What I love
            </h3>

            <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-5">
              Building clean interfaces, solving problems, and creating
              applications where design and functionality meet.
            </p>
          </div>


          <div
            className="
              rounded-xl
              border
              border-slate-200
              dark:border-white/10
              bg-slate-50
              dark:bg-white/[0.03]
              p-4
            "
          >
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-violet-500">
              Outside code
            </h3>

            <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-5">
              I enjoy sports, reading books, and exploring fresh ideas
              that keep me inspired.
            </p>
          </div>

        </div>


        {/* Journey */}
        <div className="mt-5">

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-6">
            My journey into programming started with 
{' '}
            <span className="font-mono text-cyan-500">
              curiosity
            </span>{' '}
            about how technology works and gradually grew into a passion for 
            <span className="font-semibold text-slate-900 dark:text-white">
              building, problem-solving
            </span>{' '}
            and creating things from scratch. With every project, I’ve learned something new and continued to grow as a developer and continuous learning.
          </p>

        </div>


        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">

          <a
            href="#contact"
            className="
              px-5 py-2.5
              rounded-lg
              bg-gradient-to-r
              from-orange-500
              to-amber-500
              text-slate-950
              font-bold
              text-xs
              uppercase
              tracking-wide
              flex
              items-center
              justify-center
              gap-2
              transition
              hover:scale-[1.02]
              active:scale-95
            "
          >
            Contact Me
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <a
            href="/MyResume.pdf"
            download="Toufiq_Resume.pdf"
            className="
              px-5 py-2.5
              rounded-lg
              border
              border-slate-300
              dark:border-white/10
              bg-slate-100
              dark:bg-white/5
              hover:bg-slate-200
              dark:hover:bg-white/10
              text-slate-900
              dark:text-white
              font-bold
              text-xs
              uppercase
              tracking-wide
              flex
              items-center
              justify-center
              gap-2
              transition
              active:scale-95
            "
          >
            <Download className="w-3.5 h-3.5 text-cyan-500" />
            Download CV
          </a>

        </div>

      </motion.div>

    </div>
  </div>
</section>
  );
}