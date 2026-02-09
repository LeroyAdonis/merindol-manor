'use client';

import { useEffect, useMemo, useState } from 'react';
import { useProgress, useGLTF, useTexture } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

export interface LoadingScreenProps {
  /**
   * When true, the overlay will be allowed to fade out after assets reach 100%.
   * Set to false if you want to keep it visible (e.g., for debugging).
   */
  enabled?: boolean;
  /**
   * Optional list of assets to eagerly preload. Useful for hero-critical 3D assets.
   *
   * Supported types:
   * - .glb / .gltf via drei/useGLTF.preload
   * - images (png/jpg/webp/avif/svg) via drei/useTexture.preload
   */
  preload?: string[];
  /**
   * Called once the loader has fully faded out.
   */
  onFinished?: () => void;
  /**
   * Extra className for the overlay container.
   */
  className?: string;
}

function safePreload(preload?: string[]) {
  if (!preload?.length) return;

  // Preload is safe to call on the client; these helpers are no-ops if the asset fails.
  for (const url of preload) {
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
 * Elegant global loading overlay.
 * - Uses drei's `useProgress()` to reflect R3F suspense asset progress.
 * - Includes subtle brand-forward motion + luxury gradient.
 * - Gracefully fades out when progress hits 100%.
 */
export function LoadingScreen({
  enabled = true,
  preload,
  onFinished,
  className = '',
}: LoadingScreenProps) {
  const { progress, active } = useProgress();
  const [visible, setVisible] = useState(true);

  // Kick off preloading once on mount.
  useEffect(() => {
    safePreload(preload);
  }, [preload]);

  // Smooth progress and ensure the overlay stays briefly after 100% for elegance.
  const roundedProgress = useMemo(() => Math.min(100, Math.max(0, Math.round(progress))), [progress]);

  useEffect(() => {
    if (!enabled) return;

    // When not active AND at 100, fade out.
    if (!active && roundedProgress >= 100) {
      const t = window.setTimeout(() => setVisible(false), 450);
      return () => window.clearTimeout(t);
    }

    setVisible(true);
  }, [active, enabled, roundedProgress]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        onFinished?.();
      }}
    >
      {enabled && visible && (
        <motion.div
          className={`fixed inset-0 z-[1000] flex items-center justify-center bg-manor-stone-900 ${className}`}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          aria-label="Loading"
          role="status"
        >
          {/* Warm luxury gradient + vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-manor-brass/10 via-transparent to-manor-stone-900" />
          <div className="absolute inset-0 loading-vignette" />

          {/* Animated grain overlay */}
          <div className="absolute inset-0 loading-grain pointer-events-none" />

          <div className="relative w-full max-w-sm px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="text-manor-brass text-xs tracking-[0.35em] uppercase">Merindol Manor</p>
              <h1 className="mt-3 font-display text-4xl text-white">A Heritage Escape</h1>
            </motion.div>

            <motion.div
              className="mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-manor-brass/70 via-manor-brass to-manor-terra/70"
                  initial={{ width: '0%' }}
                  animate={{ width: `${roundedProgress}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 22 }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-xs tracking-widest uppercase text-white/60">
                <span>{active ? 'Preparing scene' : 'Finalizing'}</span>
                <span className="tabular-nums">{roundedProgress}%</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
