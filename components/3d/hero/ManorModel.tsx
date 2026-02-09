'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGPUTier } from '../hooks/useGPUTier';

interface ManorModelProps {
  progress: number;
}

/**
 * Stylized representation of Merindol Manor using basic geometries
 * - Cape Dutch architectural elements
 * - Main building with gable
 * - Windows, doors, and details
 * - Garden elements (bushes, trees)
 * - Reveals progressively as camera approaches
 */
export function ManorModel({ progress }: ManorModelProps) {
  const { tier } = useGPUTier();
  const groupRef = useRef<THREE.Group>(null);
  
  // Manor colors from brand palette
  const colors = useMemo(() => ({
    walls: '#faf8f5', // Manor stone cream
    roof: '#3d4734', // Dark slate (manor olive)
    windows: '#2a2823', // Charcoal
    door: '#c9a96e', // Manor brass
    trim: '#d4a574', // Brass accent
    bushes: '#5c6b4f', // Manor olive
    ground: '#e8e3db', // Manor stone
  }), []);

  // Opacity based on camera distance (reveal effect)
  const opacity = useMemo(() => {
    if (progress < 0.15) return progress / 0.15; // Fade in
    return 1;
  }, [progress]);

  // Scale effect - manor grows as we approach
  const scale = useMemo(() => {
    return Math.min(1, 0.5 + progress * 0.5);
  }, [progress]);

  // Subtle floating animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  // Cape Dutch gable shape (custom geometry)
  const gableShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(3, 0);
    shape.lineTo(3, 2);
    shape.quadraticCurveTo(2.5, 3, 1.5, 3.2);
    shape.quadraticCurveTo(0.5, 3, 0, 2);
    shape.lineTo(0, 0);
    return shape;
  }, []);

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={scale}>
      {/* Main Building Body */}
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 5, 6]} />
        <meshStandardMaterial 
          color={colors.walls}
          roughness={0.8}
          metalness={0.1}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 5.5, 0]} rotation={[0, 0, 0]} castShadow>
        <coneGeometry args={[5.5, 2, 4]} />
        <meshStandardMaterial 
          color={colors.roof}
          roughness={0.9}
          metalness={0.1}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Cape Dutch Gable (front) */}
      <mesh position={[0, 4, 3.1]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <extrudeGeometry 
          args={[
            gableShape, 
            { 
              depth: 0.3, 
              bevelEnabled: false 
            }
          ]} 
        />
        <meshStandardMaterial 
          color={colors.walls}
          roughness={0.7}
          metalness={0.2}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Gable decorative trim */}
      <mesh position={[1.5, 5.5, 3.15]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.4, 8]} />
        <meshStandardMaterial 
          color={colors.trim}
          metalness={0.8}
          roughness={0.3}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Front Door (brass accent) */}
      <mesh position={[0, 1.2, 3.05]} castShadow>
        <boxGeometry args={[1.2, 2.4, 0.2]} />
        <meshStandardMaterial 
          color={colors.door}
          roughness={0.4}
          metalness={0.7}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Door handle */}
      <mesh position={[0.4, 1.2, 3.2]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial 
          color={colors.trim}
          metalness={0.9}
          roughness={0.2}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Windows - Front facade */}
      {/* Left window */}
      <mesh position={[-2, 2.5, 3.05]} castShadow>
        <boxGeometry args={[1, 1.5, 0.15]} />
        <meshStandardMaterial 
          color={colors.windows}
          roughness={0.1}
          metalness={0.3}
          transparent
          opacity={opacity * 0.8}
        />
      </mesh>
      {/* Right window */}
      <mesh position={[2, 2.5, 3.05]} castShadow>
        <boxGeometry args={[1, 1.5, 0.15]} />
        <meshStandardMaterial 
          color={colors.windows}
          roughness={0.1}
          metalness={0.3}
          transparent
          opacity={opacity * 0.8}
        />
      </mesh>

      {/* Upper windows */}
      <mesh position={[-1.5, 4, 3.05]}>
        <boxGeometry args={[0.8, 1, 0.15]} />
        <meshStandardMaterial 
          color={colors.windows}
          roughness={0.1}
          metalness={0.3}
          transparent
          opacity={opacity * 0.8}
        />
      </mesh>
      <mesh position={[1.5, 4, 3.05]}>
        <boxGeometry args={[0.8, 1, 0.15]} />
        <meshStandardMaterial 
          color={colors.windows}
          roughness={0.1}
          metalness={0.3}
          transparent
          opacity={opacity * 0.8}
        />
      </mesh>

      {/* Side windows (only on high tier) */}
      {tier !== 'low' && (
        <>
          <mesh position={[4.05, 2.5, 0]}>
            <boxGeometry args={[0.15, 1.5, 1]} />
            <meshStandardMaterial 
              color={colors.windows}
              roughness={0.1}
              metalness={0.3}
              transparent
              opacity={opacity * 0.8}
            />
          </mesh>
          <mesh position={[-4.05, 2.5, 0]}>
            <boxGeometry args={[0.15, 1.5, 1]} />
            <meshStandardMaterial 
              color={colors.windows}
              roughness={0.1}
              metalness={0.3}
              transparent
              opacity={opacity * 0.8}
            />
          </mesh>
        </>
      )}

      {/* Chimney */}
      <mesh position={[2.5, 6.5, -1]} castShadow>
        <cylinderGeometry args={[0.4, 0.5, 2, 8]} />
        <meshStandardMaterial 
          color={colors.roof}
          roughness={0.9}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Garden elements - Bushes */}
      {tier !== 'low' && (
        <>
          {/* Front left bush */}
          <mesh position={[-5, 0.5, 4]} castShadow>
            <sphereGeometry args={[0.8, 8, 8]} />
            <meshStandardMaterial 
              color={colors.bushes}
              roughness={0.9}
              transparent
              opacity={opacity}
            />
          </mesh>
          
          {/* Front right bush */}
          <mesh position={[5, 0.5, 4]} castShadow>
            <sphereGeometry args={[0.8, 8, 8]} />
            <meshStandardMaterial 
              color={colors.bushes}
              roughness={0.9}
              transparent
              opacity={opacity}
            />
          </mesh>

          {/* Side bushes */}
          <mesh position={[-6, 0.6, 1]} castShadow>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial 
              color={colors.bushes}
              roughness={0.9}
              transparent
              opacity={opacity}
            />
          </mesh>
          <mesh position={[6, 0.6, 1]} castShadow>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial 
              color={colors.bushes}
              roughness={0.9}
              transparent
              opacity={opacity}
            />
          </mesh>
        </>
      )}

      {/* Simple tree (cypress style) - only on high tier */}
      {tier === 'high' && (
        <group position={[-8, 0, 2]}>
          {/* Trunk */}
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.3, 3, 8]} />
            <meshStandardMaterial 
              color="#6e6154"
              roughness={0.9}
              transparent
              opacity={opacity}
            />
          </mesh>
          {/* Foliage */}
          <mesh position={[0, 3.5, 0]} castShadow>
            <coneGeometry args={[1, 3, 8]} />
            <meshStandardMaterial 
              color={colors.bushes}
              roughness={0.9}
              transparent
              opacity={opacity}
            />
          </mesh>
        </group>
      )}

      {/* Foundation/steps */}
      <mesh position={[0, 0.2, 4]} castShadow receiveShadow>
        <boxGeometry args={[3, 0.4, 1]} />
        <meshStandardMaterial 
          color={colors.ground}
          roughness={0.8}
          transparent
          opacity={opacity}
        />
      </mesh>

      {/* Decorative base trim */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[8.5, 0.3, 6.5]} />
        <meshStandardMaterial 
          color={colors.trim}
          roughness={0.5}
          metalness={0.3}
          transparent
          opacity={opacity * 0.7}
        />
      </mesh>
    </group>
  );
}
