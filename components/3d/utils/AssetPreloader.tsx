'use client';

import { PropsWithChildren, ReactNode, useEffect, useMemo, useState } from 'react';
import { useProgress, useGLTF, useTexture } from '@react-three/drei';

export interface AssetPreloaderProps extends PropsWithChildren {
  /**
   * Asset URLs to preload before rendering children.
   *
   * Supported types:
   * - .glb / .gltf via drei/useGLTF.preload
   * - images (png/jpg/jpeg/webp/avif/svg) via drei/useTexture.preload (if available)
   */
  assets?: string[];
  /**
   * Optional fallback UI while assets are loading.
   * If omitted, a minimal inline progress indicator is rendered.
   */
  fallback?: ReactNode;
  /**
   * When true, children will not render until the loader reports 100% and is inactive.
   * Defaults to true.
   */
  blockRenderUntilReady?: boolean;
  /**
   * Called once assets are fully ready.
   */
  onReady?: () => void;
}

function safePreloadAssets(assets?: string[]) {
  if (!assets?.length) return;

  for (const url of assets) {
    const lower = url.toLowerCase();

    if (lower.endsWith('.glb') || lower.endsWith('.gltf')) {
      useGLTF.preload(url);
      continue;
    }

    if (/(\.png|\.jpg|\.jpeg|\.webp|\.avif|\.svg)$/.test(lower)) {
      // `useTexture.preload` exists on recent drei versions.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (useTexture as any).preload?.(url);
    }
  }
}

/**
 * AssetPreloader
 * - Preloads critical 3D assets in the background
 * - Exposes loading progress via drei's `useProgress()` (shared Suspense loader)
 * - Optionally blocks rendering children until assets are fully ready
 */
export function AssetPreloader({
  assets,
  fallback,
  blockRenderUntilReady = true,
  onReady,
  children,
}: AssetPreloaderProps) {
  const { progress, active } = useProgress();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    safePreloadAssets(assets);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assets?.join('|')]);

  const roundedProgress = useMemo(
    () => Math.min(100, Math.max(0, Math.round(progress))),
    [progress]
  );

  useEffect(() => {
    if (ready) return;

    // When not active AND at 100, consider the scene ready.
    if (!active && roundedProgress >= 100) {
      setReady(true);
      onReady?.();
    }
  }, [active, onReady, ready, roundedProgress]);

  if (blockRenderUntilReady && !ready) {
    // Return null for THREE.js canvas - loading UI should be handled outside Canvas
    return fallback ? <>{fallback}</> : null;
  }

  return <>{children}</>;
}
