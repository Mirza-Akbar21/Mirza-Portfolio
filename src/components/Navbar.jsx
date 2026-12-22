import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Github, Linkedin, Instagram } from 'lucide-react';
import { personalData } from '../data/personal';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Work', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);

      // Active section detection
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? 'pt-3 px-3 sm:px-6' : 'pt-4 px-4 sm:px-6 lg:px-8'
        }`}
      >
        <div
          className={`mx-auto transition-all duration-500 flex items-center justify-between ${
            isScrolled
              ? 'max-w-6xl glass-nav gradient-border rounded-2xl px-4 sm:px-6 py-2.5'
              : 'max-w-7xl bg-transparent px-2 py-2.5'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 px-1 py-0.5 group cursor-pointer"
          >
            <div className="w-10 h-10 p-1 rounded-xl bg-dark-900/90 gradient-border flex items-center justify-center group-hover:scale-105 transition-transform shadow-glow-sm">
              <span className="font-heading font-bold text-lg text-gradient-accent">MB</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-text-heading text-base leading-tight group-hover:text-accent-light transition-colors">
                Mirza Akbar
              </span>
              <span className="font-mono text-[10px] text-accent-cyan/90 uppercase tracking-wider">
                Full Stack Dev
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 bg-dark-900/70 backdrop-blur-xl px-2.5 py-1.5 rounded-full gradient-border"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer rounded-full ${
                    isActive ? 'text-white font-semibold' : 'text-text-muted hover:text-text-heading'
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-gradient-to-r from-accent-violet/80 via-accent-indigo/75 to-accent-cyan/50 border border-accent-light/30 rounded-full z-0 shadow-[0_0_18px_rgba(99,102,241,0.45)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-accent-violet/25 via-accent-indigo/25 to-accent-cyan/20 hover:from-accent-violet/45 hover:to-accent-cyan/35 text-text-heading gradient-border transition-all duration-300 shadow-glow-sm hover:shadow-glow-cyan cursor-pointer group"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-accent-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl glass-card gradient-border text-text-heading hover:text-accent-cyan transition-colors focus:outline-none focus:ring-2 focus:ring-accent-primary"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-dark-950/95 bg-mesh-obsidian flex flex-col justify-between pt-28 pb-10 px-6 md:hidden overflow-y-auto"
          >
            {/* Background Orb */}
            <div className="absolute top-1/4 right-0 w-72 h-72 rounded-full bg-accent-violet/20 blur-[90px] pointer-events-none" />

            <div className="flex flex-col gap-3 relative z-10">
              <span className="font-mono text-xs uppercase tracking-widest text-accent-cyan/80 mb-2">
                Navigation
              </span>
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index, duration: 0.3 }}
                    className={`text-2xl font-heading font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-between ${
                      isActive
                        ? 'text-white bg-gradient-to-r from-accent-violet/30 to-accent-cyan/15 border-l-4 border-accent-cyan'
                        : 'text-text-muted hover:text-text-heading'
                    }`}
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className={`w-5 h-5 ${isActive ? 'text-accent-cyan' : 'opacity-40'}`} />
                  </motion.a>
                );
              })}
            </div>

            {/* Mobile Footer / Socials */}
            <div className="pt-8 border-t border-accent-primary/15 relative z-10">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <p className="text-xs text-text-muted">Need a site built?</p>
                  <p className="text-sm font-semibold text-text-heading">Available for freelance & contracts</p>
                </div>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-accent-violet via-accent-indigo to-accent-cyan text-white font-semibold text-xs shadow-glow-sm"
                >
                  Hire Me
                </a>
              </div>

              <div className="flex items-center gap-4 text-text-muted">
                <a
                  href={personalData.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl glass-card gradient-border hover:text-accent-cyan transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={personalData.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl glass-card gradient-border hover:text-accent-cyan transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={personalData.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl glass-card gradient-border hover:text-accent-cyan transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
