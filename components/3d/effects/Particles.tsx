'use client';

import { useEffect, useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGPUTier } from '../hooks/useGPUTier';
import { qualityPresets } from '../utils/quality-settings';

interface ParticlesProps {
  count?: number;
  color?: string;
  size?: number;
  spread?: number;
}

/**
 * Floating particle system for atmospheric depth
 * - GPU-tier based particle count optimization
 * - Subtle organic movement using sine/cosine waves
 * - Optimized with depthWrite disabled for transparency performance
 */
export function Particles({ 
  count: propCount, 
  color = '#c9a96e', 
  size = 0.02,
  spread = 10 
}: ParticlesProps) {
  const { tier } = useGPUTier();
  const count = propCount ?? qualityPresets[tier].particleCount;
  const pointsRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
      speeds[i] = 0.1 + Math.random() * 0.2;
    }
    
    return { positions, speeds };
  }, [count, spread]);
  
  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;

    const attr = points.geometry.attributes.position;
    const positions = attr.array as Float32Array;
    const time = state.clock.elapsedTime;

    // Very small per-frame drift for a "breathing" feel.
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3 + 1] += Math.sin(time * particles.speeds[i]) * 0.001;
      positions[i3] += Math.cos(time * particles.speeds[i] * 0.5) * 0.0005;
    }

    attr.needsUpdate = true;
  });
  
  // Clean up geometry/material explicitly on unmount.
  useEffect(() => {
    return () => {
      const points = pointsRef.current;
      if (!points) return;
      points.geometry?.dispose?.();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (points.material as any)?.dispose?.();
    };
  }, []);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
          args={[particles.positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
