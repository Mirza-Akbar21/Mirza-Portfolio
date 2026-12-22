import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            if (onComplete) onComplete();
          }, 600);
          return 100;
        }
        // Smooth deliberate count-up over ~2.2 seconds
        const increment = prev < 75 
          ? Math.floor(Math.random() * 3) + 1 
          : Math.floor(Math.random() * 2) + 1;
        return Math.min(prev + increment, 100);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-dark-950 overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-accent-violet/20 blur-[120px] pointer-events-none" />

          {/* Logo & Name Container */}
          <div className="relative z-10 flex flex-col items-center text-center px-4">
            {/* Glowing Monogram */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-20 h-20 mb-6 flex items-center justify-center rounded-2xl bg-dark-900 border border-accent-primary/30 shadow-[0_0_30px_rgba(124,58,237,0.3)]"
            >
              <span className="font-heading font-bold text-3xl text-gradient-accent tracking-tighter">
                M<span className="text-accent-primary">B</span>
              </span>
              <div className="absolute inset-0 rounded-2xl border border-accent-primary/20 animate-pulse-slow" />
            </motion.div>

            {/* Name */}
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-text-heading mb-2"
            >
              Mirza Akbar Ali Baig
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="font-mono text-xs uppercase tracking-widest text-accent-primary/80 mb-8"
            >
              Full Stack Web Developer
            </motion.p>

            {/* Progress Bar & Percentage */}
            <div className="w-56 sm:w-72">
              <div className="flex justify-between items-center text-xs font-mono text-text-muted mb-2">
                <span>INITIALIZING SYSTEM</span>
                <span className="text-accent-primary font-semibold">{progress}%</span>
              </div>
              <div className="w-full h-1 bg-dark-800 rounded-full overflow-hidden border border-accent-primary/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent-violet via-accent-primary to-accent-light shadow-[0_0_10px_#a78bfa]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
