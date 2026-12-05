'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TechItem } from '@/types';

import {
  Code2,
  Palette,
  FileCode2,
  Atom,
  Wind,
  Zap,
  Database,
  Container,
  Network,
} from 'lucide-react';

interface TechCardProps {
  item: TechItem;
  index: number;
}

export function TechCard({ item, index }: TechCardProps) {
  const renderIcon = () => {
    switch (item.iconName) {
      case 'html5':
        return <Code2 className="w-5 h-5 text-orange-500" />;

      case 'css3':
        return <Palette className="w-5 h-5 text-cyan-500" />;

      case 'javascript':
        return <FileCode2 className="w-5 h-5 text-yellow-500" />;

      case 'react':
        return <Atom className="w-5 h-5 text-cyan-500" />;

      case 'tailwind':
        return <Wind className="w-5 h-5 text-teal-500" />;

      case 'fastapi':
        return <Zap className="w-5 h-5 text-emerald-500" />;

      case 'sql':
        return <Database className="w-5 h-5 text-blue-500" />;

      case 'docker':
        return <Container className="w-5 h-5 text-sky-500" />;

      case 'api':
      default:
        return <Network className="w-5 h-5 text-purple-500" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
      }}
      whileHover={{ y: -5 }}
      className="
        group relative
        flex items-center gap-3
        rounded-xl

        border border-slate-200
        dark:border-white/[0.07]

        bg-white
        dark:bg-white/[0.02]

        px-3 py-3

        transition-all duration-300

        hover:bg-slate-50
        dark:hover:bg-white/[0.045]

        hover:border-slate-300
        dark:hover:border-white/[0.14]

        hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]
        dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.3)]
      "
    >

      {/* Icon */}
      <div
        className="
          shrink-0
          w-10 h-10
          rounded-lg

          bg-slate-100
          dark:bg-[#11151c]

          border border-slate-200
          dark:border-white/[0.07]

          flex items-center justify-center

          transition-all duration-300

          group-hover:scale-105

          group-hover:border-slate-300
          dark:group-hover:border-white/[0.15]
        "
      >
        {renderIcon()}
      </div>

      {/* Text */}
      <div className="min-w-0">
        <p
          className="
            text-xs sm:text-sm
            font-semibold
            text-slate-800
            dark:text-slate-200

            truncate

            group-hover:text-slate-950
            dark:group-hover:text-white

            transition-colors
          "
        >
          {item.name}
        </p>

        <p
          className="
            mt-1
            text-[9px]
            font-mono
            uppercase
            tracking-wide
            text-slate-400
            dark:text-slate-500
          "
        >
          {item.level}
        </p>
      </div>

      {/* Hover Dot */}
      <div
        className="
          absolute
          right-3
          top-1/2
          -translate-y-1/2

          w-1 h-1
          rounded-full

          bg-transparent

          transition-all duration-300

          group-hover:bg-cyan-500
          group-hover:shadow-[0_0_8px_rgba(34,211,238,0.7)]
        "
      />
    </motion.div>
  );
}