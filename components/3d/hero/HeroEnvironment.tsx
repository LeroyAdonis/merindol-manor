'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGPUTier } from '../hooks/useGPUTier';

interface HeroEnvironmentProps {
  progress: number; // 0-1 scroll progress
}

/**
 * Ambient 3D environment with dynamic lighting and atmosphere
 * - Gradient sky dome that transitions through time of day
 * - Distant mountain silhouettes for depth
 * - Ground plane with subtle texture
 * - Atmospheric fog that changes with scroll
 * - Warm directional lighting that shifts through scenes
 */
export function HeroEnvironment({ progress }: HeroEnvironmentProps) {
  const { tier } = useGPUTier();
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const skyRef = useRef<THREE.Mesh>(null);
  
  // Color palette for time transitions
  const colors = useMemo(() => ({
    dawn: {
      sky: new THREE.Color('#ffd1a9'), // Soft peach
      horizon: new THREE.Color('#ffb088'), // Warm orange
      fog: new THREE.Color('#ffd9c4'), // Light peach
    },
    day: {
      sky: new THREE.Color('#ffefd5'), // Warm cream
      horizon: new THREE.Color('#ffd9a9'), // Golden
      fog: new THREE.Color('#faf8f5'), // Manor stone
    },
    golden: {
      sky: new THREE.Color('#ffb366'), // Deep golden
      horizon: new THREE.Color('#ff8844'), // Burnt orange
      fog: new THREE.Color('#ffcc99'), // Warm mist
    },
    dusk: {
      sky: new THREE.Color('#d4a574'), // Manor brass
      horizon: new THREE.Color('#c97a63'), // Manor terra
      fog: new THREE.Color('#e8cfb8'), // Dusky haze
    },
  }), []);

  // Smooth interpolation between color stops
  const lerpColor = (color1: THREE.Color, color2: THREE.Color, t: number) => {
    return new THREE.Color().lerpColors(color1, color2, t);
  };

  // Get interpolated colors based on progress
  const getCurrentColors = useMemo(() => {
    if (progress < 0.2) {
      // Dawn → Day (0-0.2)
      const t = progress / 0.2;
      return {
        sky: lerpColor(colors.dawn.sky, colors.day.sky, t),
        horizon: lerpColor(colors.dawn.horizon, colors.day.horizon, t),
        fog: lerpColor(colors.dawn.fog, colors.day.fog, t),
      };
    } else if (progress < 0.6) {
      // Day → Golden Hour (0.2-0.6)
      const t = (progress - 0.2) / 0.4;
      return {
        sky: lerpColor(colors.day.sky, colors.golden.sky, t),
        horizon: lerpColor(colors.day.horizon, colors.golden.horizon, t),
        fog: lerpColor(colors.day.fog, colors.golden.fog, t),
      };
    } else {
      // Golden Hour → Dusk (0.6-1.0)
      const t = (progress - 0.6) / 0.4;
      return {
        sky: lerpColor(colors.golden.sky, colors.dusk.sky, t),
        horizon: lerpColor(colors.golden.horizon, colors.dusk.horizon, t),
        fog: lerpColor(colors.golden.fog, colors.dusk.fog, t),
      };
    }
  }, [progress, colors]);

  // Create gradient sky dome geometry
  const skyGeometry = useMemo(() => {
    const geometry = new THREE.SphereGeometry(500, 32, 32);
    const positionAttribute = geometry.getAttribute('position');
    const colors = new Float32Array(positionAttribute.count * 3);
    
    for (let i = 0; i < positionAttribute.count; i++) {
      const y = positionAttribute.getY(i);
      const normalized = (y + 500) / 1000; // 0 at bottom, 1 at top
      
      colors[i * 3] = normalized; // Store height for shader
      colors[i * 3 + 1] = normalized;
      colors[i * 3 + 2] = normalized;
    }
    
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, []);

  // Update lighting and fog based on progress
  useFrame(() => {
    if (lightRef.current) {
      // Sun position moves from east to west
      const sunAngle = progress * Math.PI; // 0 to PI
      lightRef.current.position.x = Math.sin(sunAngle) * 100;
      lightRef.current.position.y = Math.cos(sunAngle) * 50 + 50;
      lightRef.current.position.z = Math.cos(sunAngle) * 50;
      
      // Light intensity increases mid-day, decreases at dawn/dusk
      const intensity = 0.5 + Math.sin(progress * Math.PI) * 0.5; // 0.5 to 1.0
      lightRef.current.intensity = intensity;
      
      // Light color warms up through the day
      lightRef.current.color.copy(getCurrentColors.horizon);
    }

    // Update sky dome colors
    if (skyRef.current) {
      const material = skyRef.current.material as THREE.ShaderMaterial;
      material.uniforms.topColor.value.copy(getCurrentColors.sky);
      material.uniforms.bottomColor.value.copy(getCurrentColors.horizon);
    }
  });

  // Sky dome shader material for smooth gradient
  const skyMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        topColor: { value: getCurrentColors.sky },
        bottomColor: { value: getCurrentColors.horizon },
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPosition;
        
        void main() {
          float h = normalize(vWorldPosition).y;
          float t = max(0.0, h);
          gl_FragColor = vec4(mix(bottomColor, topColor, t), 1.0);
        }
      `,
      side: THREE.BackSide,
    });
  }, []);

  // Mountain silhouettes for distant backdrop
  const mountains = useMemo(() => {
    const peaks = [];
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 80;
      const height = 20 + Math.random() * 30;
      const width = 40 + Math.random() * 20;
      peaks.push({ x, height, width });
    }
    return peaks;
  }, []);

  // Fog density changes with progress
  const fogDensity = useMemo(() => {
    // More fog at dawn/dusk, less during day
    if (progress < 0.2) return 0.015; // Dawn - misty
    if (progress < 0.6) return 0.005; // Day - clear
    return 0.012; // Dusk - atmospheric
  }, [progress]);

  return (
    <group>
      {/* Sky Dome with gradient */}
      <mesh ref={skyRef} geometry={skyGeometry} material={skyMaterial} />

      {/* Fog */}
      <fog 
        attach="fog" 
        args={[getCurrentColors.fog, 50, tier === 'low' ? 150 : 200]} 
      />

      {/* Ambient Light - soft fill */}
      <ambientLight intensity={0.3} color={getCurrentColors.fog} />

      {/* Directional Sun Light */}
      <directionalLight
        ref={lightRef}
        intensity={0.8}
        castShadow={tier !== 'low'}
        shadow-mapSize-width={tier === 'high' ? 2048 : 1024}
        shadow-mapSize-height={tier === 'high' ? 2048 : 1024}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />

      {/* Warm fill light from opposite direction */}
      <directionalLight
        position={[-50, 20, -30]}
        intensity={0.2}
        color="#c9a96e" // Manor brass
      />

      {/* Ground Plane */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -10, 0]}
        receiveShadow={tier !== 'low'}
      >
        <planeGeometry args={[500, 500, tier === 'low' ? 20 : 50, tier === 'low' ? 20 : 50]} />
        <meshStandardMaterial 
          color="#e8e3db" // Manor stone
          roughness={0.9}
          metalness={0.1}
          // Subtle grid pattern through displacement
        />
      </mesh>

      {/* Distant Mountain Silhouettes */}
      {tier !== 'low' && mountains.map((peak, i) => (
        <mesh key={i} position={[peak.x, peak.height / 2 - 10, -150]}>
          <coneGeometry args={[peak.width, peak.height, 4]} />
          <meshBasicMaterial 
            color={getCurrentColors.horizon}
            transparent
            opacity={0.3}
            fog
          />
        </mesh>
      ))}

      {/* Atmospheric scattered light (hemisphere) */}
      <hemisphereLight
        color={getCurrentColors.sky}
        groundColor="#5c6b4f" // Manor olive (earth)
        intensity={0.4}
      />
    </group>
  );
}
