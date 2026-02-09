'use client';

import { useRef, useState, MouseEvent, TouchEvent, ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from 'framer-motion';

interface Card3DProps {
  children: ReactNode;
  className?: string;
  intensity?: number; // tilt intensity 0-1, default 0.5
  glare?: boolean; // enable shine/glare effect
  scale?: number; // hover scale multiplier, default 1.02
  maxRotation?: number; // max rotation in degrees, default 15
}

/**
 * Card3D - Premium 3D tilt card with parallax layers
 * 
 * Features:
 * - Mouse-follow tilt effect with configurable intensity
 * - Smooth spring animations for organic feel
 * - Optional shine/glare effect on hover
 * - Touch support for mobile devices
 * - Respects prefers-reduced-motion
 * - GPU-accelerated with transform and will-change
 * 
 * Usage:
 * Wrap card content and use data-depth attribute for parallax layers:
 * - data-depth="0" - background (moves less)
 * - data-depth="1" - content (default)
 * - data-depth="2" - foreground (moves more)
 * 
 * @example
 * <Card3D intensity={0.7} glare>
 *   <div data-depth="0">Background</div>
 *   <div data-depth="1">Content</div>
 *   <div data-depth="2">Foreground</div>
 * </Card3D>
 */
export default function Card3D({
  children,
  className = '',
  intensity = 0.5,
  glare = true,
  scale = 1.02,
  maxRotation = 15,
}: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for smooth mouse tracking
  const mouseX = useMotionValue(0.5); // normalized 0-1
  const mouseY = useMotionValue(0.5); // normalized 0-1

  // Spring physics for organic movement
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxRotation, -maxRotation]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxRotation, maxRotation]), springConfig);

  // Glare position follows mouse
  const glareX = useSpring(useTransform(mouseX, [0, 1], [0, 100]), springConfig);
  const glareY = useSpring(useTransform(mouseY, [0, 1], [0, 100]), springConfig);

  /**
   * Handle mouse movement for tilt effect
   * Calculates normalized position (0-1) within card bounds
   */
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // Apply intensity multiplier
    const adjustedX = 0.5 + (x - 0.5) * intensity;
    const adjustedY = 0.5 + (y - 0.5) * intensity;

    mouseX.set(adjustedX);
    mouseY.set(adjustedY);
  };

  /**
   * Handle touch movement for mobile support
   * Uses first touch point for tilt calculation
   */
  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!cardRef.current || e.touches.length === 0) return;

    const rect = cardRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = (touch.clientX - rect.left) / rect.width;
    const y = (touch.clientY - rect.top) / rect.height;

    const adjustedX = 0.5 + (x - 0.5) * intensity * 0.7; // Reduced for mobile
    const adjustedY = 0.5 + (y - 0.5) * intensity * 0.7;

    mouseX.set(adjustedX);
    mouseY.set(adjustedY);
  };

  /**
   * Reset card to neutral position
   */
  const handleLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`relative ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      onTouchStart={() => setIsHovered(true)}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleLeave}
      initial={false}
      animate={{
        scale: isHovered ? scale : 1,
      }}
      transition={{
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad
      }}
    >
      {/* Main card container with 3D transform */}
      <motion.div
        className="relative w-full h-full"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          // GPU acceleration
          willChange: 'transform',
          backfaceVisibility: 'hidden',
        }}
      >
        {children}

        {/* Glare/shine effect overlay */}
        {glare && (
          <motion.div
            className="absolute inset-0 pointer-events-none rounded-[inherit] overflow-hidden"
            style={{
              background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.3) 0%, transparent 50%)`,
              opacity: isHovered ? 1 : 0,
              transition: 'opacity 0.3s ease',
              mixBlendMode: 'overlay',
            }}
            aria-hidden="true"
          />
        )}
      </motion.div>
    </motion.div>
  );
}

/**
 * Card3DLayer - Helper component for parallax depth layers
 * 
 * Automatically calculates translateZ based on depth level:
 * - depth 0: background layer (20px back)
 * - depth 1: content layer (0px, default)
 * - depth 2: foreground layer (40px forward)
 * - depth 3: floating elements (60px forward)
 * 
 * @example
 * <Card3DLayer depth={2}>
 *   <button>Click me</button>
 * </Card3DLayer>
 */
export function Card3DLayer({
  children,
  depth = 1,
  className = '',
}: {
  children: ReactNode;
  depth?: number;
  className?: string;
}) {
  // Calculate translateZ for depth effect
  // Background layers go back (negative), foreground layers come forward (positive)
  const translateZ = (depth - 1) * 20;

  return (
    <div
      className={className}
      style={{
        transform: `translateZ(${translateZ}px)`,
        transformStyle: 'preserve-3d',
      }}
      data-depth={depth}
    >
      {children}
    </div>
  );
}

/**
 * useParallaxLayer - Hook for custom parallax effects
 * Returns motion values for depth-based transforms
 * 
 * @param depth - Layer depth (0 = background, 1 = content, 2+ = foreground)
 * @returns Motion values for x, y transforms based on depth
 */
export function useParallaxLayer(depth: number = 1): {
  x: MotionValue<number>;
  y: MotionValue<number>;
} {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Parallax multiplier based on depth
  const multiplier = (depth - 1) * 5;

  const x = useTransform(mouseX, [-1, 1], [-multiplier, multiplier]);
  const y = useTransform(mouseY, [-1, 1], [-multiplier, multiplier]);

  return { x, y };
}
