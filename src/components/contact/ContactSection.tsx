'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  GitHubIcon,
  WhatsappIcon,
} from '../ui/BrandIcons';
import { ContactForm } from './ContactForm';

export function ContactSection() {
  return (
    <section
      className="py-12 md:py-20 relative overflow-hidden"
      id="contact"
    >
      <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 md:gap-12 items-start">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full lg:col-span-5 flex flex-col gap-5 sm:gap-6"
        >
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-cyan-600 dark:text-[#00f5ff] uppercase">
              CONTACT ME
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mt-1 sm:mt-2">
              Let's Discuss Your
              <br />

              <span className="bg-gradient-to-r from-cyan-500 dark:from-[#00f5ff] via-indigo-500 dark:via-indigo-300 to-pink-500 dark:to-pink-400 bg-clip-text text-transparent">
                Project
              </span>
            </h2>
          </div>

          {/* Contact Information */}
          <div className="space-y-3 sm:space-y-4">

            {/* Phone */}
            <div className="flex items-center gap-3.5 sm:gap-4 glass-card p-3.5 sm:p-4 rounded-xl border border-slate-200 dark:border-white/10 hover:border-[#00f5ff]/30 transition group">

              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-500 dark:text-emerald-400 flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <WhatsappIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>

              <div>
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold block">
                  Phone/Whatsapp
                </span>

                <a
                  href="https://wa.me/01320798059"
                  target="_blank"
                  className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-[#00f5ff] transition"
                >
                  +8801320798059
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3.5 sm:gap-4 glass-card p-3.5 sm:p-4 rounded-xl border border-slate-200 dark:border-white/10 hover:border-[#00f5ff]/30 transition group">

              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-600 dark:text-[#00f5ff] flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>

              <div className="overflow-hidden">
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold block">
                  Email
                </span>

                <a
                  href="mailto:toufiqtalukder53@gmail.com"
                  className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-[#00f5ff] transition truncate block"
                >
                  toufiqtalukder53@gmail.com
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3.5 sm:gap-4 glass-card p-3.5 sm:p-4 rounded-xl border border-slate-200 dark:border-white/10 hover:border-[#00f5ff]/30 transition group">

              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-500 dark:text-amber-400 flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>

              <div>
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold block">
                  Location
                </span>

                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  Sirajganj, Bangladesh
                </p>
              </div>
            </div>

          </div>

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
              href="https://www.linkedin.com/in/toufiq-talukder/"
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
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="
            w-full lg:col-span-7
            relative
            glass-card
            rounded-2xl md:rounded-3xl
            border border-slate-200 dark:border-white/15
            p-5 sm:p-8 lg:p-10
            shadow-[0_8px_32px_0_rgba(0,0,0,0.08)]
            dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]
            overflow-hidden
          "
        >
          {/* Ambient Glow */}
          <div className="absolute -top-10 -right-10 w-60 h-60 bg-[#00f5ff]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Form Header */}
          <div className="flex items-center justify-between mb-6 sm:mb-8 relative z-10">

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Fill The Form
            </h3>

            <span className="text-[10px] sm:text-xs font-mono text-cyan-600 dark:text-[#00f5ff] flex items-center gap-1.5 px-2.5 py-1 sm:px-3 rounded-full bg-cyan-500/10 border border-cyan-500/20">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00f5ff] animate-ping" />
              QUICK INQUIRY
            </span>

          </div>

          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}