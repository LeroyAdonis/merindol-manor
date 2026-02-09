'use client';

import { Environment, ContactShadows } from '@react-three/drei';
import { useGPUTier } from '../hooks/useGPUTier';

interface SceneProps {
  children: React.ReactNode;
  environment?: 'sunset' | 'dawn' | 'night' | 'warehouse' | 'forest' | 'apartment' | 'studio' | 'city' | 'park' | 'lobby';
}

/**
 * Base 3D scene with optimized lighting and environment setup
 * - Three-point lighting system (key, fill, ambient)
 * - GPU-tier based quality scaling for shadows and environment maps
 * - Warm, luxurious color palette matching Merindol Manor aesthetic
 */
export function Scene({ children, environment = 'sunset' }: SceneProps) {
  const { tier } = useGPUTier();
  
  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={0.4} />
      
      {/* Key light - warm golden hour */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.5}
        color="#f5e6d3"
        castShadow={tier === 'high'}
      />
      
      {/* Fill light */}
      <directionalLight
        position={[-5, 5, -5]}
        intensity={0.3}
        color="#e8d5c4"
      />
      
      {/* Environment map for reflections */}
      {tier !== 'low' && (
        <Environment preset={environment} />
      )}
      
      {/* Contact shadows for grounding */}
      {tier === 'high' && (
        <ContactShadows
          position={[0, -0.5, 0]}
          opacity={0.4}
          scale={10}
          blur={2}
          far={4}
        />
      )}
      
      {children}
    </>
  );
}
