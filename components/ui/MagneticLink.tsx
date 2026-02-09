'use client';

import { useRef, useState, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursor } from '@/hooks/useCursor';
import { cn } from '@/lib/utils';

interface MagneticLinkProps {
  children: React.ReactNode;
  href: string;
  className?: string;
  magnetic?: boolean; // Can disable magnetic effect
  underlineColor?: string; // Custom underline color
  cursorText?: string; // Text to show in cursor on hover
}

/**
 * MagneticLink - Text link with magnetic effect and animated underline
 * 
 * Features:
 * - Subtle magnetic pull on hover
 * - Animated underline that slides in on hover
 * - Works in navigation and body text
 * - Changes cursor state on hover
 * - Smooth spring animations
 * - Respects prefers-reduced-motion
 * 
 * @example
 * <MagneticLink href="/rooms" cursorText="Explore">
 *   View Rooms
 * </MagneticLink>
 */
export default function MagneticLink({
  children,
  href,
  className = '',
  magnetic = true,
  underlineColor = 'manor-brass-500',
  cursorText = '',
}: MagneticLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { setCursorVariant, setCursorText, resetCursor } = useCursor();

  // Motion values for link position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring configuration for subtle movement
  const springConfig = { stiffness: 200, damping: 20 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!magnetic || !linkRef.current) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const rect = linkRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate distance from center
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    // Subtle magnetic effect (smaller than button)
    const maxMovement = 5; // pixels
    x.set((distanceX / rect.width) * maxMovement);
    y.set((distanceY / rect.height) * maxMovement);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    setCursorVariant('hover');
    if (cursorText) {
      setCursorText(cursorText);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
    resetCursor();
  };

  return (
    <motion.a
      ref={linkRef}
      href={href}
      className={cn('relative inline-block cursor-pointer', className)}
      style={{
        x: xSpring,
        y: ySpring,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Link text */}
      <span className="relative z-10">{children}</span>

      {/* Animated underline */}
      <motion.span
        className="absolute bottom-0 left-0 h-px w-full origin-left"
        style={{
          backgroundColor: underlineColor === 'manor-brass-500' 
            ? 'rgb(180, 154, 103)' // #B49A67
            : underlineColor === 'manor-green-500'
            ? 'rgb(94, 124, 102)' // #5E7C66  
            : underlineColor === 'manor-cream-500'
            ? 'rgb(242, 237, 230)' // #F2EDE6
            : 'currentColor'
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{
          duration: 0.3,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
      />
    </motion.a>
  );
}
