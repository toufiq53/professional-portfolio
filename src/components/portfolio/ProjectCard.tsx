'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const getThemeClasses = () => {
    switch (project.tagColor) {
      case 'purple':
        return {
          badgeClass: 'text-purple-300 border-purple-400/30',
          tagClass: 'text-[#a855f7]',
          titleHover: 'group-hover:text-purple-300',
          btnBorder: 'border-purple-400/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500 hover:text-white',
          hoverBorder: 'hover:border-[#a855f7]/50',
          spotlightColor: 'rgba(168, 85, 247, 0.15)',
        };
      case 'pink':
        return {
          badgeClass: 'text-blue-400 border-pink-400/30',
          tagClass: 'text-pink-400',
          titleHover: 'group-hover:text-[#F2765E]',
          btnBorder: 'border-pink-400/30 bg-pink-500/10 text-pink-300 hover:bg-pink-500 hover:text-white',
          hoverBorder: 'hover:border-pink-500/40',
          spotlightColor: 'rgba(236, 72, 153, 0.15)',
        };
      case 'cyan':
      default:
        return {
          badgeClass: 'text-[#00f5ff] border-[#00f5ff]/30',
          tagClass: 'text-[#00f5ff]',
          titleHover: 'group-hover:text-[#00f5ff]',
          btnBorder: 'border-[#00f5ff]/30 bg-[#00f5ff]/10 text-[#00f5ff] hover:bg-[#00f5ff] hover:text-black',
          hoverBorder: 'hover:border-[#00f5ff]/40',
          spotlightColor: 'rgba(0, 245, 255, 0.15)',
        };
    }
  };

  const theme = getThemeClasses();

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] group flex flex-col ${theme.hoverBorder}`}
    >
      {/* Project Thumbnail */}
      <div className="aspect-video w-full bg-slate-950 overflow-hidden relative border-b border-white/10">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070d] via-transparent to-transparent opacity-60" />

        <span
          className={`absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#05070d]/80 border backdrop-blur-md font-semibold ${theme.badgeClass}`}
        >
          {project.badge}
        </span>
      </div>

      {/* Content Container */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className={`text-[11px] font-mono tracking-widest font-semibold uppercase ${theme.tagClass}`}
            >
              {project.categoryTag}
            </span>
          </div>

          <h3
            className={`text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 transition-colors duration-300 ${theme.titleHover}`}
          >
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 md:mb-6">
            {project.description}
          </p>
        </div>

        <div>
          <button
  type="button"
  onClick={() => onSelect(project)}
  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-semibold text-slate-900 dark:text-white transition-all duration-300 active:scale-95 cursor-pointer ${theme.btnBorder}`}
>
  <span>View details</span>
  <ArrowUpRight className="w-3.5 h-3.5" />
</button>
        </div>
      </div>
    </motion.article>
  );
}
