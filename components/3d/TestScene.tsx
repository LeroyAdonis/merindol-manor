'use client';

import { Canvas3D } from './canvas/Canvas3D';
import { Scene } from './canvas/Scene';
import { Particles } from './effects/Particles';
import { Float } from '@react-three/drei';

/**
 * Test scene to verify 3D infrastructure is working correctly
 * - Floating golden cube with luxury materials
 * - Atmospheric particles
 * - Proper lighting and shadows
 */
export function TestScene() {
  return (
    <div className="w-full h-screen bg-manor-stone-900">
      <Canvas3D camera={{ position: [0, 0, 8], fov: 45 }}>
        <Scene>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh>
              <boxGeometry args={[2, 2, 2]} />
              <meshStandardMaterial color="#c9a96e" metalness={0.8} roughness={0.2} />
            </mesh>
          </Float>
          <Particles count={500} color="#c9a96e" />
        </Scene>
      </Canvas3D>
    </div>
  );
}
