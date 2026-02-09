'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { useRef, Children, ReactNode } from 'react';

interface StaggerContainerProps {
  children: ReactNode;
  staggerDelay?: number; // Delay between each child animation
  initialDelay?: number; // Delay before first child animates
  className?: string;
  once?: boolean;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

/**
 * StaggerContainer Component
 * 
 * Container that automatically staggers animations of its children.
 * Perfect for lists, grids, or any group of elements that should
 * animate in sequence.
 * 
 * @example
 * <StaggerContainer staggerDelay={0.1}>
 *   <Card />
 *   <Card />
 *   <Card />
 * </StaggerContainer>
 */
export default function StaggerContainer({
  children,
  staggerDelay = 0.1,
  initialDelay = 0,
  className = '',
  once = true,
  direction = 'up',
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.2 });

  // Luxury easing curve
  const luxuryEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  // Check for reduced motion preference
  const prefersReducedMotion = 
    typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Get directional offset
  const getOffset = () => {
    const distance = 40;
    switch (direction) {
      case 'up':
        return { x: 0, y: distance };
      case 'down':
        return { x: 0, y: -distance };
      case 'left':
        return { x: distance, y: 0 };
      case 'right':
        return { x: -distance, y: 0 };
      case 'none':
      default:
        return { x: 0, y: 0 };
    }
  };

  const offset = getOffset();

  // Container animation variants
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerDelay,
        delayChildren: prefersReducedMotion ? 0 : initialDelay,
      },
    },
  };

  // Child animation variants
  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      x: offset.x,
      y: offset.y,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.8,
        ease: luxuryEase,
      },
    },
  };

  // Wrap each child in a motion.div with variants
  const childrenArray = Children.toArray(children);

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {childrenArray.map((child, index) => (
        <motion.div key={index} variants={itemVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
