'use client';

import { useEffect, useState } from 'react';

export interface NoiseTextureProps {
  /** Low, tactile opacity. Recommended: 0.02 - 0.05 */
  opacity?: number;
  className?: string;
}

/**
 * Subtle animated noise overlay for depth.
 * - Pure CSS (no canvas) for minimal overhead.
 * - Respects reduced motion preference.
 */
export function NoiseTexture({ opacity = 0.03, className = '' }: NoiseTextureProps) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(mq.matches);
    update();

    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-[900] noise-overlay ${reduceMotion ? 'noise-overlay--static' : ''} ${className}`}
      style={{ opacity }}
    />
  );
}
