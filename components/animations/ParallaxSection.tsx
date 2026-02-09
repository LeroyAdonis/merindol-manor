'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface ParallaxSectionProps {
  children: ReactNode;
  speed?: number; // Multiplier for parallax effect (0.5 = slower, 1.5 = faster)
  className?: string;
  direction?: 'up' | 'down'; // Direction of parallax movement
}

/**
 * ParallaxSection Component
 * 
 * Creates a parallax scrolling effect where content moves at a different
 * speed than the scroll rate, adding depth and visual interest.
 * 
 * @example
 * <ParallaxSection speed={0.5}>
 *   <div className="bg-cover" style={{ backgroundImage: 'url(...)' }}>
 *     Content moves slower than scroll
 *   </div>
 * </ParallaxSection>
 */
export default function ParallaxSection({
  children,
  speed = 0.5,
  className = '',
  direction = 'up',
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Track scroll progress of this specific element
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'], // Start when element enters viewport, end when it leaves
  });

  // Check for reduced motion preference
  const prefersReducedMotion = 
    typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Calculate parallax offset based on scroll progress
  // Range adjusts how much the element moves
  const range = 100; // pixels of movement
  const offset = (1 - speed) * range;
  
  const y: MotionValue<number> = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'up' 
      ? [offset, -offset]  // Move up as you scroll down
      : [-offset, offset]  // Move down as you scroll down
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{ 
          y: prefersReducedMotion ? 0 : y,
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
