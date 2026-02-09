'use client';

import { useState, useEffect } from 'react';

/**
 * Tracks scroll progress as a normalized value (0-1)
 * - 0 = top of page
 * - 1 = bottom of page
 * - Useful for scroll-driven animations and progress indicators
 * - Optimized with passive listener for better performance
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
      setProgress(Math.min(1, Math.max(0, scrollProgress)));
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return progress;
}
