import * as THREE from 'three';

/**
 * Helper utilities for Three.js operations
 */

/**
 * Linear interpolation helper
 */
export function lerp(start: number, end: number, alpha: number): number {
  return start * (1 - alpha) + end * alpha;
}

/**
 * Clamp a value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Map a value from one range to another
 */
export function map(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

/**
 * Smooth step interpolation (cubic Hermite interpolation)
 */
export function smoothstep(min: number, max: number, value: number): number {
  const x = clamp((value - min) / (max - min), 0, 1);
  return x * x * (3 - 2 * x);
}

/**
 * Convert degrees to radians
 */
export function degToRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Convert radians to degrees
 */
export function radToDeg(radians: number): number {
  return radians * (180 / Math.PI);
}

/**
 * Create a responsive camera position based on viewport width
 */
export function getResponsiveCameraPosition(
  basePosition: [number, number, number],
  viewportWidth: number
): [number, number, number] {
  // Zoom out on mobile for better framing
  const scale = viewportWidth < 768 ? 1.3 : 1;
  return [
    basePosition[0] * scale,
    basePosition[1] * scale,
    basePosition[2] * scale,
  ];
}

/**
 * Dispose of Three.js resources to prevent memory leaks
 */
export function disposeObject(obj: THREE.Object3D) {
  if (!obj) return;
  
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      if (child.geometry) {
        child.geometry.dispose();
      }
      
      if (child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach((material) => disposeMaterial(material));
        } else {
          disposeMaterial(child.material);
        }
      }
    }
  });
}

/**
 * Dispose of a Three.js material and its textures
 */
function disposeMaterial(material: THREE.Material) {
  material.dispose();
  
  // Dispose textures
  Object.keys(material).forEach((prop) => {
    const value = (material as any)[prop];
    if (value && typeof value === 'object' && 'minFilter' in value) {
      value.dispose();
    }
  });
}
