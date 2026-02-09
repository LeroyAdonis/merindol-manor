'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { useCursor } from '@/hooks/useCursor';

/**
 * CustomCursor - Awwwards-level custom cursor implementation
 * 
 * Features:
 * - Small dot (8px) + larger circle (40px) with smooth lag
 * - Circle scales up on interactive elements
 * - Changes color/style based on context (links, buttons, images)
 * - Hides on touch devices automatically
 * - Shows text labels on certain elements ("View", "Drag", etc.)
 * - Respects prefers-reduced-motion
 * - GPU-accelerated with transform and will-change
 * 
 * Usage:
 * Place once in layout.tsx - it will track cursor globally
 * Use useCursor() hook in components to change cursor state
 * 
 * @example
 * // In layout.tsx
 * <CustomCursor />
 * 
 * // In component
 * const { setCursorVariant, setCursorText } = useCursor();
 * <div onMouseEnter={() => setCursorVariant('hover')}>
 *   Hover me
 * </div>
 */
export default function CustomCursor() {
  const { variant, text } = useCursor();
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorCircleRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Motion values for cursor position
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  // Spring animations for smooth lag effect
  // Dot follows closely, circle has more lag
  const dotSpringConfig = { stiffness: 500, damping: 28 };
  const circleSpringConfig = { stiffness: 150, damping: 15 };

  const dotX = useSpring(cursorX, dotSpringConfig);
  const dotY = useSpring(cursorY, dotSpringConfig);
  
  const circleX = useSpring(cursorX, circleSpringConfig);
  const circleY = useSpring(cursorY, circleSpringConfig);

  useEffect(() => {
    // Check if device is touch-enabled
    const checkTouch = () => {
      setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    // Track mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      if (!isVisible) {
        setIsVisible(true);
      }
    };

    // Hide cursor when leaving window
    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    // Show cursor when entering window
    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  // Don't render on touch devices
  if (isTouch) {
    return null;
  }

  // Variant-specific styles
  const getCircleStyles = () => {
    const baseStyles = 'absolute top-0 left-0 rounded-full pointer-events-none mix-blend-difference';
    
    switch (variant) {
      case 'hover':
        return {
          className: `${baseStyles} border-2`,
          scale: 1.5,
          borderColor: 'rgba(201, 169, 110, 1)', // manor-brass
          backgroundColor: 'rgba(201, 169, 110, 0.1)',
        };
      case 'click':
        return {
          className: `${baseStyles} border-2`,
          scale: 0.8,
          borderColor: 'rgba(201, 169, 110, 1)',
          backgroundColor: 'rgba(201, 169, 110, 0.2)',
        };
      case 'drag':
        return {
          className: `${baseStyles} border-2`,
          scale: 1.2,
          borderColor: 'rgba(92, 107, 79, 1)', // manor-olive
          backgroundColor: 'rgba(92, 107, 79, 0.1)',
        };
      case 'view':
        return {
          className: `${baseStyles} border-2`,
          scale: 2,
          borderColor: 'rgba(201, 169, 110, 1)',
          backgroundColor: 'rgba(201, 169, 110, 0.05)',
        };
      case 'hidden':
        return {
          className: baseStyles,
          scale: 0,
          borderColor: 'rgba(255, 255, 255, 0.8)',
          backgroundColor: 'transparent',
        };
      default:
        return {
          className: `${baseStyles} border`,
          scale: 1,
          borderColor: 'rgba(255, 255, 255, 0.8)',
          backgroundColor: 'transparent',
        };
    }
  };

  const circleStyles = getCircleStyles();

  return (
    <>
      {/* Hide default cursor */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Custom cursor elements */}
      {isVisible && (
        <>
          {/* Cursor Dot - Small, follows closely */}
          <motion.div
            ref={cursorDotRef}
            className="fixed top-0 left-0 w-2 h-2 bg-manor-brass-500 rounded-full pointer-events-none z-[9999] mix-blend-difference"
            style={{
              x: dotX,
              y: dotY,
              translateX: '-50%',
              translateY: '-50%',
              willChange: 'transform',
            }}
            animate={{
              scale: variant === 'hidden' ? 0 : 1,
            }}
            transition={{ duration: 0.15 }}
          />

          {/* Cursor Circle - Larger, has lag */}
          <motion.div
            ref={cursorCircleRef}
            className={circleStyles.className}
            style={{
              x: circleX,
              y: circleY,
              translateX: '-50%',
              translateY: '-50%',
              width: '40px',
              height: '40px',
              borderColor: circleStyles.borderColor,
              backgroundColor: circleStyles.backgroundColor,
              willChange: 'transform',
            }}
            animate={{
              scale: circleStyles.scale,
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Text label inside cursor */}
            <AnimatePresence>
              {text && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center text-xs font-sans font-medium text-manor-brass-500"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  {text}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </>
  );
}
