import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const dotX = useSpring(cursorX, { damping: 35, stiffness: 500, mass: 0.1 });
  const dotY = useSpring(cursorY, { damping: 35, stiffness: 500, mass: 0.1 });

  const ringX = useSpring(cursorX, { damping: 24, stiffness: 240, mass: 0.2 });
  const ringY = useSpring(cursorY, { damping: 24, stiffness: 240, mass: 0.2 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024;
    setIsTouchDevice(isTouch);
    if (isTouch) return;

    const onMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible((prev) => (prev ? prev : true));
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);

    const checkHoverable = (e) => {
      const target = e.target;
      if (!target) return;
      const isInteractive = !!target.closest('a, button, input, textarea, select, [role="button"], .hover-glow, .tilt-card');
      setIsHovering((prev) => (prev === isInteractive ? prev : isInteractive));
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', checkHoverable, { passive: true });
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', checkHoverable);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-accent-primary rounded-full shadow-[0_0_10px_#a78bfa] will-change-transform"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Trailing Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-accent-primary/60 will-change-transform"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? 52 : 32,
          height: isHovering ? 52 : 32,
          backgroundColor: isHovering ? 'rgba(167, 139, 250, 0.14)' : 'rgba(167, 139, 250, 0.02)',
          borderColor: isHovering ? '#22d3ee' : 'rgba(167, 139, 250, 0.5)',
        }}
        transition={{ duration: 0.18 }}
      />
    </div>
  );
}
