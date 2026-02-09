'use client';

import { Canvas, type RootState } from '@react-three/fiber';
import { AdaptiveDpr, AdaptiveEvents, Preload } from '@react-three/drei';
import React, { ReactNode, Suspense, useCallback, useEffect, useMemo, useRef } from 'react';
import type * as THREE from 'three';
import { useGPUTier } from './hooks/useGPUTier';

export interface OptimizedCanvasProps {
  children: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov: number };
  shadows?: boolean;
  /**
   * When false, the canvas uses `frameloop="demand"` to avoid unnecessary frames.
   * Set to true for scenes that continuously animate.
   */
  animate?: boolean;
  /**
   * Optional explicit DPR override.
   */
  dpr?: number | [number, number];
}

function disposeRenderer(renderer: THREE.WebGLRenderer | null) {
  if (!renderer) return;

  try {
    // Dispose internals.
    renderer.renderLists?.dispose?.();
    renderer.dispose();

    // Aggressively release the WebGL context (helps route transitions / memory).
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (renderer as any).forceContextLoss?.();
  } catch {
    // Best-effort cleanup. Avoid throwing during unmount.
  }
}

/**
 * OptimizedCanvas
 * - GPU-tier aware DPR + antialiasing
 * - Optional `frameloop="demand"` when not animating
 * - Aggressive WebGL cleanup on unmount to prevent leaks on route changes
 */
export function OptimizedCanvas({
  children,
  className = '',
  camera = { position: [0, 0, 5], fov: 50 },
  shadows = false,
  animate = true,
  dpr: dprOverride,
}: OptimizedCanvasProps) {
  const { tier, dpr: tierDpr } = useGPUTier();
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  const dpr = dprOverride ?? tierDpr;

  const frameloop = animate ? 'always' : 'demand';

  const glOptions = useMemo(
    () => ({
      antialias: tier === 'high',
      alpha: true,
      powerPreference: 'high-performance' as const,
    }),
    [tier]
  );

  const handleCreated = useCallback((state: RootState) => {
    rendererRef.current = state.gl;

    // Reasonable defaults to improve perf / stability.
    state.gl.setPixelRatio(
      Array.isArray(dpr) ? Math.min(window.devicePixelRatio || 1, dpr[1]) : (dpr as number)
    );
  }, [dpr]);

  useEffect(() => {
    return () => {
      disposeRenderer(rendererRef.current);
      rendererRef.current = null;
    };
  }, []);

  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={camera}
        dpr={dpr}
        shadows={shadows}
        gl={glOptions}
        frameloop={frameloop}
        onCreated={handleCreated}
      >
        <Suspense fallback={null}>
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />
          {children}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
