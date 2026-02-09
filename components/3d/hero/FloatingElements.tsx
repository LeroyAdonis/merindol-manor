'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useGPUTier } from '../hooks/useGPUTier';

interface FloatingElementsProps {
  progress: number;
}

/**
 * Decorative 3D elements that float and respond to scroll
 * - Wine bottles (stylized, low-poly)
 * - Olive branches (simple curves with leaves)
 * - Brass geometric accents
 * - Positioned strategically along the camera path
 * - Appear/disappear based on scroll progress
 */
export function FloatingElements({ progress }: FloatingElementsProps) {
  const { tier } = useGPUTier();
  const groupRef = useRef<THREE.Group>(null);

  // Determine which elements should be visible based on progress and tier
  const visibility = useMemo(() => ({
    scene1: progress > 0 && progress < 0.25, // Aerial view elements
    scene2: progress > 0.15 && progress < 0.5, // Approach elements
    scene3: progress > 0.35 && progress < 0.7, // Entrance elements
    scene4: progress > 0.55 && progress < 0.9, // Interior elements
    scene5: progress > 0.75, // Room elements
  }), [progress]);

  // Opacity transitions for smooth fade in/out
  const getOpacity = (showStart: number, showEnd: number, fadeRange = 0.05) => {
    if (progress < showStart) return 0;
    if (progress < showStart + fadeRange) {
      return (progress - showStart) / fadeRange;
    }
    if (progress > showEnd) return 0;
    if (progress > showEnd - fadeRange) {
      return (showEnd - progress) / fadeRange;
    }
    return 1;
  };

  // Wine bottle component (stylized)
  const WineBottle = ({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) => (
    <group position={position} scale={scale}>
      {/* Bottle body */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 1.2, 8]} />
        <meshStandardMaterial 
          color="#2a2823" // Dark glass
          metalness={0.3}
          roughness={0.2}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Bottle neck */}
      <mesh position={[0, 0.75, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.15, 0.3, 8]} />
        <meshStandardMaterial 
          color="#2a2823"
          metalness={0.3}
          roughness={0.2}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Cork/cap */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.15, 8]} />
        <meshStandardMaterial 
          color="#c9a96e" // Manor brass
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>
      {/* Label accent */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.3, 8]} />
        <meshStandardMaterial 
          color="#faf8f5" // Cream
          metalness={0}
          roughness={1}
        />
      </mesh>
    </group>
  );

  // Olive branch component
  const OliveBranch = ({ position, rotation }: { position: [number, number, number]; rotation?: [number, number, number] }) => (
    <group position={position} rotation={rotation || [0, 0, 0]}>
      {/* Branch stem (curved tube) */}
      <mesh>
        <cylinderGeometry args={[0.02, 0.03, 2, 6]} />
        <meshStandardMaterial 
          color="#5c6b4f" // Manor olive
          roughness={0.8}
        />
      </mesh>
      {/* Leaves (simple spheroids) */}
      {[-0.7, -0.4, -0.1, 0.2, 0.5, 0.8].map((offset, i) => (
        <group key={i} position={[Math.sin(offset * 2) * 0.3, offset, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.08, 6, 4]} />
            <meshStandardMaterial 
              color="#5c6b4f"
              roughness={0.7}
            />
          </mesh>
          {/* Opposite side leaf */}
          <mesh position={[Math.sin(offset * 2 + Math.PI) * 0.3, 0, 0]} castShadow>
            <sphereGeometry args={[0.08, 6, 4]} />
            <meshStandardMaterial 
              color="#5c6b4f"
              roughness={0.7}
            />
          </mesh>
        </group>
      ))}
      {/* Olives (small spheres) */}
      {[-0.5, 0.1, 0.6].map((offset, i) => (
        <mesh 
          key={`olive-${i}`} 
          position={[Math.cos(offset * 3) * 0.35, offset, 0]}
          castShadow
        >
          <sphereGeometry args={[0.06, 6, 6]} />
          <meshStandardMaterial 
            color="#2b3126" // Dark olive
            roughness={0.6}
          />
        </mesh>
      ))}
    </group>
  );

  // Brass geometric accent
  const BrassAccent = ({ 
    position, 
    type = 'icosahedron' 
  }: { 
    position: [number, number, number]; 
    type?: 'icosahedron' | 'torus' | 'octahedron' 
  }) => {
    const geometry = useMemo(() => {
      switch (type) {
        case 'torus':
          return <torusGeometry args={[0.3, 0.1, 8, 12]} />;
        case 'octahedron':
          return <octahedronGeometry args={[0.4]} />;
        default:
          return <icosahedronGeometry args={[0.4]} />;
      }
    }, [type]);

    return (
      <mesh position={position} castShadow>
        {geometry}
        <meshStandardMaterial 
          color="#c9a96e" // Manor brass
          metalness={0.9}
          roughness={0.2}
          emissive="#c9a96e"
          emissiveIntensity={0.1}
        />
      </mesh>
    );
  };

  // Animate group rotation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  // Skip decorative elements on low-tier devices
  if (tier === 'low') {
    return null;
  }

  return (
    <group ref={groupRef}>
      {/* Scene 1: Aerial View - Floating brass accents */}
      {visibility.scene1 && (
        <group>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <BrassAccent 
              position={[-20, 40, 20]} 
              type="icosahedron" 
            />
          </Float>
          <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
            <BrassAccent 
              position={[25, 45, 10]} 
              type="octahedron" 
            />
          </Float>
        </group>
      )}

      {/* Scene 2: Approach - Wine bottles and olive branches */}
      {visibility.scene2 && (
        <group>
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <WineBottle position={[-10, 8, 30]} scale={0.8} />
          </Float>
          <Float speed={2} rotationIntensity={0.3} floatIntensity={0.6}>
            <OliveBranch 
              position={[12, 10, 25]} 
              rotation={[0, 0, Math.PI / 4]} 
            />
          </Float>
          {tier === 'high' && (
            <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.7}>
              <WineBottle position={[15, 12, 35]} scale={0.6} />
            </Float>
          )}
        </group>
      )}

      {/* Scene 3: Entrance - Brass geometric shapes */}
      {visibility.scene3 && (
        <group>
          <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.4}>
            <BrassAccent 
              position={[-8, 5, 10]} 
              type="torus" 
            />
          </Float>
          <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.5}>
            <OliveBranch 
              position={[10, 4, 8]} 
              rotation={[0, Math.PI / 6, -Math.PI / 6]} 
            />
          </Float>
        </group>
      )}

      {/* Scene 4: Interior - Elegant wine bottles */}
      {visibility.scene4 && (
        <group>
          <Float speed={1} rotationIntensity={0.15} floatIntensity={0.3}>
            <WineBottle position={[-5, 3, 3]} scale={0.5} />
          </Float>
          {tier === 'high' && (
            <>
              <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.35}>
                <BrassAccent 
                  position={[6, 3.5, 2]} 
                  type="icosahedron" 
                />
              </Float>
              <Float speed={0.9} rotationIntensity={0.1} floatIntensity={0.25}>
                <OliveBranch 
                  position={[-6, 2.5, 4]} 
                  rotation={[Math.PI / 4, 0, 0]} 
                />
              </Float>
            </>
          )}
        </group>
      )}

      {/* Scene 5: Room - Subtle brass accents */}
      {visibility.scene5 && (
        <group>
          <Float speed={0.8} rotationIntensity={0.1} floatIntensity={0.2}>
            <BrassAccent 
              position={[-3, 2, -1]} 
              type="octahedron" 
            />
          </Float>
          <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.25}>
            <BrassAccent 
              position={[4, 2.5, -0.5]} 
              type="torus" 
            />
          </Float>
        </group>
      )}
    </group>
  );
}
