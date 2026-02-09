'use client';

import { ReactNode } from 'react';
import { OptimizedCanvas } from '../OptimizedCanvas';

interface Canvas3DProps {
  children: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov: number };
  shadows?: boolean;
}

/**
 * Main 3D Canvas wrapper with SSR handling and performance optimizations
 * - Adapts DPR based on GPU tier for optimal performance
 * - Handles client-side only rendering
 * - Configures anti-aliasing based on device capabilities
 */
export function Canvas3D({
  children,
  className = '',
  camera = { position: [0, 0, 5], fov: 50 },
  shadows = false,
}: Canvas3DProps) {
  return (
    <OptimizedCanvas className={className} camera={camera} shadows={shadows}>
      {children}
    </OptimizedCanvas>
  );
}
