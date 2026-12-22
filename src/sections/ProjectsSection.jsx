import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, FolderGit2, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import MotionGraphics from '../components/MotionGraphics';
import { projectsData, projectCategories } from '../data/projects';

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [loadedImages, setLoadedImages] = useState({});

  const filteredProjects = activeTab === 'all'
    ? projectsData
    : projectsData.filter((p) => p.categories.includes(activeTab));

  const visibleProjects =
    activeTab === 'all' && !showAll ? filteredProjects.slice(0, 6) : filteredProjects;

  const hasMore = activeTab === 'all' && filteredProjects.length > 6;

  const handleImageLoad = (id) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setShowAll(false);
  };

  return (
    <section id="projects" className="relative py-14 sm:py-20 bg-dark-900/40 border-t border-accent-primary/10 overflow-hidden">
      {/* Motion Graphics Backdrop */}
      <MotionGraphics variant="projects" />

      {/* Ambient background glow */}
      <div className="glow-orb w-[500px] h-[500px] top-1/3 -left-48 bg-accent-violet/12" />
      <div className="glow-orb w-[450px] h-[450px] bottom-10 -right-36 bg-accent-cyan/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ type: 'spring', damping: 24, stiffness: 150 }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-card gradient-border text-xs font-mono text-accent-light mb-3">
            <FolderGit2 className="w-3.5 h-3.5 text-accent-cyan" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-heading mb-3">
            Featured <span className="text-gradient-purple">Client Works</span> & Projects
          </h2>
          {/* Animated gradient accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-24 h-1 mx-auto mb-4 rounded-full bg-gradient-to-r from-accent-violet via-accent-indigo to-accent-cyan origin-center"
          />
          <p className="text-text-body text-sm sm:text-base leading-relaxed">
            A curated selection of live client websites, e-commerce stores, and custom web applications delivered across diverse industries.
          </p>
        </motion.div>

        {/* Responsive Filter Tabs Bar */}
        <div className="flex justify-center mb-8 sm:mb-10">
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-1 p-2 sm:p-1.5 rounded-2xl sm:rounded-full glass-card gradient-border max-w-full">
            {projectCategories.map((category) => {
              const isActive = activeTab === category.id;
              const count =
                category.id === 'all'
                  ? projectsData.length
                  : projectsData.filter((p) => p.categories.includes(category.id)).length;

              return (
                <button
                  key={category.id}
                  onClick={() => handleTabChange(category.id)}
                  className={`relative px-3.5 sm:px-5 py-2 rounded-xl sm:rounded-full text-xs sm:text-sm whitespace-nowrap transition-colors cursor-pointer focus:outline-none ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-text-muted hover:text-text-heading font-medium'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{category.label}</span>
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                        isActive ? 'bg-white/20 text-white' : 'bg-dark-950/60 text-text-muted'
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="activeProjectTab"
                      className="absolute inset-0 bg-gradient-to-r from-accent-violet via-accent-indigo to-accent-cyan rounded-xl sm:rounded-full shadow-[0_0_20px_rgba(34,211,238,0.35)] z-0"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const isLoaded = loadedImages[project.id];

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.97, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, delay: (index % 3) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative rounded-2xl glass-card gradient-border glass-card-hover overflow-hidden flex flex-col h-full"
                >
                  {/* Top Image Container with motion sheen & compact hover overlay */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-dark-900 flex-shrink-0">
                    {/* Skeleton Shimmer */}
                    {!isLoaded && (
                      <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-800 to-dark-900 animate-pulse flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-accent-primary/30 animate-spin-slow" />
                      </div>
                    )}

                    {/* Screenshot image */}
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      onLoad={() => handleImageLoad(project.id)}
                      className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                        isLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Subtle Motion Sheen Sweep on Hover */}
                    <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent z-10" />

                    {/* Category Pill on top-left of image */}
                    <div className="absolute top-3 left-3 z-10 group-hover:opacity-0 transition-opacity duration-200">
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-dark-950/92 md:backdrop-blur-md text-accent-light border border-accent-primary/30 shadow-sm">
                        {project.categoryLabel}
                      </span>
                    </div>

                    {/* Desktop Hover Overlay */}
                    <div className="hidden lg:flex absolute inset-0 bg-dark-950/92 backdrop-blur-sm p-4 flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan block mb-1">
                          {project.categoryLabel}
                        </span>
                        <h4 className="font-heading font-bold text-base text-text-heading line-clamp-1 mb-1.5">
                          {project.title}
                        </h4>
                        <div className="p-2 rounded-lg bg-dark-900/90 border border-accent-primary/20 text-[11px] text-zinc-200 font-mono">
                          <span className="text-accent-primary font-semibold block mb-0.5">Stack & Build:</span>
                          <span className="line-clamp-2 leading-snug">{project.buildNotes}</span>
                        </div>
                      </div>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-gradient-to-r from-accent-violet via-accent-indigo to-accent-cyan text-white font-heading font-bold text-xs shadow-glow-sm hover:shadow-glow-cyan transition-all cursor-pointer"
                      >
                        <span>Visit Site / View Project</span>
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                      </a>
                    </div>
                  </div>

                  {/* Compact Card Body */}
                  <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                    <div>
                      {/* Title & External Link Header */}
                      <div className="flex items-start justify-between gap-2 mb-1.5 min-h-[2.5rem]">
                        <h4 className="font-heading font-bold text-base sm:text-[17px] text-text-heading group-hover:text-accent-light transition-colors line-clamp-2 leading-snug">
                          {project.title}
                        </h4>
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-accent-violet/20 text-accent-light border border-accent-primary/30 hover:bg-accent-primary hover:text-dark-950 transition-colors flex-shrink-0"
                          aria-label={`Visit ${project.title}`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-[13px] text-text-body line-clamp-2 mb-3 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Build notes visible on mobile/tablet */}
                      <div className="lg:hidden p-2 rounded-lg bg-dark-900/80 border border-accent-primary/10 text-xs text-zinc-300 mb-3 font-mono">
                        <span className="text-accent-primary text-[10px] block font-medium">Stack & Build:</span>
                        <span className="text-[11px] line-clamp-2">{project.buildNotes}</span>
                      </div>
                    </div>

                    {/* Bottom Tech Tags & Action Row */}
                    <div className="pt-2.5 border-t border-accent-primary/10 mt-auto flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 3).map((t, idx) => (
                          <span
                            key={idx}
                            className="font-mono text-[10px] px-2 py-0.5 rounded bg-dark-900 border border-accent-primary/15 text-zinc-300"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-dark-900 text-accent-cyan">
                            +{project.tech.length - 3}
                          </span>
                        )}
                      </div>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent-cyan hover:text-accent-light transition-colors flex-shrink-0"
                      >
                        <span>Visit</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Expand / Collapse All Projects Button */}
        {hasMore && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-accent-violet/25 via-accent-indigo/25 to-accent-cyan/20 hover:from-accent-violet/40 hover:to-accent-cyan/35 text-text-heading gradient-border text-xs sm:text-sm font-heading font-semibold transition-all shadow-glow-sm hover:shadow-glow-cyan cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>Show Less Projects</span>
                  <ChevronUp className="w-4 h-4 text-accent-cyan" />
                </>
              ) : (
                <>
                  <span>Explore All {filteredProjects.length} Projects (+{filteredProjects.length - 6} More)</span>
                  <ChevronDown className="w-4 h-4 text-accent-cyan" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Bottom Callout */}
        <div className="mt-8 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card gradient-border text-accent-light text-xs font-mono font-semibold transition-all hover:scale-105 cursor-pointer"
          >
            <span>Request a Custom Quote or Project Review</span>
            <ArrowUpRight className="w-4 h-4 text-accent-cyan" />
          </a>
        </div>

      </div>
    </section>
  );
}
