'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

interface ImageRevealProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  containerClassName?: string;
  delay?: number;
  duration?: number;
  direction?: 'left' | 'right' | 'top' | 'bottom'; // Direction of curtain reveal
  once?: boolean;
  priority?: boolean;
  sizes?: string;
  quality?: number;
}

/**
 * ImageReveal Component
 * 
 * Image reveal with curtain/wipe effect on scroll.
 * Includes subtle scale animation as the image is revealed.
 * Works seamlessly with Next.js Image component for optimization.
 * 
 * @example
 * <ImageReveal
 *   src="/images/room.jpg"
 *   alt="Luxury Suite"
 *   direction="left"
 *   fill
 *   className="object-cover"
 * />
 */
export default function ImageReveal({
  src,
  alt,
  width,
  height,
  fill = false,
  className = '',
  containerClassName = '',
  delay = 0,
  duration = 1.2,
  direction = 'left',
  once = true,
  priority = false,
  sizes,
  quality = 85,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.3 });

  // Luxury easing curve
  const luxuryEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  // Check for reduced motion preference
  const prefersReducedMotion = 
    typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Get curtain animation based on direction
  const getCurtainAnimation = () => {
    switch (direction) {
      case 'left':
        return { x: '-100%' };
      case 'right':
        return { x: '100%' };
      case 'top':
        return { y: '-100%' };
      case 'bottom':
        return { y: '100%' };
      default:
        return { x: '-100%' };
    }
  };

  // Curtain (overlay) variants
  const curtainVariants: Variants = {
    hidden: {
      x: 0,
      y: 0,
    },
    visible: {
      ...getCurtainAnimation(),
      transition: {
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: luxuryEase,
      },
    },
  };

  // Image scale variants (subtle zoom out as it reveals)
  const imageVariants: Variants = {
    hidden: {
      scale: 1.15,
    },
    visible: {
      scale: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : duration + 0.3,
        delay: prefersReducedMotion ? 0 : delay,
        ease: luxuryEase,
      },
    },
  };

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${containerClassName}`}
      style={!fill && width && height ? { width, height } : undefined}
    >
      {/* Image with scale animation */}
      <motion.div
        className="w-full h-full"
        variants={imageVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <Image
          src={src}
          alt={alt}
          width={!fill ? width : undefined}
          height={!fill ? height : undefined}
          fill={fill}
          className={className}
          priority={priority}
          sizes={sizes}
          quality={quality}
        />
      </motion.div>

      {/* Curtain overlay - slides away to reveal image */}
      <motion.div
        className="absolute inset-0 bg-manor-stone-900 z-10"
        variants={curtainVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      />
    </div>
  );
}
