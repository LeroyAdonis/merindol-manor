'use client';

import { useMemo } from 'react';
import { Canvas3D } from '../canvas/Canvas3D';
import { Scene } from '../canvas/Scene';
import { Particles } from '../effects/Particles';
import { PostProcessing } from '../effects/PostProcessing';
import { useGPUTier } from '../hooks/useGPUTier';
import { AssetPreloader } from '../utils/AssetPreloader';

interface HeroSceneProps {
  progress: number;
}

/**
 * Main Hero Scene Component
 * - Composes all 3D elements for the cinematic scroll experience
 * - Progress prop (0-1) drives camera and animation states
 * - Adapts quality based on GPU tier detection
 * - Lazy loads expensive components for better initial load
 */
export function HeroScene({ progress }: HeroSceneProps) {
  const { tier } = useGPUTier();

  // Keep this list conservative: add real .glb/.hdr paths when available.
  // It still helps because drei caches any textures/models loaded via Suspense.
  const criticalAssets = useMemo(() => {
    return [
      // Example placeholders (safe no-op if they don't exist):
      // '/models/manor.glb',
      // '/textures/manor_albedo.webp',
    ];
  }, []);

  return (
    <Canvas3D 
      camera={{ position: [0, 50, 100], fov: 45 }}
      className="absolute inset-0"
    >
      <AssetPreloader assets={criticalAssets} blockRenderUntilReady={false}>
        <Scene environment="sunset">
          {/* Camera rig will be created in Wave 2 Task 3 */}
          {/* <CameraRig progress={progress} /> */}

          {/* Environment (lighting, sky, fog) - Wave 2 Task 3 */}
          {/* <HeroEnvironment progress={progress} /> */}

          {/* Manor 3D model - Wave 2 Task 3 */}
          {/* <ManorModel progress={progress} /> */}

          {/* Floating decorative elements - Wave 2 Task 3 */}
          {/* <FloatingElements progress={progress} /> */}

          {/* 3D text elements - Wave 2 Task 3 */}
          {/* <HeroText3D progress={progress} /> */}

          {/* Particle effects - only on medium+ devices */}
          {tier !== 'low' && (
            <Particles count={tier === 'high' ? 800 : 400} color="#c9a96e" spread={50} />
          )}

          {/* Temporary indicator to visualize progress during development */}
          <ProgressIndicator progress={progress} />
        </Scene>

        {/* Post-processing (GPU-tier aware): high=full, medium=bloom+vignette, low=off */}
        <PostProcessing enabled />
      </AssetPreloader>
    </Canvas3D>
  );
}

/**
 * Temporary visual indicator for scroll progress
 * Remove this once actual 3D elements are in place
 */
function ProgressIndicator({ progress }: { progress: number }) {
  return (
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[10 * (1 + progress * 2), 10 * (1 + progress * 2), 10 * (1 + progress * 2)]} />
      <meshStandardMaterial 
        color="#c9a96e" 
        emissive="#c9a96e" 
        emissiveIntensity={progress} 
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}
