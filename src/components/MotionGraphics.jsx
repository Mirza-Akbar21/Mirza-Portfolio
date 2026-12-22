import React from 'react';
import { motion } from 'framer-motion';

/**
 * Lightweight 60fps GPU-accelerated SVG motion graphics backdrop.
 * Uses only transform & opacity so it never triggers layout thrashing.
 */
export default function MotionGraphics({ variant = 'default' }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {/* Subtle animated dot/grid shimmer */}
      <div className="absolute inset-0 bg-noise opacity-50" />

      {/* Rotating geometric orbit ring (desktop only for 60fps mobile scroll) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className={`hidden md:block absolute w-[480px] h-[480px] opacity-[0.15] will-change-transform ${
          variant === 'projects'
            ? '-top-40 -right-40'
            : variant === 'services'
            ? '-bottom-44 -left-44'
            : '-top-36 -left-36'
        }`}
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <defs>
            <linearGradient id={`mg-grad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <circle
            cx="200"
            cy="200"
            r="170"
            fill="none"
            stroke={`url(#mg-grad-${variant})`}
            strokeWidth="1"
            strokeDasharray="8 12"
          />
          <circle
            cx="200"
            cy="200"
            r="130"
            fill="none"
            stroke={`url(#mg-grad-${variant})`}
            strokeWidth="0.75"
            strokeDasharray="3 9"
          />
          <circle cx="200" cy="30" r="4" fill="#22D3EE" />
          <circle cx="330" cy="200" r="3" fill="#A78BFA" />
          <circle cx="70" cy="200" r="3" fill="#6366F1" />
        </svg>
      </motion.div>

      {/* Counter-rotating hexagonal / diamond accent */}
      <motion.div
        animate={{ rotate: -360, y: [0, -14, 0] }}
        transition={{
          rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
          y: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className={`hidden md:block absolute w-[300px] h-[300px] opacity-[0.12] will-change-transform ${
          variant === 'projects'
            ? 'bottom-10 -left-24'
            : variant === 'services'
            ? 'top-16 -right-20'
            : 'bottom-12 -right-24'
        }`}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <polygon
            points="100,12 178,56 178,144 100,188 22,144 22,56"
            fill="none"
            stroke="#A78BFA"
            strokeWidth="1"
          />
          <polygon
            points="100,36 156,68 156,132 100,164 44,132 44,68"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="0.8"
            strokeDasharray="6 6"
          />
        </svg>
      </motion.div>

      {/* Drifting light beam streak */}
      <motion.div
        animate={{ x: ['-20%', '120%'], opacity: [0, 0.35, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', repeatDelay: 4 }}
        className="hidden sm:block absolute top-1/3 left-0 w-72 h-[1px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent will-change-transform"
      />
    </div>
  );
}
