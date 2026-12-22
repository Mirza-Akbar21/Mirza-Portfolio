import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { ArrowRight, Mail, Github, Linkedin, Instagram } from 'lucide-react';
import HeroBackground from '../components/HeroBackground';
import Typewriter from '../components/Typewriter';
import MagneticButton from '../components/MagneticButton';
import StatCounter from '../components/StatCounter';
import { personalData } from '../data/personal';

export default function HeroSection() {
  const heroRef = useRef(null);
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 200 });

  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(124, 58, 237, 0.14), rgba(34, 211, 238, 0.06) 45%, transparent 75%)`;

  const handleMouseMove = (e) => {
    if (!heroRef.current || window.innerWidth < 1024) return;
    const rect = heroRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.11,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 24, stiffness: 160 },
    },
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 pb-8 overflow-hidden bg-dark-950 bg-mesh-obsidian"
    >
      {/* 3D Wireframe & Particle Canvas Background */}
      <HeroBackground />

      {/* Cursor-Following Spotlight Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
        style={{ background: spotlight }}
        aria-hidden="true"
      />

      {/* Floating Atmospheric Glow Orbs */}
      <motion.div
        animate={{ y: [0, -25, 0], x: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="glow-orb w-[620px] h-[620px] -top-44 -left-44 bg-accent-violet/20 will-change-transform"
      />
      <motion.div
        animate={{ y: [0, 22, 0], x: [0, -18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="glow-orb w-[520px] h-[520px] top-1/2 -right-44 bg-accent-cyan/10 will-change-transform"
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center flex flex-col items-center"
        >
          
          {/* Small Intro Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card gradient-border mb-6 shadow-glow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span className="font-mono text-xs text-text-heading tracking-wide">
              {personalData.intro} Available for new projects
            </span>
          </motion.div>

          {/* Large Name with Gradient */}
          <motion.h1
            variants={itemVariants}
            className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4 leading-[1.05]"
          >
            <span className="text-gradient-purple drop-shadow-[0_10px_30px_rgba(124,58,237,0.25)]">
              {personalData.name}
            </span>
          </motion.h1>

          {/* Rotating Typewriter Text */}
          <motion.div
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl font-heading font-medium text-text-heading mb-6 h-10 sm:h-12 flex items-center justify-center"
          >
            <Typewriter words={personalData.roles} typingSpeed={60} deletingSpeed={35} delayBetween={2000} />
          </motion.div>

          {/* Short Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-text-body max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
          >
            {personalData.tagline}
          </motion.p>

          {/* CTA Buttons with Magnetic Effect */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto mb-12"
          >
            {/* View Work Button */}
            <MagneticButton
              onClick={scrollToProjects}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-accent-violet via-accent-indigo to-accent-cyan text-white font-heading font-bold text-sm tracking-wide shadow-[0_0_32px_rgba(99,102,241,0.45)] hover:shadow-[0_0_48px_rgba(34,211,238,0.55)] transition-all flex items-center justify-center gap-2 group"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>

            {/* Contact Me Button */}
            <MagneticButton
              onClick={scrollToContact}
              className="w-full sm:w-auto px-8 py-4 rounded-full glass-card gradient-border text-text-heading font-heading font-semibold text-sm tracking-wide hover:bg-accent-violet/15 transition-all flex items-center justify-center gap-2 group shadow-glow-sm hover:shadow-glow-cyan"
            >
              <Mail className="w-4 h-4 text-accent-cyan group-hover:scale-110 transition-transform" />
              <span>Contact Me</span>
            </MagneticButton>
          </motion.div>

          {/* Social Links - High Contrast & Darker Visibility */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 mb-10"
          >
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-12 h-12 rounded-full bg-dark-900/95 gradient-border text-white hover:text-accent-cyan hover:-translate-y-1 transition-all shadow-glow-sm hover:shadow-glow-cyan flex items-center justify-center group"
            >
              <Linkedin className="w-5 h-5 stroke-[2.2] group-hover:scale-110 transition-transform" />
            </a>
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-12 h-12 rounded-full bg-dark-900/95 gradient-border text-white hover:text-accent-cyan hover:-translate-y-1 transition-all shadow-glow-sm hover:shadow-glow-cyan flex items-center justify-center group"
            >
              <Github className="w-5 h-5 stroke-[2.2] group-hover:scale-110 transition-transform" />
            </a>
            <a
              href={personalData.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-12 h-12 rounded-full bg-dark-900/95 gradient-border text-white hover:text-accent-cyan hover:-translate-y-1 transition-all shadow-glow-sm hover:shadow-glow-cyan flex items-center justify-center group"
            >
              <Instagram className="w-5 h-5 stroke-[2.2] group-hover:scale-110 transition-transform" />
            </a>
          </motion.div>

        </motion.div>
      </div>

      {/* Stats Strip */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', damping: 24, stiffness: 140, delay: 0.65 }}
          className="glass-card gradient-border rounded-2xl p-4 sm:p-6 shadow-[0_14px_45px_rgba(0,0,0,0.55)] grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
        >
          {personalData.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center">
              <span className="text-2xl sm:text-3xl md:text-4xl text-gradient-accent tracking-tight font-heading font-bold">
                <StatCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-xs sm:text-sm font-medium text-text-muted mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="relative z-10 flex flex-col items-center justify-center mt-6 text-text-muted"
      >
        <a
          href="#about"
          aria-label="Scroll down"
          className="flex flex-col items-center gap-1 group cursor-pointer hover:text-accent-light transition-colors"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted group-hover:text-accent-cyan transition-colors">
            Scroll
          </span>
          <div className="w-5 h-8 rounded-full border-2 border-accent-primary/40 flex justify-center p-1 group-hover:border-accent-cyan transition-colors">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-gradient-to-b from-accent-primary to-accent-cyan shadow-[0_0_8px_#22d3ee]"
            />
          </div>
        </a>
      </motion.div>
    </section>
  );
}
