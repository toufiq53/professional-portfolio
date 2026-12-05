'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export function HexagonAvatar() {
  return (
    <div className="relative w-[380px] h-[380px] sm:w-[490px] sm:h-[490px] flex items-center justify-center select-none group">

      {/* =========================================================
          BACKGROUND GLOW
      ========================================================= */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.18, 0.32, 0.18],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          w-[330px] h-[330px]
sm:w-[420px] sm:h-[420px]
          rounded-full
          bg-cyan-500/[0.05]
          dark:bg-cyan-500/10
          blur-[70px]
        "
      />

      {/* Secondary Violet Glow */}
      <motion.div
        animate={{
          scale: [1.05, 0.95, 1.05],
          opacity: [0.10, 0.20, 0.10],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
          w-[420px] h-[420px]
sm:w-[530px] sm:h-[530px]
          rounded-full
          bg-violet-500/[0.04]
          dark:bg-violet-500/10
          blur-[80px]
        "
      />

      {/* =========================================================
          OUTER ORBIT
      ========================================================= */}

      <div
        className="
          absolute inset-2 sm:inset-3
          rounded-full
          border border-cyan-500/15
          dark:border-cyan-400/15
        "
      />

      {/* Dashed secondary orbit */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="
          absolute inset-7 sm:inset-10
          rounded-full
          border border-dashed
          border-violet-400/10
          dark:border-cyan-300/10
        "
      />

      {/* =========================================================
          MOVING ORBIT LIGHT
      ========================================================= */}

      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-2 sm:inset-3 pointer-events-none"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">


        </div>
      </motion.div>

      {/* Second moving light */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-2 sm:inset-3 pointer-events-none"
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">

          <span
            className="
              block
              w-1.5 h-1.5
              rounded-full
              bg-violet-400
              shadow-[0_0_10px_2px_rgba(167,139,250,0.6)]
            "
          />

        </div>
      </motion.div>

      {/* =========================================================
          PORTRAIT GLOW
      ========================================================= */}

      <motion.div
        animate={{
          scale: [1, 1.035, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          absolute
        w-[300px] h-[300px]
sm:w-[390px] sm:h-[390px]
          rounded-full
          bg-cyan-500/[0.08]
          dark:bg-cyan-500/20
          blur-3xl
        "
      />

      {/* =========================================================
          PORTRAIT
      ========================================================= */}

      <motion.div
        animate={{
          y: [0, -4, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="
          relative
         w-[320px] h-[320px] sm:w-[410px] sm:h-[410px]
          rounded-full
          p-[6px]
          bg-gradient-to-br
          from-cyan-400
          via-violet-500
          to-slate-300
          dark:from-[#F2765E]
          dark:via-[#F2765E]
          dark:to-[#F2765E]
          shadow-[0_0_50px_5px_rgba(34,211,238,0.12)]
          dark:shadow-[0_0_60px_8px_rgba(0,245,255,0.18)]
          z-10
        "
      >

        {/* Inner border */}
        <div
          className="
            relative
            w-full h-full
            rounded-full
            overflow-hidden
            bg-slate-100
            dark:bg-[#081110]
            border
            border-slate-200
            dark:border-white/10
          "
        >

          <Image
  src="/avatar.png"
  alt="Toufiq Profile Portrait"
  fill
  sizes="(max-width: 640px) 320px, 410px"
  priority
  className="
    object-cover
    object-[center_12%]
    transition-transform
    duration-700
    ease-out
    group-hover:scale-105
  "
/>

          {/* Portrait bottom shade */}
          <div
            className="
              absolute inset-0
              bg-gradient-to-t
              from-slate-900/10
              via-transparent
              to-transparent
              // dark:from-[#06100]/50
              pointer-events-none
            "
          />

          {/* Subtle shine */}
          <div
            className="
              absolute inset-0
              bg-gradient-to-br
              from-white/10
              via-transparent
              to-transparent
              pointer-events-none
            "
          />

        </div>

      </motion.div>

      {/* =========================================================
          JAVASCRIPT
      ========================================================= */}

      <motion.div
        animate={{
          y: [0, -9, 0],
          rotate: [0, 3, 0],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{
          scale: 1.15,
          rotate: 8,
        }}
        className="absolute top-1 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
      >

        <div
          className="
            relative
            w-12 h-12
            rounded-xl
            bg-white/90
            dark:bg-[#0d1916]/90
            backdrop-blur-md
            border
            border-yellow-400/20
            shadow-[0_8px_25px_rgba(0,0,0,0.12)]
            dark:shadow-[0_8px_25px_rgba(0,0,0,0.5)]
            flex items-center justify-center
          "
        >

          <div
            className="
              w-7 h-7
              bg-[#F7DF1E]
              rounded-sm
              flex items-end justify-end
              p-0.5
              shadow-[0_0_12px_rgba(247,223,30,0.2)]
            "
          >
            <span className="text-black font-extrabold text-[11px] leading-none">
              JS
            </span>
          </div>

        </div>

      </motion.div>

      {/* =========================================================
          REACT
      ========================================================= */}

      <motion.div
        animate={{
          x: [0, -8, 0],
          y: [0, 4, 0],
        }}
        transition={{
          duration: 3.8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.4,
        }}
        whileHover={{
          scale: 1.15,
          rotate: -8,
        }}
        className="absolute left-0 top-1/2 -translate-x-3 -translate-y-1/2 sm:-translate-x-5 z-20 cursor-pointer"
      >

        <div
          className="
            w-12 h-12
            rounded-full
            bg-white/90
            dark:bg-[#0b1714]/90
            backdrop-blur-md
            border border-cyan-400/20
            shadow-[0_8px_25px_rgba(0,0,0,0.12)]
            dark:shadow-[0_8px_25px_rgba(0,0,0,0.5)]
            flex items-center justify-center
          "
        >

          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="-11.5 -10.23174 23 20.46348"
          >
            <circle
              cx="0"
              cy="0"
              r="2.05"
              fill="#00D8FE"
            />

            <g
              fill="none"
              stroke="#00D8FE"
              strokeWidth="1"
            >
              <ellipse rx="11" ry="4.2" />
              <ellipse
                rx="11"
                ry="4.2"
                transform="rotate(60)"
              />
              <ellipse
                rx="11"
                ry="4.2"
                transform="rotate(120)"
              />
            </g>
          </svg>

        </div>

      </motion.div>

      {/* =========================================================
          TAILWIND
      ========================================================= */}

      <motion.div
        animate={{
          x: [0, 8, 0],
          y: [0, -6, 0],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.8,
        }}
        whileHover={{
          scale: 1.15,
          rotate: 8,
        }}
        className="absolute right-0 top-[22%] translate-x-3 z-20 cursor-pointer"
      >

        <div
          className="
            w-12 h-12
            rounded-full
            bg-white/90
            dark:bg-[#0b1714]/90
            backdrop-blur-md
            border border-cyan-400/20
            shadow-[0_8px_25px_rgba(0,0,0,0.12)]
            dark:shadow-[0_8px_25px_rgba(0,0,0,0.5)]
            flex items-center justify-center
          "
        >

          <svg
            className="w-6 h-6"
            fill="#38BDF8"
            viewBox="0 0 24 24"
          >
            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2-1.6-2.6-2.2-4.2-1.8-.913.228-1.565.89-2.288 1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
          </svg>

        </div>

      </motion.div>

      {/* =========================================================
          FASTAPI
      ========================================================= */}

      <motion.div
        animate={{
          y: [0, 8, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        whileHover={{
          scale: 1.15,
          rotate: -8,
        }}
        className="absolute left-5 bottom-12 sm:left-7 sm:bottom-16 z-20 cursor-pointer"
      >

        <div
          className="
            w-12 h-12
            rounded-full
            bg-white/90
            dark:bg-[#0b1714]/90
            backdrop-blur-md
            border border-emerald-400/20
            shadow-[0_8px_25px_rgba(0,0,0,0.12)]
            dark:shadow-[0_8px_25px_rgba(0,0,0,0.5)]
            flex items-center justify-center
          "
        >

          <div className="w-7 h-7 rounded-full bg-[#009688] flex items-center justify-center shadow-[0_0_12px_rgba(0,150,136,0.3)]">

            <svg
              className="w-4 h-4 fill-current text-white"
              viewBox="0 0 24 24"
            >
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>

          </div>

        </div>

      </motion.div>

      {/* =========================================================
          DOCKER
      ========================================================= */}

      <motion.div
        animate={{
          x: [0, 7, 0],
          y: [0, 7, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 3.7,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.3,
        }}
        whileHover={{
          scale: 1.15,
          rotate: 8,
        }}
        className="absolute right-4 bottom-10 sm:right-6 sm:bottom-14 z-20 cursor-pointer"
      >

        <div
          className="
            w-12 h-12
            rounded-full
            bg-white/90
            dark:bg-[#0b1714]/90
            backdrop-blur-md
            border border-sky-400/20
            shadow-[0_8px_25px_rgba(0,0,0,0.12)]
            dark:shadow-[0_8px_25px_rgba(0,0,0,0.5)]
            flex items-center justify-center
          "
        >

          <svg
            className="w-6 h-6"
            fill="#2496ED"
            viewBox="0 0 24 24"
          >
            <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.186.186 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.714h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186H8.1a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.186.186 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.186.186 0 00-.185-.186H2.208a.186.186 0 00-.186.185v1.888c0 .102.083.185.186.185m21.758 1.487c-.31-.205-1.028-.316-2.072-.116-.36.07-.723.18-1.077.332-.23-.628-.62-1.03-1.074-1.282l-.428-.24-.265.412c-.443.688-.707 1.637-.707 2.68 0 .438.048.868.14 1.283a5.578 5.578 0 01-1.636-.264c-.382-.128-.888-.344-1.393-.344H.579c-.198 0-.376.1-.476.264a.557.557 0 00-.035.539C1.173 17.653 4.8 20.672 9.773 20.672c7.662 0 12.87-4.49 13.987-11.455.056-.353-.186-.688-.537-.899" />
          </svg>

        </div>

      </motion.div>

    </div>
  );
}