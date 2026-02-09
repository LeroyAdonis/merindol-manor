import { GPUTier } from '../hooks/useGPUTier';

/**
 * Quality settings interface for GPU tier-based optimization
 */
export interface QualitySettings {
  particleCount: number;
  shadowMapSize: number;
  postProcessing: boolean;
  antialias: boolean;
  pixelRatio: [number, number];
}

/**
 * Preset configurations for different GPU tiers
 * - High: Desktop with dedicated GPU, full quality
 * - Medium: Integrated graphics or older hardware, balanced
 * - Low: Mobile or low-end devices, performance priority
 */
export const qualityPresets: Record<GPUTier, QualitySettings> = {
  high: {
    particleCount: 1000,
    shadowMapSize: 2048,
    postProcessing: true,
    antialias: true,
    pixelRatio: [1, 2],
  },
  medium: {
    particleCount: 500,
    shadowMapSize: 1024,
    postProcessing: true,
    antialias: false,
    pixelRatio: [1, 1.5],
  },
  low: {
    particleCount: 200,
    shadowMapSize: 512,
    postProcessing: false,
    antialias: false,
    pixelRatio: [1, 1],
  },
};

/**
 * Get quality settings for a specific tier
 */
export function getQualitySettings(tier: GPUTier): QualitySettings {
  return qualityPresets[tier];
}
