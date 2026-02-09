'use client';


import {
  Bloom,
  BrightnessContrast,
  ChromaticAberration,
  EffectComposer,
  HueSaturation,
  Noise,
  Vignette,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useMemo } from 'react';
import { Vector2 } from 'three';
import { useGPUTier } from '../hooks/useGPUTier';

interface PostProcessingProps {
  /** Allows forcing the effects off (e.g., during debugging) */
  enabled?: boolean;
}

/**
 * Cinematic post-processing effects (GPU-tier aware)
 * - High tier: bloom + vignette + grain + subtle chromatic aberration + warm grading
 * - Medium tier: bloom + vignette only
 * - Low tier: disabled
 */
export function PostProcessing({ enabled = true }: PostProcessingProps) {
  const { tier } = useGPUTier();

  if (!enabled || tier === 'low') return null;

  const isHigh = tier === 'high';

  // Avoid allocating Vector2 on every render.
  const chromaticOffset = useMemo(() => new Vector2(0.00035, 0.00025), []);

  return (
    <EffectComposer multisampling={isHigh ? 4 : 0}>
      {/* Medium+ : brass/gold bloom */}
      <Bloom
        intensity={isHigh ? 0.55 : 0.4}
        luminanceThreshold={0.65}
        luminanceSmoothing={0.2}
        mipmapBlur={isHigh}
      />

      {/* Medium+ : cinematic vignette */}
      <Vignette
        offset={0.28}
        darkness={isHigh ? 0.45 : 0.5}
        blendFunction={BlendFunction.NORMAL}
      />

      {/* High only : warm, golden grading + tactile grain + edge separation */}
      {isHigh ? (
        <>
          {/* Slight warm push: reduce blues a touch, gentle saturation */}
          <HueSaturation hue={0.02} saturation={0.05} />
          <BrightnessContrast brightness={0.02} contrast={0.04} />

          {/* Very subtle chromatic aberration (edge only feel) */}
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={chromaticOffset}
            radialModulation
            modulationOffset={0.15}
          />

          {/* Film grain (luxury texture) */}
          <Noise opacity={0.02} blendFunction={BlendFunction.OVERLAY} />
        </>
      ) : (
        <></>
      )}
    </EffectComposer>
  );
}
