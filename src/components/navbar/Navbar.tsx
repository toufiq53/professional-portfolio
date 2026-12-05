
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';

const navItems = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#toolkit' },
  { label: 'Projects', href: '#portfolio' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['toolkit', 'about', 'portfolio', 'contact'];
      let current = 'Home';

      for (const section of sections) {
        const el = document.getElementById(section);

        if (el) {
          const rect = el.getBoundingClientRect();

          if (rect.top <= 200 && rect.bottom >= 200) {
            if (section === 'about') current = 'About';
            else if (section === 'toolkit') current = 'Skills';
            else if (section === 'portfolio') current = 'Projects';
          }
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  // Mobile navigation
  const handleMobileNavClick = (href: string) => {
    // Close mobile menu first
    setIsOpen(false);

    // Wait for menu closing
    setTimeout(() => {
      // Home
      if (href === '#') {
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        });

        return;
      }

      // Find section
      const section = document.querySelector(href) as HTMLElement | null;

      if (section) {
        const navbarHeight = 80;

        const sectionPosition =
          section.getBoundingClientRect().top +
          window.scrollY -
          navbarHeight;

        window.scrollTo({
          top: sectionPosition,
          behavior: 'smooth',
        });
      }
    }, 300);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
          ? 'bg-white/85 dark:bg-[#05070d]/85 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-lg shadow-black/10 dark:shadow-black/20'
          : 'bg-white/40 dark:bg-[#05070d]/40 backdrop-blur-md border-b border-slate-200/50 dark:border-white/5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">

        {/* Brand Logo */}
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();

            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            });
          }}
           className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2 group"
         >
          {/* <span className="relative flex h-2.5 w-2.5"> */}
            {/* <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span> */}

            {/* <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-tr from-[#00f5ff] to-[#8b5cf6]"> */}

            {/* </span> */}

          {/* </span> */}
 <span
  className="
    relative
    inline-flex
    items-center
    px-4 py-2
    text-lg sm:text-xl
    font-black
    tracking-[0.16em]
    text-slate-900
    dark:text-white
    transition-all
    duration-500
    group-hover:text-cyan-500
    dark:group-hover:text-cyan-300

    before:absolute
    before:inset-0
    before:-skew-x-12
    before:rounded-md
    before:border
    before:border-slate-300
    dark:before:border-white/15
    before:bg-slate-100/60
    dark:before:bg-white/[0.03]
    before:-z-10

  "
>
  TFIQ
</span>



        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full bg-slate-100/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-inner">
          {navItems.map((item) => {
            const isActive = activeSection === item.label;

            return (
              <a
                key={item.label}
                href={item.href}
                className={`relative px-4 py-1.5 text-xs lg:text-sm font-medium transition-colors duration-200 rounded-full ${isActive
                    ? 'text-slate-900 dark:text-red-500'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 rounded-full bg-cyan-100 dark:bg-gradient-to-r dark:from-[#00f5ff]/20 dark:to-[#8b5cf6]/20 border border-cyan-300 dark:border-[#00f5ff]/30 -z-10"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">

          {/* Theme Toggle */}
          {mounted && (
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-300 hover:border-cyan-300 dark:hover:border-cyan-400/40 transition-all duration-300"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          )}

          {/* Contact Button */}
          <a
            href="#contact"
            className="group px-3.5 py-1.5 sm:px-5 sm:py-2.5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#00f5ff]/20 via-[#8b5cf6]/30 to-[#ec4899]/20 hover:from-[#00f5ff]/35 hover:to-[#ec4899]/35 text-slate-900 dark:text-white border border-[#00f5ff]/40 shadow-[0_0_25px_-4px_rgba(0,245,255,0.35)] transition-all duration-300 transform active:scale-95 flex items-center gap-1.5"
          >
            <span>Contact Me</span>

            <ArrowUpRight className="w-3.5 h-3.5 text-[#00f5ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-[#00f5ff] hover:border-[#00f5ff]/40 transition"
          >
            {isOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-slate-200 dark:border-white/5 bg-white/95 dark:bg-[#05070d]/95 backdrop-blur-2xl px-4 pb-4 pt-2 shadow-2xl"
          >
            <div className="flex flex-col gap-1 text-sm font-medium text-slate-600 dark:text-slate-300">

              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => handleMobileNavClick(item.href)}
                  className={`py-2 px-3 rounded-lg border-b border-slate-200 dark:border-white/5 transition flex items-center justify-between ${activeSection === item.label
                      ? 'text-[#00a8b5] dark:text-[#00f5ff] font-semibold bg-cyan-50 dark:bg-[#00f5ff]/10'
                      : 'hover:text-[#00a8b5] dark:hover:text-[#00f5ff] hover:bg-slate-100 dark:hover:bg-white/5'
                    }`}
                >
                  <span>{item.label}</span>

                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    →
                  </span>
                </a>
              ))}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}


