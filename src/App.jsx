import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import Preloader from './components/Preloader';
import ScrollProgressBar from './components/ScrollProgressBar';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';

// Sections
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import TechStackSection from './sections/TechStackSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import ContactSection from './sections/ContactSection';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize Lenis smooth scroll with GSAP integration
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-dark-950 text-text-body overflow-x-clip selection:bg-accent-primary selection:text-dark-950 font-sans">
        {/* Page Load Preloader */}
        <Preloader onComplete={() => setIsLoading(false)} />

        {/* Interactive Custom Cursor (desktop only) */}
        <CustomCursor />

        {/* Top Gradient Scroll Progress Bar */}
        <ScrollProgressBar />

        {/* Floating Glass Navbar */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <TechStackSection />
          <ServicesSection />
          <ProjectsSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating WhatsApp Action Button */}
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
