import React from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import Marquee from '../components/Marquee';
import { techStackData } from '../data/techStack';

export default function TechStackSection() {
  return (
    <section id="skills" className="relative py-14 sm:py-16 bg-dark-900/60 border-y border-accent-primary/10 overflow-hidden">
      {/* Background Subtle Noise Texture */}
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />

      {/* Atmospheric Glow */}
      <div className="glow-orb w-[600px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent-violet/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ type: 'spring', damping: 24, stiffness: 150 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-card gradient-border text-xs font-mono text-accent-light mb-3">
            <Cpu className="w-3.5 h-3.5 text-accent-cyan" />
            <span>TECHNOLOGY ARSENAL</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-text-heading mb-3">
            Tools & Frameworks I <span className="text-gradient-purple">Excel At</span>
          </h2>
          <p className="text-text-muted text-xs sm:text-sm">
            Battle-tested technologies powering high-performance, resilient web solutions.
          </p>
        </motion.div>
      </div>

      {/* Infinite Auto-Scrolling Marquee with Edge Fade Masks */}
      <div className="relative z-10">
        <Marquee items={techStackData} />
      </div>
    </section>
  );
}
