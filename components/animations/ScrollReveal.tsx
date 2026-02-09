'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useMemo } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean; // Only animate once
  threshold?: number; // Intersection threshold (0-1)
  amount?: 'some' | 'all' | number; // Amount of element that needs to be visible
}

/**
 * ScrollReveal Component
 * 
 * Reusable scroll-triggered reveal animation with multiple direction options.
 * Uses Intersection Observer via Framer Motion's useInView hook.
 * 
 * @example
 * <ScrollReveal direction="up" delay={0.2}>
 *   <h1>Animated Heading</h1>
 * </ScrollReveal>
 */
export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 1,
  className = '',
  once = true,
  threshold = 0.2,
  amount = 0.2,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Use Framer Motion's useInView hook with Intersection Observer
  const isInView = useInView(ref, {
    once,
    amount: typeof amount === 'number' ? amount : amount === 'all' ? 0.95 : 0.2,
  });

  // Luxury easing curve for smooth, high-end feel
  const luxuryEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  // Calculate initial position based on direction
  const getInitialVariant = useMemo(() => {
    const distance = 60; // pixels to move
    
    switch (direction) {
      case 'up':
        return { opacity: 0, y: distance };
      case 'down':
        return { opacity: 0, y: -distance };
      case 'left':
        return { opacity: 0, x: distance };
      case 'right':
        return { opacity: 0, x: -distance };
      case 'none':
        return { opacity: 0 };
      default:
        return { opacity: 0, y: distance };
    }
  }, [direction]);

  // Animated (visible) state
  const animateVariant = {
    opacity: 1,
    x: 0,
    y: 0,
  };

  // Check for reduced motion preference
  const prefersReducedMotion = 
    typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      ref={ref}
      initial={prefersReducedMotion ? { opacity: 1 } : getInitialVariant}
      animate={isInView ? animateVariant : getInitialVariant}
      transition={{
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: luxuryEase,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
