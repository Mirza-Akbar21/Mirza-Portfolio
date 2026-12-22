import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code, Layout, ShoppingBag, Cpu, Sparkles,
  Server, Zap, MailCheck, ShieldCheck, ArrowRight,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import TiltCard from '../components/TiltCard';
import MotionGraphics from '../components/MotionGraphics';
import { servicesData } from '../data/services';

const serviceIcons = {
  Code,
  Layout,
  ShoppingBag,
  Cpu,
  Sparkles,
  Server,
  Zap,
  MailCheck,
  ShieldCheck,
};

export default function ServicesSection() {
  const sliderRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const handleSliderScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 300;
    const gap = 16;
    const index = Math.round(el.scrollLeft / (cardWidth + gap));
    setActiveSlide(Math.max(0, Math.min(index, servicesData.length - 1)));
  };

  const scrollToSlide = (index) => {
    const el = sliderRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(index, servicesData.length - 1));
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 300;
    const gap = 16;
    el.scrollTo({ left: clamped * (cardWidth + gap), behavior: 'smooth' });
    setActiveSlide(clamped);
  };

  const renderServiceCard = (service) => {
    const IconComp = serviceIcons[service.icon] || Code;

    return (
      <TiltCard className="h-full p-5 sm:p-6 flex flex-col justify-between group">
        <div>
          {/* Top Row: Compact Icon + Title + Subtitle */}
          <div className="flex items-start gap-3.5 mb-3.5">
            <div className="w-11 h-11 p-2.5 rounded-xl bg-dark-950 gradient-border text-accent-light group-hover:text-white group-hover:bg-gradient-to-br group-hover:from-accent-violet group-hover:to-accent-cyan transition-all duration-300 shadow-glow-sm flex-shrink-0 flex items-center justify-center">
              <IconComp className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent-cyan block mb-0.5 truncate">
                {service.subtitle}
              </span>
              <h3 className="font-heading font-bold text-lg sm:text-[19px] leading-snug text-text-heading group-hover:text-accent-light transition-colors">
                {service.title}
              </h3>
            </div>
          </div>

          {/* Concise Description */}
          <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
            {service.description}
          </p>
        </div>

        {/* Compact Deliverables Pills + Action */}
        <div className="pt-3 border-t border-accent-primary/15 mt-auto space-y-3">
          {service.deliverables && (
            <div className="flex flex-wrap gap-1.5">
              {service.deliverables.slice(0, 3).map((item, dIdx) => (
                <span
                  key={dIdx}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-200 px-2.5 py-1 rounded-md bg-dark-950/90 border border-accent-primary/15"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan flex-shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between pt-1">
            <div className="flex flex-wrap gap-1.5">
              {service.tags.slice(0, 2).map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="font-mono text-[10px] text-accent-light/80 px-2 py-0.5 rounded bg-accent-violet/15 border border-accent-primary/15"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent-cyan hover:text-white transition-colors group-hover:translate-x-0.5"
            >
              <span>Inquire</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </TiltCard>
    );
  };

  return (
    <section id="services" className="relative py-14 sm:py-20 bg-dark-950 overflow-hidden">
      {/* Motion Graphics Backdrop */}
      <MotionGraphics variant="services" />
      {/* Ambient Glow */}
      <div className="glow-orb w-[500px] h-[500px] top-1/4 -right-48 bg-accent-violet/12" />
      <div className="glow-orb w-[400px] h-[400px] bottom-10 -left-36 bg-accent-primary/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ type: 'spring', damping: 24, stiffness: 150 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-card gradient-border text-xs font-mono text-accent-light mb-3">
            <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
            <span>SOLUTIONS & CAPABILITIES</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-heading mb-3">
            Specialized Services For <span className="text-gradient-purple">Modern Brands</span>
          </h2>
          <p className="text-text-body text-sm sm:text-base leading-relaxed">
            From bespoke full-stack applications to high-performance WooCommerce shops, explore how I turn technical requirements into polished digital assets.
          </p>
        </motion.div>

        {/* Mobile View Only: Swipeable Services Slider */}
        <div className="md:hidden">
          <div
            ref={sliderRef}
            onScroll={handleSliderScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {servicesData.map((service) => (
              <div
                key={service.id}
                className="w-[84vw] max-w-[340px] flex-shrink-0 snap-center"
              >
                {renderServiceCard(service)}
              </div>
            ))}
          </div>

          {/* Mobile Slider Controls: Prev/Next + Dots */}
          <div className="flex items-center justify-between mt-4 px-1">
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous service"
              className="p-2.5 rounded-full glass-card gradient-border text-text-heading disabled:opacity-35 transition-opacity"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {servicesData.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Go to service ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === idx
                      ? 'w-6 bg-gradient-to-r from-accent-violet to-accent-cyan'
                      : 'w-2 bg-dark-600'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === servicesData.length - 1}
              aria-label="Next service"
              className="p-2.5 rounded-full glass-card gradient-border text-text-heading disabled:opacity-35 transition-opacity"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tablet & Desktop View Only: Responsive Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch"
        >
          {servicesData.map((service) => (
            <motion.div key={service.id} variants={itemVariants} className="h-full">
              {renderServiceCard(service)}
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Banner */}
        <div className="mt-10 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 p-3.5 sm:px-6 sm:py-3.5 rounded-2xl glass-card gradient-border">
            <span className="text-xs sm:text-sm text-zinc-200">
              Need a custom tailored package or ongoing retainer?
            </span>
            <a
              href="#contact"
              className="text-xs sm:text-sm font-semibold text-accent-cyan hover:text-accent-light underline underline-offset-4 cursor-pointer"
            >
              Let's build a custom plan →
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
