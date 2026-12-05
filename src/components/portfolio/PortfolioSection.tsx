'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioProjects } from '@/data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { Project } from '@/types';

export function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const projectsPerPage = 6;

  const categories = [
    'All',
    'Full Stack',
    'Backend',
  ];

  const filteredProjects =
    filter === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === filter);

  // Pagination
  const totalPages = Math.ceil(
    filteredProjects.length / projectsPerPage
  );

  const startIndex = (currentPage - 1) * projectsPerPage;

  const currentProjects = filteredProjects.slice(
    startIndex,
    startIndex + projectsPerPage
  );

  const handleFilterChange = (cat: string) => {
    setFilter(cat);
    setCurrentPage(1);
  };
  const handlePageChange = (page: number) => {
  setCurrentPage(page);

  const portfolioSection = document.getElementById('portfolio');

  if (portfolioSection) {
    portfolioSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
};

  return (
    <section
      className="
        py-12 md:py-20
        border-b border-slate-200 dark:border-white/5
        relative
        transition-colors duration-300
      "
      id="portfolio"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-mono tracking-widest text-cyan-600 dark:text-[#00f5ff] font-medium uppercase">
            PORTFOLIO
          </span>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
            Featured Projects
          </h2>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl glass-card self-start sm:self-auto overflow-x-auto max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleFilterChange(cat)}
              className={`
                px-3 py-1.5
                rounded-lg
                text-xs
                font-medium
                transition-all
                cursor-pointer
                whitespace-nowrap

                ${
                  filter === cat
                    ? 'bg-gradient-to-r from-cyan-500/15 to-violet-500/15 text-cyan-600 dark:text-[#00f5ff] border border-cyan-500/30 dark:border-[#00f5ff]/40 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {currentProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            onSelect={(proj) => setSelectedProject(proj)}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-end items-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1;

            return (
              <button
                key={pageNumber}
                type="button"
                onClick={() => handlePageChange(pageNumber)}
                className={`
                  w-9 h-9
                  rounded-lg
                  text-sm
                  font-medium
                  border
                  transition-all
                  cursor-pointer
                  ${
                    currentPage === pageNumber
                      ? 'bg-cyan-500 text-black border-cyan-400'
                      : 'text-slate-600 dark:text-slate-300 border-slate-300 dark:border-white/10 hover:text-slate-900 dark:hover:text-white hover:border-cyan-400/50'
                  }
                `}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>
      )}

      {/* Case Study Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}