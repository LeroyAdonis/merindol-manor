'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { useRef, useMemo } from 'react';

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  duration?: number;
  staggerDelay?: number;
  once?: boolean;
  mode?: 'words' | 'chars'; // Split by words or characters
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'; // HTML element
}

/**
 * TextReveal Component
 * 
 * Character/word-by-word text reveal with staggered animation.
 * Perfect for luxury headings with a dramatic entrance.
 * Uses mask reveal effect where text slides up from behind a line.
 * 
 * @example
 * <TextReveal as="h1" mode="words" className="text-6xl">
 *   Discover Merindol Manor
 * </TextReveal>
 */
export default function TextReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.8,
  staggerDelay = 0.03,
  once = true,
  mode = 'words',
  as = 'p',
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.5 });

  // Luxury easing curve
  const luxuryEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  // Check for reduced motion preference
  const prefersReducedMotion = 
    typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Split text by words or characters
  const segments = useMemo(() => {
    if (mode === 'words') {
      return children.split(' ').filter(word => word.length > 0);
    } else {
      return children.split('');
    }
  }, [children, mode]);

  // Animation variants
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
        delayChildren: prefersReducedMotion ? 0 : delay,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : duration,
        ease: luxuryEase,
      },
    },
  };

  const Component = motion[as] as any;

  return (
    <Component
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      aria-label={children}
    >
      {segments.map((segment, index) => (
        <span
          key={`${segment}-${index}`}
          className="inline-block overflow-hidden"
          style={{ 
            whiteSpace: mode === 'words' ? 'nowrap' : 'normal',
          }}
        >
          <motion.span
            className="inline-block"
            variants={itemVariants}
            style={{
              // Add spacing for words
              marginRight: mode === 'words' ? '0.25em' : '0',
            }}
          >
            {segment}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}
