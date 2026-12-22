import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Instagram, Heart } from 'lucide-react';
import { personalData } from '../data/personal';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-accent-primary/10 bg-dark-950 pt-10 pb-20 sm:pb-8 overflow-hidden">
      {/* Glow orb */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-accent-violet/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-9 h-9 rounded-xl bg-dark-900 border border-accent-primary/30 flex items-center justify-center shadow-glow-sm">
                <span className="font-heading font-bold text-base text-gradient-accent">MB</span>
              </div>
              <span className="font-heading font-bold text-xl text-text-heading">
                Mirza Akbar Ali Baig
              </span>
            </div>
            <p className="text-text-muted text-sm max-w-sm">
              Crafting premium, fast and responsive web solutions for forward-thinking brands worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-text-muted">
            <a href="#home" className="hover:text-accent-light transition-colors">Home</a>
            <a href="#about" className="hover:text-accent-light transition-colors">About</a>
            <a href="#skills" className="hover:text-accent-light transition-colors">Skills</a>
            <a href="#services" className="hover:text-accent-light transition-colors">Services</a>
            <a href="#projects" className="hover:text-accent-light transition-colors">Projects</a>
            <a href="#contact" className="hover:text-accent-light transition-colors">Contact</a>
          </div>

          {/* Back to top button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-accent-primary/20 text-xs font-mono text-text-heading hover:text-accent-light hover:border-accent-primary transition-colors cursor-pointer group"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-accent-primary" />
          </motion.button>
        </div>

        {/* Divider */}
        <div className="border-t border-accent-primary/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-text-muted">
          <p className="text-center sm:text-left leading-relaxed">
            © {new Date().getFullYear()} Mirza Akbar Ali Baig. All rights reserved. Built with{' '}
            <Heart className="w-3.5 h-3.5 text-accent-primary fill-accent-primary inline-block align-middle mx-0.5 -mt-0.5" />{' '}
            &amp; React.
          </p>

          {/* Social Icons - High Contrast */}
          <div className="flex items-center gap-4">
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-dark-900 gradient-border text-white hover:text-accent-cyan transition-all shadow-glow-sm hover:scale-110 flex items-center justify-center"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4 stroke-[2.2]" />
            </a>
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-dark-900 gradient-border text-white hover:text-accent-cyan transition-all shadow-glow-sm hover:scale-110 flex items-center justify-center"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4 stroke-[2.2]" />
            </a>
            <a
              href={personalData.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-dark-900 gradient-border text-white hover:text-accent-cyan transition-all shadow-glow-sm hover:scale-110 flex items-center justify-center"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4 stroke-[2.2]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
