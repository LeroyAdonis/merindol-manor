'use client';

import { useRef, useMemo } from 'react';
import { Text, Float } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGPUTier } from '../hooks/useGPUTier';

interface HeroText3DProps {
  progress: number;
}

/**
 * 3D typography that appears during scroll journey
 * - Text content synchronized with camera scenes
 * - Smooth fade in/out transitions
 * - Subtle floating animation
 * - Positioned relative to camera path
 */

interface TextContent {
  text: string;
  subtext: string;
  showAt: number;
  hideAt: number;
  position: [number, number, number];
}

// Text content for each scene
const sceneTexts: TextContent[] = [
  { 
    text: 'Welcome to', 
    subtext: 'Merindol Manor', 
    showAt: 0.05, 
    hideAt: 0.18,
    position: [0, 30, 60]
  },
  { 
    text: 'Where Heritage', 
    subtext: 'Meets Hospitality', 
    showAt: 0.22, 
    hideAt: 0.38,
    position: [0, 8, 35]
  },
  { 
    text: 'A 19th Century', 
    subtext: 'Cape Dutch Estate', 
    showAt: 0.42, 
    hideAt: 0.58,
    position: [0, 4, 10]
  },
  { 
    text: 'Your Private', 
    subtext: 'Retreat Awaits', 
    showAt: 0.62, 
    hideAt: 0.78,
    position: [0, 3, 2]
  },
];

export function HeroText3D({ progress }: HeroText3DProps) {
  const { tier } = useGPUTier();

  // Calculate opacity with smooth fade transitions
  const getOpacity = (showAt: number, hideAt: number, fadeRange = 0.03): number => {
    if (progress < showAt) return 0;
    if (progress < showAt + fadeRange) {
      // Fade in
      return (progress - showAt) / fadeRange;
    }
    if (progress > hideAt) return 0;
    if (progress > hideAt - fadeRange) {
      // Fade out
      return (hideAt - progress) / fadeRange;
    }
    return 1;
  };

  // Skip 3D text on low-tier devices for performance
  if (tier === 'low') {
    return null;
  }

  return (
    <group>
      {sceneTexts.map((scene, index) => {
        const opacity = getOpacity(scene.showAt, scene.hideAt);
        
        // Only render if visible
        if (opacity <= 0) return null;

        return (
          <Float 
            key={index}
            speed={1.5}
            rotationIntensity={0.1}
            floatIntensity={0.3}
          >
            <group position={scene.position}>
              {/* Main heading text */}
              <Text
                position={[0, 0.5, 0]}
                fontSize={1.2}
                color="#c9a96e" // Manor brass
                anchorX="center"
                anchorY="middle"
                font="/fonts/inter-var.woff2"
                letterSpacing={0.05}
                outlineWidth={tier === 'high' ? 0.02 : 0}
                outlineColor="#2a2823"
              >
                {scene.text}
                <meshStandardMaterial 
                  transparent 
                  opacity={opacity}
                  metalness={0.5}
                  roughness={0.5}
                />
              </Text>

              {/* Subtext */}
              <Text
                position={[0, -0.3, 0]}
                fontSize={1.8}
                color="#faf8f5" // Manor stone cream
                anchorX="center"
                anchorY="middle"
                font="/fonts/inter-var.woff2"
                letterSpacing={0.02}
                outlineWidth={tier === 'high' ? 0.03 : 0}
                outlineColor="#2a2823"
                fontWeight={600}
              >
                {scene.subtext}
                <meshStandardMaterial 
                  transparent 
                  opacity={opacity}
                  emissive="#faf8f5"
                  emissiveIntensity={0.2 * opacity}
                />
              </Text>

              {/* Decorative underline */}
              <mesh position={[0, -1, 0]}>
                <boxGeometry args={[3, 0.02, 0.02]} />
                <meshStandardMaterial 
                  color="#c9a96e"
                  transparent
                  opacity={opacity * 0.8}
                  metalness={0.8}
                  roughness={0.2}
                />
              </mesh>
            </group>
          </Float>
        );
      })}
    </group>
  );
}
