'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from './useReducedMotion';

/**
 * Smooth scroll implementation using Lenis
 * - Creates buttery-smooth scrolling for luxury feel
 * - Automatically disabled for users preferring reduced motion
 * - Custom easing curve for organic deceleration
 * - Integrates with RAF loop for 60fps performance
 */
export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();
  
  useEffect(() => {
    if (reducedMotion) return;
    
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });
    
    lenisRef.current = lenis;
    
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    
    requestAnimationFrame(raf);
    
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);
  
  return lenisRef;
}
