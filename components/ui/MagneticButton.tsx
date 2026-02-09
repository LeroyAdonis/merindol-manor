'use client';

import { useRef, useState, useEffect, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  magnetic?: boolean; // Can disable magnetic effect
}

/**
 * MagneticButton - Awwwards-level interactive button with magnetic effect
 * 
 * Features:
 * - Magnetic attraction within 100px radius
 * - Smooth spring animations for organic movement
 * - Text parallax (opposite direction to button)
 * - Returns to center on mouse leave
 * - Respects prefers-reduced-motion
 * - Multiple variants (primary, secondary, outline)
 * - Can be used as button or link
 * 
 * @example
 * <MagneticButton variant="primary" size="lg">
 *   Book Now
 * </MagneticButton>
 */
export default function MagneticButton({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  magnetic = true,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for button position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring configuration for smooth, organic movement
  const springConfig = { stiffness: 150, damping: 15 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!magnetic || !buttonRef.current) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate distance from center
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

    // Magnetic radius (100px)
    const magneticRadius = 100;

    if (distance < magneticRadius) {
      // Calculate magnetic strength (stronger when closer)
      const strength = 1 - distance / magneticRadius;
      const maxMovement = 20; // Maximum movement in pixels

      // Apply magnetic effect
      x.set(distanceX * strength * 0.3);
      y.set(distanceY * strength * 0.3);
    } else {
      // Outside magnetic field, return to center
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smoothly return to center position
    x.set(0);
    y.set(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Variant styles
  const variantStyles = {
    primary: 'bg-manor-brass-500 text-white hover:bg-manor-brass-600 shadow-md hover:shadow-lg',
    secondary: 'bg-manor-stone-800 text-white hover:bg-manor-stone-900 shadow-md hover:shadow-lg',
    outline: 'border-2 border-manor-brass-500 text-manor-brass-500 hover:bg-manor-brass-50 hover:border-manor-brass-600',
  };

  // Size styles
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  // Base styles
  const baseStyles = 'relative inline-block font-sans font-medium rounded-lg transition-colors duration-300 cursor-pointer overflow-hidden';

  // Combined class names
  const buttonClasses = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  // Motion component styles
  const motionStyles = {
    x: xSpring,
    y: ySpring,
  };

  // Common motion props
  const commonProps = {
    className: buttonClasses,
    style: motionStyles,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onMouseEnter: handleMouseEnter,
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { duration: 0.2 },
  };

  // Motion values for text parallax (inverse movement)
  const textX = useMotionValue(0);
  const textY = useMotionValue(0);
  const textXSpring = useSpring(textX, { stiffness: 200, damping: 20 });
  const textYSpring = useSpring(textY, { stiffness: 200, damping: 20 });

  // Update text parallax whenever button motion values change
  useEffect(() => {
    const unsubscribeX = x.on('change', (latest) => {
      textX.set(-latest * 0.5);
    });
    const unsubscribeY = y.on('change', (latest) => {
      textY.set(-latest * 0.5);
    });

    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [x, y, textX, textY]);

  // Render as link or button
  if (href) {
    return (
      <motion.a
        {...commonProps}
        href={href}
        ref={buttonRef as React.Ref<HTMLAnchorElement>}
      >
        {/* Text with parallax effect (moves opposite to button) */}
        <motion.span
          className="relative z-10 block"
          style={{
            x: textXSpring,
            y: textYSpring,
          }}
        >
          {children}
        </motion.span>

        {/* Hover shine effect for primary and secondary */}
        {(variant === 'primary' || variant === 'secondary') && isHovered && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            style={{ pointerEvents: 'none' }}
          />
        )}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...commonProps}
      onClick={onClick}
      type="button"
      ref={buttonRef as React.Ref<HTMLButtonElement>}
    >
      {/* Text with parallax effect (moves opposite to button) */}
      <motion.span
        className="relative z-10 block"
        style={{
          x: textXSpring,
          y: textYSpring,
        }}
      >
        {children}
      </motion.span>

      {/* Hover shine effect for primary and secondary */}
      {(variant === 'primary' || variant === 'secondary') && isHovered && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{ pointerEvents: 'none' }}
        />
      )}
    </motion.button>
  );
}
