'use client';

import { useState, useEffect } from 'react';

/**
 * Accessibility hook for respecting user motion preferences
 * - Detects prefers-reduced-motion media query
 * - Updates dynamically if user changes system settings
 * - Used to disable animations/smooth scrolling when requested
 */
export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);
  
  return reducedMotion;
}
