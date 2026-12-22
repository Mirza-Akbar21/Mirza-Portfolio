import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  Briefcase, GraduationCap, Wrench, Globe2,
  ChevronDown, Download, Sparkles,
  ExternalLink, Calendar, Building, Award, Languages
} from 'lucide-react';
import { personalData } from '../data/personal';
import MotionGraphics from '../components/MotionGraphics';
import { experienceData } from '../data/experience';
import { educationData, certificationsData, languagesData } from '../data/education';
import { skillsData } from '../data/skills';
import { industriesData } from '../data/industries';

function ExperienceTimeline() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <div ref={timelineRef} className="relative pl-8 space-y-8">
      {/* Static Background Track */}
      <div className="absolute left-[6px] top-2.5 bottom-2.5 w-[2px] bg-accent-primary/15 rounded-full" />

      {/* Animated Scroll-Driven Progress Line */}
      <motion.div
        style={{ scaleY, originY: 0 }}
        className="absolute left-[6px] top-2.5 bottom-2.5 w-[2px] bg-gradient-to-b from-accent-violet via-accent-primary to-accent-cyan rounded-full shadow-[0_0_12px_rgba(34,211,238,0.5)]"
      />

      {experienceData.map((exp, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.45, delay: index * 0.08 }}
          className="relative group"
        >
          {/* Timeline Dot Perfectly Aligned on the Line */}
          <div className="absolute -left-8 top-1.5 w-3.5 h-3.5 rounded-full bg-dark-950 border-2 border-accent-cyan shadow-[0_0_12px_rgba(34,211,238,0.75)] z-10 group-hover:scale-125 transition-transform" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
            <h4 className="font-heading font-bold text-base text-text-heading group-hover:text-accent-light transition-colors">
              {exp.role}
            </h4>
            <div className="flex items-center gap-1.5 font-mono text-xs text-accent-cyan">
              <Calendar className="w-3.5 h-3.5" />
              <span>{exp.period}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-accent-light/80 mb-2">
            <Building className="w-3.5 h-3.5 text-accent-primary" />
            <span className="text-zinc-200">{exp.company}</span>
            <span>•</span>
            <span className="text-zinc-300">{exp.location}</span>
          </div>

          <p className="text-sm sm:text-[15px] text-zinc-200 mb-3 leading-relaxed">
            {exp.description}
          </p>

          {exp.highlights && (
            <ul className="space-y-2">
              {exp.highlights.map((item, hIdx) => (
                <li key={hIdx} className="text-xs sm:text-sm text-zinc-100 flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent-primary to-accent-cyan mt-1.5 flex-shrink-0 shadow-[0_0_6px_#a78bfa]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export default function AboutSection() {
  const [openAccordion, setOpenAccordion] = useState(0); // Default first item open

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? -1 : index);
  };

  const accordionItems = [
    {
      id: "experience",
      title: "Work Experience",
      icon: Briefcase,
      content: <ExperienceTimeline />
    },
    {
      id: "education",
      title: "Education, Certifications & Languages",
      icon: GraduationCap,
      content: (
        <div className="space-y-6">
          {/* Degree */}
          <div>
            <h5 className="font-heading text-xs font-semibold uppercase tracking-wider text-accent-light mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-accent-primary" />
              <span>Degree Education</span>
            </h5>
            {educationData.map((edu, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-dark-900/60 border border-accent-primary/15 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                  <h4 className="font-heading font-semibold text-text-heading text-sm sm:text-base">
                    {edu.degree}
                  </h4>
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-accent-violet/20 text-accent-light border border-accent-primary/20 w-fit">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-accent-primary font-medium mb-1.5">
                  {edu.institution}
                </p>
                <p className="text-sm text-zinc-200 leading-relaxed">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <h5 className="font-heading text-xs font-semibold uppercase tracking-wider text-accent-light mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-accent-primary" />
              <span>Professional Certifications</span>
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {certificationsData.map((cert, cIdx) => (
                <div key={cIdx} className="p-4 rounded-xl bg-dark-900/80 border border-accent-primary/15 hover:border-accent-primary/40 transition-colors flex flex-col justify-between">
                  <div>
                    <h6 className="font-heading font-semibold text-sm text-text-heading mb-1.5 text-accent-light">
                      {cert.title}
                    </h6>
                    <p className="text-xs text-zinc-200 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-accent-primary mt-3 block font-medium">
                    Verified Credential
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h5 className="font-heading text-xs font-semibold uppercase tracking-wider text-accent-light mb-2 flex items-center gap-2">
              <Languages className="w-4 h-4 text-accent-primary" />
              <span>Languages</span>
            </h5>
            <div className="flex flex-wrap gap-3">
              {languagesData.map((lang, lIdx) => (
                <div key={lIdx} className="px-3.5 py-1.5 rounded-lg bg-dark-900/80 border border-accent-primary/15 flex items-center gap-2">
                  <span className="text-xs font-heading font-semibold text-text-heading">{lang.language}</span>
                  <span className="text-[11px] font-mono text-accent-primary">({lang.proficiency})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      id: "skills-expertise",
      title: "Skills & Core Expertise",
      icon: Wrench,
      content: (
        <div className="space-y-6">
          {skillsData.map((category, catIdx) => (
            <div key={catIdx} className="space-y-2.5">
              <h5 className="font-heading text-xs font-semibold uppercase tracking-wider text-accent-light">
                {category.category}
              </h5>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-dark-900/90 border border-accent-primary/20 text-xs font-mono text-text-heading hover:border-accent-cyan/60 hover:text-white hover:-translate-y-0.5 hover:bg-dark-800 hover:shadow-[0_4px_15px_rgba(34,211,238,0.18)] transition-all duration-200 shadow-sm select-none cursor-default"
                  >
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )
    },
    {
      id: "industries",
      title: "Industries I Work With",
      icon: Globe2,
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {industriesData.map((ind, iIdx) => (
            <div
              key={iIdx}
              className="p-4 rounded-xl bg-dark-900/80 border border-accent-primary/15 hover:border-accent-primary/40 transition-colors"
            >
              <h5 className="font-heading font-semibold text-base text-text-heading mb-1.5 text-accent-light">
                {ind.name}
              </h5>
              <p className="text-sm text-zinc-200 leading-relaxed">
                {ind.description}
              </p>
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <section id="about" className="relative py-14 sm:py-20 bg-dark-950 bg-mesh-obsidian overflow-hidden">
      {/* Motion Graphics Backdrop */}
      <MotionGraphics variant="default" />
      {/* Background Orbs */}
      <div className="glow-orb w-[500px] h-[500px] top-1/3 -left-48 bg-accent-violet/15" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', damping: 24, stiffness: 150 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-card gradient-border text-xs font-mono text-accent-light mb-3">
            <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
            <span>BACKGROUND & IDENTITY</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-heading mb-4">
            About <span className="text-gradient-purple">Mirza Akbar Ali Baig</span>
          </h2>
          <p className="text-text-body text-sm sm:text-base leading-relaxed">
            A comprehensive overview of my professional trajectory, technical web skills, education, and the diverse industries I empower.
          </p>
        </motion.div>

        {/* Top Profile Card + Short Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          
          {/* Left: Glowing Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', damping: 24, stiffness: 140 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group">
              {/* Outer Pulsing Glow */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-accent-violet via-accent-primary to-accent-light opacity-30 group-hover:opacity-60 blur-xl transition-all duration-500" />
              
              {/* Floating Decorative Shapes */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-12 h-12 rounded-2xl glass-card border border-accent-primary/40 flex items-center justify-center text-accent-light shadow-glow-sm z-20"
              >
                <Sparkles className="w-6 h-6 text-accent-primary" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 px-3.5 py-2 rounded-xl glass-card border border-accent-primary/40 flex items-center gap-2 shadow-glow-sm z-20"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-mono text-xs font-semibold text-text-heading">4+ Yrs Exp</span>
              </motion.div>

              {/* Portrait Image Container */}
              <div className="relative w-64 h-80 sm:w-72 sm:h-96 rounded-2xl overflow-hidden glass-card border-2 border-accent-primary/30 p-2 shadow-2xl">
                <img
                  src="/avatar.webp"
                  alt="Mirza Akbar Ali Baig portrait"
                  className="w-full h-full object-cover rounded-xl filter contrast-105 group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent pointer-events-none rounded-xl" />
              </div>
            </div>
          </motion.div>

          {/* Right: Short Bio Paragraph & Download CV */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', damping: 24, stiffness: 140, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-accent-primary mb-2">
              Full Stack Web Developer
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-text-heading mb-4">
              Building impactful digital solutions with precision and modern elegance.
            </h3>
            <p className="text-text-body text-sm sm:text-base leading-relaxed mb-6">
              {personalData.bio}
            </p>
            <p className="text-text-body text-sm sm:text-base leading-relaxed mb-8">
              My philosophy centers around clean code standards, performance optimization, and intuitive user experiences. From conceptual design to production deployment, I deliver scalable web solutions that leave lasting impressions.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={personalData.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-violet via-accent-indigo to-accent-cyan text-white font-heading font-semibold text-sm shadow-glow-sm hover:shadow-glow-cyan hover:-translate-y-0.5 transition-all cursor-pointer group"
              >
                <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                <span>Download CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card gradient-border text-text-heading font-heading font-medium text-sm hover:bg-accent-violet/15 transition-all cursor-pointer"
              >
                <span>Discuss a Project</span>
                <ExternalLink className="w-4 h-4 text-accent-cyan" />
              </a>
            </div>
          </motion.div>

        </div>

        {/* Animated Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ type: 'spring', damping: 24, stiffness: 140 }}
          className="max-w-4xl mx-auto space-y-4"
        >
          {accordionItems.map((item, index) => {
            const isOpen = openAccordion === index;
            const IconComp = item.icon;

            return (
              <div
                key={item.id}
                className={`rounded-2xl transition-all duration-300 border ${
                  isOpen
                    ? 'glass-card border-accent-primary/50 shadow-glow-sm'
                    : 'bg-dark-900/40 border-accent-primary/10 hover:border-accent-primary/25'
                } overflow-hidden`}
              >
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-accent-primary text-dark-950'
                          : 'glass-card text-accent-primary border border-accent-primary/20'
                      }`}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span
                      className={`font-heading font-semibold text-base sm:text-lg transition-colors ${
                        isOpen ? 'text-accent-light' : 'text-text-heading'
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  {/* Rotating Chevron Icon */}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isOpen ? 'text-accent-primary bg-accent-violet/20' : 'text-text-muted'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                {/* Animated Height Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-1 border-t border-accent-primary/10">
                        {item.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
