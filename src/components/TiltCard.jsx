import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

export default function TiltCard({ children, className = '', maxTilt = 8 }) {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const scaleRaw = useMotionValue(1);

  const rotateX = useSpring(rotateXRaw, { damping: 22, stiffness: 220, mass: 0.2 });
  const rotateY = useSpring(rotateYRaw, { damping: 22, stiffness: 220, mass: 0.2 });
  const scale = useSpring(scaleRaw, { damping: 22, stiffness: 260, mass: 0.2 });

  const spotlightBackground = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(167, 139, 250, 0.16), rgba(34, 211, 238, 0.06) 40%, transparent 72%)`;
  const borderGlowBackground = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(196, 181, 253, 0.55), rgba(34, 211, 238, 0.35) 45%, transparent 75%)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    // Disable tilt on touch/small screens for 60fps mobile comfort
    if (window.innerWidth < 1024) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    rotateXRaw.set(-((y - centerY) / centerY) * maxTilt);
    rotateYRaw.set(((x - centerX) / centerX) * maxTilt);
  };

  const handleMouseEnter = () => {
    if (window.innerWidth >= 1024) {
      scaleRaw.set(1.015);
    }
  };

  const handleMouseLeave = () => {
    scaleRaw.set(1);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      className={`group/tilt relative rounded-2xl glass-card gradient-border overflow-hidden transition-shadow duration-300 hover:shadow-[0_20px_45px_-15px_rgba(124,58,237,0.35),0_0_25px_-5px_rgba(34,211,238,0.12)] will-change-transform ${className}`}
    >
      {/* Cursor-tracking border highlight */}
      <motion.div
        className="pointer-events-none absolute -inset-[1px] rounded-2xl opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: borderGlowBackground,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          padding: '1px',
        }}
      />

      {/* Radial Glow Spotlight following cursor */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-300 rounded-2xl z-0"
        style={{ background: spotlightBackground }}
      />

      {/* Card Content */}
      <div className="relative z-10 h-full flex flex-col justify-between" style={{ transform: 'translateZ(8px)' }}>
        {children}
      </div>
    </motion.div>
  );
}
