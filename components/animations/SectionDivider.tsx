'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';

interface SectionDividerProps {
  className?: string;
  color?: 'brass' | 'stone' | 'white'; // Color theme
  withDecoration?: boolean; // Add decorative brass elements
  delay?: number;
  once?: boolean;
}

/**
 * SectionDivider Component
 * 
 * Animated divider that draws on scroll, creating visual rhythm
 * between sections. Optional decorative brass accents for luxury feel.
 * 
 * @example
 * <SectionDivider color="brass" withDecoration />
 */
export default function SectionDivider({
  className = '',
  color = 'brass',
  withDecoration = false,
  delay = 0,
  once = true,
}: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.8 });

  // Luxury easing curve
  const luxuryEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  // Check for reduced motion preference
  const prefersReducedMotion = 
    typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Color variants
  const colors = {
    brass: 'bg-manor-brass-600',
    stone: 'bg-manor-stone-400',
    white: 'bg-white',
  };

  // Line animation variants
  const lineVariants: Variants = {
    hidden: {
      scaleX: 0,
      opacity: 0,
    },
    visible: {
      scaleX: 1,
      opacity: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : 1.2,
        delay: prefersReducedMotion ? 0 : delay,
        ease: luxuryEase,
      },
    },
  };

  // Decoration animation variants (fade in after line)
  const decorationVariants: Variants = {
    hidden: {
      scale: 0,
      opacity: 0,
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.6,
        delay: prefersReducedMotion ? 0 : delay + 0.8,
        ease: luxuryEase,
      },
    },
  };

  return (
    <div ref={ref} className={`flex items-center justify-center gap-4 my-8 ${className}`}>
      {/* Left decoration */}
      {withDecoration && (
        <motion.div
          variants={decorationVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className={`w-2 h-2 rounded-full ${colors[color]}`}
        />
      )}

      {/* Main line */}
      <motion.div
        variants={lineVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className={`h-[2px] ${withDecoration ? 'w-24' : 'w-32'} ${colors[color]} origin-center`}
      />

      {/* Center decoration (diamond) */}
      {withDecoration && (
        <motion.div
          variants={decorationVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className={`w-3 h-3 rotate-45 ${colors[color]}`}
        />
      )}

      {/* Right line */}
      {withDecoration && (
        <motion.div
          variants={lineVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className={`h-[2px] w-24 ${colors[color]} origin-center`}
        />
      )}

      {/* Right decoration */}
      {withDecoration && (
        <motion.div
          variants={decorationVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className={`w-2 h-2 rounded-full ${colors[color]}`}
        />
      )}
    </div>
  );
}
