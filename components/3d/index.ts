/**
 * 3D Components Export Hub
 * Centralized exports for all 3D-related components, hooks, and utilities
 */

// Canvas components
export { Canvas3D } from './canvas/Canvas3D';
export { OptimizedCanvas } from './OptimizedCanvas';
export { Scene } from './canvas/Scene';

// Effects
export { Particles } from './effects/Particles';
export { PostProcessing } from './effects/PostProcessing';

// Hero components
export { 
  HeroEnvironment, 
  FloatingElements, 
  CameraRig, 
  HeroText3D, 
  ManorModel 
} from './hero';

// Hooks
export { useGPUTier } from './hooks/useGPUTier';
export type { GPUTier } from './hooks/useGPUTier';
export { useReducedMotion } from './hooks/useReducedMotion';
export { useSmoothScroll } from './hooks/useSmoothScroll';
export { useScrollProgress } from './hooks/useScrollProgress';

// Utils
export * from './utils/three-utils';
export { AssetPreloader } from './utils/AssetPreloader';
export { qualityPresets, getQualitySettings } from './utils/quality-settings';
export type { QualitySettings } from './utils/quality-settings';

// Test scene
export { TestScene } from './TestScene';
