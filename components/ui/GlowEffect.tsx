'use client';

import { PropsWithChildren } from 'react';

export interface GlowEffectProps extends PropsWithChildren {
  /**
   * Intensity multiplier. Keep subtle; defaults tuned for "brass" CTAs.
   */
  intensity?: 'subtle' | 'medium';
  className?: string;
}

/**
 * CSS-based glow for brass/gold highlights.
 * Intended for CTAs and select luxury accents.
 */
export function GlowEffect({ children, intensity = 'subtle', className = '' }: GlowEffectProps) {
  const intensityClass = intensity === 'medium' ? 'glow glow--medium' : 'glow';

  return <span className={`${intensityClass} ${className}`}>{children}</span>;
}
