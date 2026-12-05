'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  FacebookIcon,
  TwitterIcon,
  InstagramIcon,
  GitHubIcon,
} from '../ui/BrandIcons';

export function Footer() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (documentHeight <= 0) {
        setScrollProgress(0);
        return;
      }

      const progress = (scrollTop / documentHeight) * 100;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Footer */}
      <footer
        className="
          border-t border-slate-200 dark:border-white/5
          bg-slate-50 dark:bg-[#030509]
          py-8 sm:py-12
          px-4 sm:px-6 md:px-8
          mt-8 sm:mt-12
          transition-colors duration-300
        "
      >
        <div
          className="
            max-w-7xl mx-auto
            flex flex-col sm:flex-row
            items-center
            justify-between
            gap-4 sm:gap-6
            text-center sm:text-left
          "
        >
          {/* Footer Brand */}
          <div className="flex items-center gap-3">
            <span
              className="
                w-8 h-8
                rounded-lg
                bg-gradient-to-tr
                from-[#00f5ff]
                to-[#8b5cf6]
                text-slate-950
                flex items-center justify-center
                text-xs
                font-black
                shadow-[0_0_20px_-3px_rgba(0,245,255,0.4)]
              "
            >
              T
            </span>

            <span
              className="
                text-base
                font-bold
                text-slate-900
                dark:text-white
                tracking-wide
              "
            >
              Toufiq <span className="text-[#00f5ff]">.</span>
            </span>
          </div>

          {/* Copyright */}
          <p
            className="
              text-xs
              font-mono
              text-slate-500
            "
          >
            Copyright © {new Date().getFullYear()} Toufiq. All Rights Reserved
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-5 sm:gap-6">
            <div
              className="
                flex items-center
                gap-3.5 sm:gap-4
                text-slate-500
                dark:text-slate-400
                text-sm
              "
            >
              {/* Facebook */}
              <a
                href="https://facebook.com/ishraq313"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Link"
                className="
                  hover:text-[#00f5ff]
                  transition
                "
              >
                <FacebookIcon className="w-4 h-4" />
              </a>

              {/* Twitter */}
              <a
                href="https://twitter.com/toufiqtalukder"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter Link"
                className="
                  hover:text-[#00f5ff]
                  transition
                "
              >
                <TwitterIcon className="w-4 h-4" />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/mhmad_toufiq"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Link"
                className="
                  hover:text-pink-500
                  dark:hover:text-pink-400
                  transition
                "
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/toufiq53"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Link"
                className="
                  hover:text-purple-500
                  dark:hover:text-purple-400
                  transition
                "
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Water Scroll Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className="
          fixed
          bottom-5 right-5
          sm:bottom-6 sm:right-6
          w-11 h-11
          sm:w-12 sm:h-12
          rounded-full
          overflow-hidden
          glass-card
          border border-slate-200
          dark:border-white/10
          flex items-center justify-center
          text-slate-700
          dark:text-white
          hover:border-cyan-400/60
          active:scale-95
          transition-all duration-300
          cursor-pointer
          z-50
        "
      >
        {/* Water Level */}
        <div
          className="
            absolute
            left-0
            right-0
            bottom-0
            transition-[height]
            duration-500
            ease-out
            bg-gradient-to-t
            from-cyan-600
            via-cyan-400
            to-cyan-300
          "
          style={{
            height: `${scrollProgress}%`,
          }}
        >
          {/* SVG Wave */}
{/* SVG Wave */}
<svg
  className="
    absolute
    left-0
    bottom-full
    w-[400%]
    h-3
  "
  viewBox="0 0 400 20"
  preserveAspectRatio="none"
>
  {/* Main Wave */}
  <g>
    <path
      d="
        M0 10
        C25 2 50 2 75 10
        S125 18 150 10
        S175 2 200 10
        S225 18 250 10
        S275 2 300 10
        S325 18 350 10
        S375 2 400 10
        V20
        H0
        Z
      "
      fill="#22d3ee"
    />

    <animateTransform
      attributeName="transform"
      type="translate"
      from="0 0"
      to="-200 0"
      dur="3s"
      repeatCount="indefinite"
    />
  </g>

  {/* Second Soft Wave */}
  <g opacity="0.35">
    <path
      d="
        M0 10
        C25 18 50 18 75 10
        S125 2 150 10
        S175 18 200 10
        S225 2 250 10
        S275 18 300 10
        S325 2 350 10
        S375 18 400 10
        V20
        H0
        Z
      "
      fill="#a5f3fc"
    />

    <animateTransform
      attributeName="transform"
      type="translate"
      from="0 0"
      to="-200 0"
      dur="4s"
      repeatCount="indefinite"
    />
  </g>
</svg>
        </div>

        {/* Arrow */}
        <ArrowUp
          className="
            w-4 h-4
            sm:w-5 sm:h-5
            relative
            z-20
            drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]
          "
        />
      </button>
    </>
  );
}