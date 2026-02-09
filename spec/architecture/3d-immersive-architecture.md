# 3D IMMERSIVE ARCHITECTURE FOR MERINDOL MANOR

## Executive Summary

This document outlines the technical architecture for transforming Merindol Manor into an Awwwards-winning immersive 3D web experience. The architecture leverages React Three Fiber (R3F) integrated with Next.js 15 App Router, maintaining the existing luxury editorial design system while adding cinematic 3D storytelling.

**Key Goals:**
- Awwwards-level immersive experience with smooth scroll-driven 3D scenes
- Progressive enhancement (graceful fallback for low-end devices)
- Performance budget: <200KB initial 3D bundle, 60fps on desktop, 30fps on mobile
- SEO-friendly with server-side rendering compatibility
- Seamless integration with existing Framer Motion animations

---

## Table of Contents

1. [Technology Selection & Rationale](#1-technology-selection--rationale)
2. [3D Feature Architecture](#2-3d-feature-architecture)
3. [Performance Strategy](#3-performance-strategy)
4. [File Structure](#4-file-structure)
5. [Integration Patterns](#5-integration-patterns)
6. [Awwwards Techniques](#6-awwwards-techniques)
7. [Implementation Phases](#7-implementation-phases)
8. [Risk Assessment](#8-risk-assessment)

---
## 1. TECHNOLOGY SELECTION & RATIONALE

### 1.1 Core 3D Stack (RECOMMENDED)

#### React Three Fiber (R3F) - ✅ SELECTED
**Rationale:**
- **React-native integration**: Seamlessly integrates with existing Next.js/React architecture
- **Declarative API**: Matches the component-based approach already used (Framer Motion patterns)
- **Performance**: Built on Three.js with optimized reconciliation for React
- **Community**: Massive ecosystem with pmndrs (Poimandres) tools
- **SSR compatibility**: Works with Next.js App Router (with proper client-side mounting)

`ash
npm install three @react-three/fiber @react-three/drei
`

**vs. Three.js Direct:**
- Three.js direct would require imperative DOM manipulation
- Harder to maintain with React's declarative patterns
- Would break existing component architecture philosophy

---

### 1.2 Essential R3F Ecosystem Libraries

#### @react-three/drei - ✅ CRITICAL
**Purpose:** Collection of useful helpers, abstractions, and ready-to-use components

**Key Features We'll Use:**
- <Environment> - HDR environment maps for realistic lighting
- <OrbitControls> / <ScrollControls> - Camera control
- <PerspectiveCamera> / <OrthographicCamera> - Camera management
- <Html> - Embed HTML/React components in 3D space
- <Text> / <Text3D> - 3D typography
- <useGLTF> - Optimized model loading with caching
- <Preload> - Asset preloading
- <BakeShadows> - Performance optimization for static shadows
- <Float> - Gentle floating animations
- <MeshReflectorMaterial> - Luxury reflective surfaces

`ash
npm install @react-three/drei
`

---

#### @react-three/postprocessing - ✅ RECOMMENDED
**Purpose:** Post-processing effects (bloom, depth of field, color grading)

**Key Effects for Luxury Aesthetic:**
- Bloom - Subtle glow on brass/gold elements
- DepthOfField - Cinematic focus on hero elements
- Vignette - Luxury editorial framing
- ChromaticAberration - Subtle lens distortion for realism
- ToneMapping - Color grading to match brand palette

`ash
npm install @react-three/postprocessing postprocessing
`

**Performance Note:** Effects are GPU-intensive. We'll implement quality tiers.

---

#### GSAP ScrollTrigger + R3F Integration - ✅ CRITICAL
**Purpose:** Industry-standard scroll-driven animations with frame-perfect control

**Why GSAP over Framer Motion for 3D scroll:**
- **Scroll precision**: ScrollTrigger provides pixel-perfect scroll synchronization
- **Performance**: Optimized for 60fps scroll animations
- **Industry standard**: Used by 90% of Awwwards winners
- **3D camera control**: Animate Three.js cameras along scroll paths
- **Scrubbing**: Smooth forward/backward scroll animations

`ash
npm install gsap
`

**Integration Pattern:**
`	sx
import { useFrame } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Sync R3F animation with GSAP ScrollTrigger
const scrollData = useScroll()
useFrame(() => {
  // Read scroll position from drei
  const offset = scrollData.offset
  // Apply to 3D objects/camera
  camera.position.z = gsap.utils.interpolate(10, 2, offset)
})
`

---

#### Leva (Dev Tools) - ✅ DEVELOPMENT ONLY
**Purpose:** GUI controls for tweaking 3D parameters during development

**Use Cases:**
- Adjust camera positions
- Fine-tune lighting
- Test material properties
- Particle system parameters

`ash
npm install --save-dev leva
`

**Implementation:**
`	sx
import { useControls } from 'leva'

// Only in development
const { lightIntensity, cameraFov } = useControls({
  lightIntensity: { value: 2, min: 0, max: 10 },
  cameraFov: { value: 75, min: 30, max: 120 }
})
`

**Build Configuration:** Strip Leva from production builds.

---

### 1.3 Shader Libraries

#### glsl-noise - ✅ RECOMMENDED
**Purpose:** Perlin/Simplex noise functions for organic motion

**Use Cases:**
- Floating particle systems
- Water/wine liquid effects
- Atmospheric fog
- Organic material distortions

`ash
npm install glsl-noise
`

---

#### Lygia - ⚠️ OPTIONAL (Advanced)
**Purpose:** Comprehensive GLSL shader library

**Use Cases:**
- Advanced lighting models
- Custom material effects
- Procedural textures

**Decision:** Start without, add if custom shaders needed.

---

### 1.4 Asset Pipeline

#### DRACO Compression - ✅ REQUIRED
**Purpose:** Compress 3D models by 80-95%

**Integration:**
`	sx
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'

const dracoLoader = new DRACOLoader()
dracoLoader.setDecoderPath('/draco/')
gltfLoader.setDRACOLoader(dracoLoader)
`

**Setup:**
`ash
# Copy DRACO decoder to public folder
cp -r node_modules/three/examples/jsm/libs/draco public/
`

---

#### KTX2 Texture Compression - ✅ RECOMMENDED
**Purpose:** GPU-compressed textures (50-75% size reduction)

**Benefits:**
- Faster GPU upload
- Lower memory usage
- Supported by WebGL 2.0

---

### 1.5 Technology Decision Matrix

| Technology | Status | Bundle Impact | Purpose | Priority |
|------------|--------|---------------|---------|----------|
| three | ✅ Required | ~600KB | Core 3D engine | P0 |
| @react-three/fiber | ✅ Required | ~40KB | React integration | P0 |
| @react-three/drei | ✅ Required | ~80KB | Helper components | P0 |
| gsap | ✅ Required | ~50KB | Scroll animations | P0 |
| @react-three/postprocessing | ✅ Recommended | ~120KB | Visual effects | P1 |
| glsl-noise | ✅ Recommended | ~5KB | Shader effects | P1 |
| leva | 🔧 Dev Only | ~100KB (dev) | Debug controls | P2 |
| lygia | ⚠️ Optional | ~20KB | Advanced shaders | P3 |

**Total Initial Bundle (P0 + P1):** ~895KB (before tree-shaking)
**After Optimization:** ~450-500KB
**Code-split per scene:** ~80-120KB per 3D scene

---

## 2. 3D FEATURE ARCHITECTURE

### 2.1 Hero Scene - Floating 3D Manor Model

**Vision:** Cinematic entrance with a stylized 3D manor floating in atmospheric space, surrounded by organic particles representing olive branches and wine essence.

#### Technical Specification

**Components:**
- 3D Manor Model (low-poly, stylized architecture)
- Particle system (800-1500 particles)
- Volumetric lighting rays
- Subtle fog atmosphere
- Camera orbit on mouse movement (parallax effect)

**Implementation Pattern:**
`	sx
// components/3d/scenes/HeroScene.tsx
'use client'

import { Canvas } from '@react-three/fiber'
import { Environment, Float, PerspectiveCamera } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import ManorModel from '../models/ManorModel'
import ParticleSystem from '../effects/ParticleSystem'

export default function HeroScene() {
  return (
    <Canvas 
      className="absolute inset-0"
      dpr={[1, 2]} // Device pixel ratio
      gl={{ alpha: true, antialias: true }}
    >
      <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={45} />
      
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <pointLight position={[-10, 5, -5]} intensity={0.6} color="#D4A574" />
      
      {/* Environment */}
      <Environment preset="sunset" />
      <fog attach="fog" args={['#FAF8F5', 15, 30]} />
      
      {/* 3D Content */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <ManorModel />
      </Float>
      
      <ParticleSystem count={1200} spread={15} />
      
      {/* Post-processing */}
      <EffectComposer>
        <Bloom luminanceThreshold={0.9} intensity={0.5} />
        <Vignette offset={0.3} darkness={0.5} />
      </EffectComposer>
    </Canvas>
  )
}
`

**Performance Budget:**
- Model: <500KB compressed (DRACO)
- Textures: 2K max (KTX2 compressed)
- Particles: Dynamic LOD (1200 desktop, 400 mobile)
- Target: 60fps desktop, 30fps mobile

---

### 2.2 Room Tours - Interactive 360° Walkthroughs

**Vision:** Click on accommodation cards to enter immersive 3D room tours with smooth camera transitions and interactive hotspots.

#### Implementation Approaches

**Option A: 360° Panorama (Lighter)**
`	sx
// components/3d/scenes/PanoramaRoom.tsx
import { useTexture } from '@react-three/drei'

export function PanoramaRoom({ imageUrl }: { imageUrl: string }) {
  const texture = useTexture(imageUrl)
  
  return (
    <mesh scale={[-1, 1, 1]}> {/* Inverted sphere */}
      <sphereGeometry args={[10, 64, 64]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  )
}
`

**Pros:** Lightweight, easy to implement, real photography
**Cons:** Less interactive, requires 360° photos

---

**Option B: 3D Modeled Rooms (Awwwards-level)**
`	sx
// components/3d/scenes/RoomTour.tsx
import { useGLTF, Html, OrbitControls } from '@react-three/drei'

export function RoomTour({ roomSlug }: { roomSlug: string }) {
  const { scene } = useGLTF(/models/rooms/.glb)
  
  return (
    <>
      <OrbitControls 
        enableZoom={false} 
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 3}
      />
      
      <primitive object={scene} />
      
      {/* Interactive Hotspots */}
      <Html position={[2, 1.5, 0]} distanceFactor={8}>
        <button className="hotspot-btn">View Amenities</button>
      </Html>
    </>
  )
}
`

**Pros:** Fully interactive, cinematic control
**Cons:** Requires 3D modeling, larger file sizes

**RECOMMENDATION:** Start with Option A (360° panoramas), upgrade to Option B post-launch.

---

### 2.3 Scroll-Driven Cinematic Scenes

**Vision:** As users scroll through the homepage, camera moves through 3D vignettes telling the manor's story.

#### Scene Sequence

1. **Hero (0-100vh):** Manor floating in space
2. **Story (100-200vh):** Camera zooms into vineyard scene with 3D vines
3. **Rooms (200-300vh):** Camera pans across floating room previews
4. **Experience (300-400vh):** Olive grove with animated branches
5. **CTA (400-500vh):** Camera pulls back to full estate view

#### GSAP ScrollTrigger Integration

`	sx
// components/3d/scenes/ScrollScene.tsx
'use client'

import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function ScrollScene() {
  const { camera } = useThree()
  const scrollTween = useRef()
  
  useEffect(() => {
    // Create scroll-based animation timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1, // Smooth scrubbing
        pin: '.canvas-container', // Pin canvas while scrolling
      }
    })
    
    // Animate camera through scenes
    tl.to(camera.position, { z: 5, duration: 1 })
      .to(camera.position, { x: -3, y: 2, z: 8, duration: 1 })
      .to(camera.rotation, { y: Math.PI / 4, duration: 1 }, '<')
      .to(camera.position, { x: 0, y: 1, z: 12, duration: 1 })
    
    scrollTween.current = tl
    
    return () => {
      tl.kill()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [camera])
  
  return (
    <group>
      {/* Scene objects that appear/disappear based on scroll */}
    </group>
  )
}
`

**Page Structure:**
`	sx
// app/page.tsx (modified)
export default function HomePage() {
  return (
    <>
      {/* Canvas pinned during scroll */}
      <div className="canvas-container fixed inset-0 z-0">
        <Canvas>
          <ScrollScene />
        </Canvas>
      </div>
      
      {/* Scroll content that drives animation */}
      <div className="scroll-container relative z-10">
        <section className="h-screen" /> {/* Hero */}
        <section className="h-screen" /> {/* Story */}
        <section className="h-screen" /> {/* Rooms */}
        <section className="h-screen" /> {/* Experience */}
      </div>
    </>
  )
}
`

---

### 2.4 Interactive 3D Elements

**Vision:** Micro-interactions with 3D objects throughout the site.

#### Wine Bottle Configurator
`	sx
// components/3d/models/WineBottle.tsx
import { useGLTF } from '@react-three/drei'
import { useState } from 'react'

export function WineBottle() {
  const { nodes, materials } = useGLTF('/models/wine-bottle.glb')
  const [hovered, setHovered] = useState(false)
  
  return (
    <group
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.1 : 1}
    >
      <mesh geometry={nodes.bottle.geometry}>
        <meshPhysicalMaterial
          {...materials.glass}
          transmission={0.9}
          thickness={0.5}
          roughness={0.1}
        />
      </mesh>
      <mesh geometry={nodes.label.geometry} material={materials.label} />
    </group>
  )
}
`

**Use Cases:**
- Wine selection page - rotate/inspect bottles
- Activities page - interactive olive press
- About page - floating garden elements

---

### 2.5 Ambient Effects Library

#### Particle Systems
`	sx
// components/3d/effects/ParticleSystem.tsx
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticleSystemProps {
  count: number
  spread: number
  color?: string
  size?: number
}

export function ParticleSystem({ 
  count, 
  spread, 
  color = '#D4A574',
  size = 0.05 
}: ParticleSystemProps) {
  const points = useRef<THREE.Points>(null)
  
  const [positions, scales] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread
      scales[i] = Math.random()
    }
    
    return [positions, scales]
  }, [count, spread])
  
  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })
  
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        color={color}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}
`

---

### 2.6 Page Transitions with 3D

**Vision:** Smooth 3D transitions between pages (liquid morph effect).

`	sx
// components/3d/transitions/PageTransition.tsx
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { motion } from 'framer-motion'

export function PageTransition({ children }: { children: React.ReactNode }) {
  const [isTransitioning, setIsTransitioning] = useState(false)
  
  return (
    <>
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Canvas>
            {/* Liquid morph shader effect */}
            <LiquidTransition />
          </Canvas>
        </motion.div>
      )}
      {children}
    </>
  )
}
`

**RECOMMENDATION:** Implement in Wave 3 (post-MVP).

---

## 3. PERFORMANCE STRATEGY

### 3.1 Progressive Enhancement Architecture

**Philosophy:** 3D is an enhancement, not a requirement. The site must function perfectly without WebGL.

#### Device Detection & Quality Tiers

`	sx
// lib/three/gpu-detector.ts
export interface GPUTier {
  tier: 1 | 2 | 3 | 'unsupported'
  isMobile: boolean
  fps: number
}

export function detectGPUTier(): GPUTier {
  // Check WebGL support
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
  
  if (!gl) {
    return { tier: 'unsupported', isMobile: false, fps: 0 }
  }
  
  // Check mobile
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
  
  // Detect GPU
  const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
  const renderer = debugInfo 
    ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
    : ''
  
  // Tier logic
  if (isMobile) {
    // Mobile: Conservative tiers
    if (/Apple GPU|Mali-G/.test(renderer)) {
      return { tier: 2, isMobile: true, fps: 30 }
    }
    return { tier: 1, isMobile: true, fps: 30 }
  } else {
    // Desktop: High-end default
    if (/NVIDIA|AMD|Intel Iris/.test(renderer)) {
      return { tier: 3, isMobile: false, fps: 60 }
    }
    return { tier: 2, isMobile: false, fps: 60 }
  }
}
`

---

#### Quality Settings by Tier

`	sx
// lib/three/quality-settings.ts
export const QUALITY_PRESETS = {
  unsupported: {
    enabled: false,
    message: 'WebGL not supported - showing 2D fallback'
  },
  tier1: {
    enabled: true,
    dpr: 1,
    antialias: false,
    shadows: false,
    particles: 400,
    postProcessing: false,
    textureSize: 1024,
    bloomEnabled: false
  },
  tier2: {
    enabled: true,
    dpr: 1.5,
    antialias: true,
    shadows: true,
    particles: 800,
    postProcessing: true,
    textureSize: 2048,
    bloomEnabled: true,
    bloomIntensity: 0.3
  },
  tier3: {
    enabled: true,
    dpr: 2,
    antialias: true,
    shadows: true,
    particles: 1500,
    postProcessing: true,
    textureSize: 4096,
    bloomEnabled: true,
    bloomIntensity: 0.5,
    depthOfFieldEnabled: true
  }
}

export function getQualitySettings(tier: GPUTier['tier']) {
  return QUALITY_PRESETS[	ier] || QUALITY_PRESETS.tier1
}
`

---

#### Adaptive Canvas Component

`	sx
// components/3d/AdaptiveCanvas.tsx
'use client'

import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { detectGPUTier, getQualitySettings } from '@/lib/three/gpu-detector'

interface AdaptiveCanvasProps {
  children: React.ReactNode
  fallback: React.ReactNode
  className?: string
}

export function AdaptiveCanvas({ children, fallback, className }: AdaptiveCanvasProps) {
  const [settings, setSettings] = useState<any>(null)
  const [isSupported, setIsSupported] = useState(true)
  
  useEffect(() => {
    const tier = detectGPUTier()
    const quality = getQualitySettings(tier.tier)
    
    if (!quality.enabled) {
      setIsSupported(false)
      return
    }
    
    setSettings(quality)
  }, [])
  
  // Show fallback until we detect capability
  if (!isSupported || !settings) {
    return <>{fallback}</>
  }
  
  return (
    <Canvas
      className={className}
      dpr={[1, settings.dpr]}
      gl={{ 
        antialias: settings.antialias,
        alpha: true,
        powerPreference: 'high-performance'
      }}
      shadows={settings.shadows}
    >
      {children}
    </Canvas>
  )
}
`

---

### 3.2 Code Splitting & Lazy Loading

#### Dynamic Scene Loading

`	sx
// app/page.tsx
import dynamic from 'next/dynamic'

// Lazy load 3D scene - only loads when needed
const HeroScene = dynamic(
  () => import('@/components/3d/scenes/HeroScene'),
  { 
    ssr: false, // Client-side only
    loading: () => <HeroFallback /> // Show placeholder
  }
)

export default function HomePage() {
  return (
    <section className="relative min-h-screen">
      {/* 3D Canvas */}
      <Suspense fallback={<HeroFallback />}>
        <HeroScene />
      </Suspense>
      
      {/* Overlay content (always visible) */}
      <div className="relative z-10">
        {/* Hero content */}
      </div>
    </section>
  )
}
`

---

#### Bundle Analysis

`ash
# Analyze bundle sizes
npm install --save-dev @next/bundle-analyzer

# next.config.ts
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)

# Run analysis
ANALYZE=true npm run build
`

**Expected Bundle Sizes (after tree-shaking):**
- 	hree.js: ~580KB → ~400KB (used features only)
- @react-three/fiber: ~40KB → ~35KB
- @react-three/drei: ~80KB → ~50KB (tree-shaken)
- gsap: ~50KB → ~40KB (ScrollTrigger only)
- **Total initial**: ~525KB
- **Per scene (code-split)**: ~80-120KB

---

### 3.3 Asset Optimization Pipeline

#### 3D Model Optimization Workflow

`ash
# 1. Export from Blender/Cinema4D
# - Use GLB format (binary, smaller)
# - Apply DRACO compression in export settings
# - Target: <500KB per model

# 2. Additional compression (if needed)
npx gltf-pipeline -i model.glb -o model-optimized.glb -d

# 3. Generate LOD (Level of Detail) versions
npx gltf-pipeline -i model.glb -o model-lod1.glb --draco.compressionLevel=10
npx gltf-pipeline -i model.glb -o model-lod2.glb --draco.compressionLevel=7
`

**Model Budgets:**
- Hero manor model: <500KB
- Room models: <300KB each
- Interactive elements (wine bottle, etc.): <100KB each
- Total 3D assets (all pages): <3MB

---

#### Texture Optimization

`ash
# Convert textures to KTX2 (GPU-compressed)
npm install --save-dev @gltf-transform/cli

npx gltf-transform optimize input.glb output.glb \
  --texture-compress webp,ktx2 \
  --texture-size 2048 \
  --compress draco
`

**Texture Budgets:**
- Environment maps: 1K (HDR compressed)
- Material textures: 2K max (4K for hero only)
- Normal maps: 2K max
- Roughness/Metallic: 1K (combined in single texture)

---

#### Preloading Strategy

`	sx
// components/3d/utils/AssetPreloader.tsx
import { useGLTF } from '@react-three/drei'
import { useTexture } from '@react-three/drei'

// Preload critical assets
useGLTF.preload('/models/manor.glb')
useGLTF.preload('/models/wine-bottle.glb')
useTexture.preload('/textures/environment.hdr')

export function PreloadAssets() {
  // This component doesn't render anything
  // It just triggers preloading
  return null
}

// Use in layout
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Suspense>
          <PreloadAssets />
        </Suspense>
        {children}
      </body>
    </html>
  )
}
`

---

### 3.4 Performance Monitoring

#### FPS Counter (Development)

`	sx
// components/3d/utils/FPSMonitor.tsx
'use client'

import { useFrame } from '@react-three/fiber'
import { useState, useRef } from 'react'

export function FPSMonitor() {
  const [fps, setFPS] = useState(60)
  const frameCount = useRef(0)
  const lastTime = useRef(performance.now())
  
  useFrame(() => {
    frameCount.current++
    const now = performance.now()
    
    if (now >= lastTime.current + 1000) {
      setFPS(frameCount.current)
      frameCount.current = 0
      lastTime.current = now
    }
  })
  
  // Show warning if FPS drops below threshold
  return process.env.NODE_ENV === 'development' ? (
    <div className={ixed top-4 right-4 z-50 px-4 py-2 rounded 
      
      text-white font-mono text-sm}
    >
      FPS: {fps}
    </div>
  ) : null
}
`

---

#### Performance Budget Enforcement

`	sx
// lib/three/performance-budget.ts
export const PERFORMANCE_BUDGETS = {
  desktop: {
    minFPS: 60,
    maxDrawCalls: 100,
    maxTriangles: 100000,
    maxTextures: 20,
    maxTextureMemory: 100 * 1024 * 1024 // 100MB
  },
  mobile: {
    minFPS: 30,
    maxDrawCalls: 50,
    maxTriangles: 30000,
    maxTextures: 10,
    maxTextureMemory: 50 * 1024 * 1024 // 50MB
  }
}

export function enforcePerformanceBudget(renderer: THREE.WebGLRenderer) {
  const info = renderer.info
  
  console.log('Performance Stats:', {
    drawCalls: info.render.calls,
    triangles: info.render.triangles,
    textures: info.memory.textures
  })
  
  // Warn if exceeding budgets
  if (info.render.calls > PERFORMANCE_BUDGETS.desktop.maxDrawCalls) {
    console.warn('Exceeding draw call budget!')
  }
}
`

---

### 3.5 Memory Management

#### Dispose Pattern

`	sx
// components/3d/models/ManorModel.tsx
import { useEffect } from 'react'
import { useGLTF } from '@react-three/drei'

export function ManorModel() {
  const { scene } = useGLTF('/models/manor.glb')
  
  useEffect(() => {
    return () => {
      // Cleanup on unmount
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry?.dispose()
          object.material?.dispose()
        }
      })
    }
  }, [scene])
  
  return <primitive object={scene} />
}
`

---

## 4. FILE STRUCTURE

### 4.1 Recommended Directory Structure

\\\
merindol-manor/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                          # Homepage with scroll scenes
│   ├── accommodation/
│   │   ├── page.tsx                      # 3D room preview cards
│   │   └── [slug]/
│   │       └── page.tsx                  # 3D room tour
│   └── activities/
│       └── page.tsx                      # Interactive 3D elements
│
├── components/
│   ├── 3d/                               # ✨ NEW: All 3D components
│   │   ├── scenes/                       # Full scene compositions
│   │   │   ├── HeroScene.tsx            # Floating manor + particles
│   │   │   ├── ScrollScene.tsx          # Scroll-driven cinematic
│   │   │   ├── RoomTourScene.tsx        # Interactive room walkthrough
│   │   │   └── PanoramaScene.tsx        # 360° room view
│   │   │
│   │   ├── models/                       # Individual 3D models
│   │   │   ├── ManorModel.tsx
│   │   │   ├── WineBottle.tsx
│   │   │   ├── OliveBranch.tsx
│   │   │   └── VineyardVine.tsx
│   │   │
│   │   ├── effects/                      # Shaders, particles, post-processing
│   │   │   ├── ParticleSystem.tsx
│   │   │   ├── VolumetricLight.tsx
│   │   │   ├── LiquidTransition.tsx
│   │   │   └── shaders/
│   │   │       ├── noise.glsl
│   │   │       ├── fog.glsl
│   │   │       └── liquid.glsl
│   │   │
│   │   ├── controls/                     # Camera & interaction controls
│   │   │   ├── MouseParallax.tsx
│   │   │   ├── ScrollCamera.tsx
│   │   │   └── TouchOrbit.tsx
│   │   │
│   │   ├── ui/                           # 3D-integrated UI elements
│   │   │   ├── Html3D.tsx               # HTML overlays in 3D space
│   │   │   ├── Hotspot.tsx              # Interactive markers
│   │   │   └── LoadingProgress.tsx      # 3D asset loading indicator
│   │   │
│   │   ├── hooks/                        # Custom R3F hooks
│   │   │   ├── useScroll3D.ts
│   │   │   ├── useGPUTier.ts
│   │   │   ├── useMouse3D.ts
│   │   │   └── useResponsive3D.ts
│   │   │
│   │   ├── utils/                        # 3D utilities
│   │   │   ├── AssetPreloader.tsx
│   │   │   ├── FPSMonitor.tsx
│   │   │   └── MemoryManager.ts
│   │   │
│   │   └── AdaptiveCanvas.tsx           # Main canvas wrapper with detection
│   │
│   ├── layout/                           # Existing layout components
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   └── mobile-nav.tsx
│   │
│   ├── sections/                         # Existing sections (now with 3D)
│   │   ├── hero.tsx                     # Modified: wraps HeroScene
│   │   ├── room-card.tsx
│   │   └── activity-card.tsx
│   │
│   └── forms/
│       ├── booking-form.tsx
│       └── contact-form.tsx
│
├── lib/
│   ├── three/                            # ✨ NEW: Three.js utilities
│   │   ├── gpu-detector.ts              # Device capability detection
│   │   ├── quality-settings.ts          # Performance tier configs
│   │   ├── loaders.ts                   # Custom asset loaders
│   │   ├── materials.ts                 # Shared material presets
│   │   ├── lights.ts                    # Lighting presets
│   │   └── performance-budget.ts        # Budget enforcement
│   │
│   ├── shaders/                          # ✨ NEW: GLSL shader library
│   │   ├── particles/
│   │   │   ├── vertex.glsl
│   │   │   └── fragment.glsl
│   │   ├── postprocessing/
│   │   │   └── liquid-morph.glsl
│   │   └── utils/
│   │       ├── noise.glsl
│   │       └── blend-modes.glsl
│   │
│   ├── actions/
│   │   ├── booking.ts
│   │   └── contact.ts
│   │
│   ├── db/
│   │   ├── index.ts
│   │   ├── schema/
│   │   └── queries/
│   │
│   ├── auth.ts
│   ├── auth-client.ts
│   ├── config.ts
│   └── utils.ts
│
├── public/
│   ├── models/                           # ✨ NEW: 3D model assets
│   │   ├── manor.glb                    # Main manor model (DRACO)
│   │   ├── manor-lod1.glb               # LOD version
│   │   ├── wine-bottle.glb
│   │   ├── olive-branch.glb
│   │   └── rooms/
│   │       ├── chenin-suite.glb
│   │       ├── chardonnay-suite.glb
│   │       └── shiraz-suite.glb
│   │
│   ├── textures/                         # ✨ NEW: Texture assets
│   │   ├── environments/
│   │   │   ├── sunset.hdr
│   │   │   └── interior.hdr
│   │   ├── materials/
│   │   │   ├── stone-albedo.ktx2
│   │   │   ├── stone-normal.ktx2
│   │   │   ├── wood-albedo.ktx2
│   │   │   └── fabric-albedo.ktx2
│   │   └── panoramas/                   # 360° room photos
│   │       ├── chenin-suite-360.jpg
│   │       └── chardonnay-suite-360.jpg
│   │
│   ├── draco/                            # ✨ NEW: DRACO decoder
│   │   ├── draco_decoder.js
│   │   ├── draco_decoder.wasm
│   │   └── draco_wasm_wrapper.js
│   │
│   └── images/
│       └── (existing images)
│
├── spec/
│   ├── architecture/
│   │   └── 3d-immersive-architecture.md  # This document
│   └── (existing spec files)
│
└── (config files)
\\\

---

### 4.2 File Naming Conventions

**3D Components:**
- Scene compositions: [Feature]Scene.tsx (e.g., HeroScene.tsx)
- Models: [Object]Model.tsx or just [Object].tsx (e.g., WineBottle.tsx)
- Effects: [Effect].tsx (e.g., ParticleSystem.tsx)
- Shaders: [purpose].glsl (e.g., og.glsl)

**Assets:**
- 3D models: kebab-case.glb (e.g., wine-bottle.glb)
- Textures: [object]-[map-type].ktx2 (e.g., stone-albedo.ktx2)
- Environments: [mood].hdr (e.g., sunset.hdr)

---

### 4.3 Import Patterns

**Recommended Import Paths:**
`	sx
// ✅ Good: Clear, organized
import { HeroScene } from '@/components/3d/scenes/HeroScene'
import { ParticleSystem } from '@/components/3d/effects/ParticleSystem'
import { useGPUTier } from '@/components/3d/hooks/useGPUTier'
import { detectGPUTier } from '@/lib/three/gpu-detector'

// ❌ Avoid: Deeply nested relative imports
import { HeroScene } from '../../../components/3d/scenes/HeroScene'
`

**Path Aliases (tsconfig.json):**
`json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"],
      "@/3d/*": ["./components/3d/*"],
      "@/lib/three/*": ["./lib/three/*"],
      "@/shaders/*": ["./lib/shaders/*"]
    }
  }
}
`

---

## 5. INTEGRATION PATTERNS

### 5.1 Next.js App Router Integration

#### Client-Side Only Canvas

`	sx
// app/page.tsx
'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'

// Dynamic import with no SSR
const HeroScene = dynamic(
  () => import('@/components/3d/scenes/HeroScene'),
  { 
    ssr: false,
    loading: () => <CanvasLoadingSkeleton />
  }
)

export default function HomePage() {
  return (
    <main>
      {/* 3D Canvas Layer */}
      <div className="fixed inset-0 z-0">
        <Suspense fallback={<CanvasLoadingSkeleton />}>
          <HeroScene />
        </Suspense>
      </div>
      
      {/* Content Layer */}
      <div className="relative z-10">
        {/* Page content */}
      </div>
    </main>
  )
}
`

---

### 5.2 State Management: React ↔ 3D

#### Zustand Store for 3D State

`	sx
// lib/stores/scene-store.ts
import { create } from 'zustand'

interface SceneState {
  currentSection: number
  isTransitioning: boolean
  cameraPosition: [number, number, number]
  setCurrentSection: (section: number) => void
  setTransitioning: (transitioning: boolean) => void
  setCameraPosition: (position: [number, number, number]) => void
}

export const useSceneStore = create<SceneState>((set) => ({
  currentSection: 0,
  isTransitioning: false,
  cameraPosition: [0, 0, 10],
  setCurrentSection: (section) => set({ currentSection: section }),
  setTransitioning: (transitioning) => set({ isTransitioning: transitioning }),
  setCameraPosition: (position) => set({ cameraPosition: position })
}))
`

**Usage in 3D Scene:**
`	sx
// components/3d/scenes/ScrollScene.tsx
import { useSceneStore } from '@/lib/stores/scene-store'

export function ScrollScene() {
  const currentSection = useSceneStore((s) => s.currentSection)
  
  return (
    <group>
      {currentSection === 0 && <ManorModel />}
      {currentSection === 1 && <VineyardScene />}
      {currentSection === 2 && <RoomPreview />}
    </group>
  )
}
`

**Usage in React Component:**
`	sx
// app/page.tsx
import { useSceneStore } from '@/lib/stores/scene-store'

export default function HomePage() {
  const setCurrentSection = useSceneStore((s) => s.setCurrentSection)
  
  return (
    <div>
      <button onClick={() => setCurrentSection(1)}>
        Go to Vineyard
      </button>
    </div>
  )
}
`

---

### 5.3 Animation Orchestration: Framer Motion + GSAP + R3F

#### Hybrid Animation Strategy

**Rule of Thumb:**
- **Framer Motion**: DOM elements, page transitions, UI animations
- **GSAP ScrollTrigger**: Scroll-driven camera/object animations
- **R3F useFrame**: Per-frame 3D object animations (rotation, floating)

`	sx
// Example: Coordinated animation
import { motion } from 'framer-motion'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'

export function HeroSection() {
  return (
    <section>
      {/* Framer Motion: DOM elements */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>Welcome to Merindol Manor</h1>
      </motion.div>
      
      {/* GSAP: Scroll-driven 3D */}
      <Canvas>
        <ScrollCamera />
        <ManorModel />
      </Canvas>
    </section>
  )
}

function ScrollCamera() {
  const { camera } = useThree()
  
  useEffect(() => {
    // GSAP: Control camera based on scroll
    gsap.to(camera.position, {
      z: 5,
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    })
  }, [camera])
  
  return null
}

function ManorModel() {
  const ref = useRef()
  
  // R3F: Continuous rotation
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.001
    }
  })
  
  return <mesh ref={ref}>...</mesh>
}
`

---

### 5.4 SEO Considerations

#### Metadata & Static Content

`	sx
// app/page.tsx
export const metadata = {
  title: 'Merindol Manor - Luxury Vineyard Estate',
  description: 'Experience immersive luxury at Merindol Manor...',
  openGraph: {
    images: ['/images/og-manor.jpg'], // Use static image for OG
  }
}

export default function HomePage() {
  return (
    <>
      {/* SEO-friendly content (always rendered) */}
      <div className="sr-only">
        <h1>Merindol Manor - Luxury Vineyard Accommodation</h1>
        <p>Experience world-class accommodation...</p>
      </div>
      
      {/* 3D Enhancement */}
      <Canvas>
        <HeroScene />
      </Canvas>
      
      {/* Visible content */}
      <div className="relative z-10">
        {/* Content */}
      </div>
    </>
  )
}
`

---

### 5.5 Accessibility

#### Keyboard Navigation for 3D

`	sx
// components/3d/controls/KeyboardOrbit.tsx
import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'

export function KeyboardOrbit() {
  const { camera } = useThree()
  
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const speed = 0.1
      
      switch(e.key) {
        case 'ArrowLeft':
          camera.position.x -= speed
          break
        case 'ArrowRight':
          camera.position.x += speed
          break
        case 'ArrowUp':
          camera.position.y += speed
          break
        case 'ArrowDown':
          camera.position.y -= speed
          break
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [camera])
  
  return null
}
`

#### Reduced Motion Support

`	sx
// components/3d/hooks/useReducedMotion.ts
import { useEffect, useState } from 'react'

export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false)
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mediaQuery.matches)
    
    const handler = () => setReducedMotion(mediaQuery.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])
  
  return reducedMotion
}

// Usage
export function AnimatedModel() {
  const reducedMotion = useReducedMotion()
  
  return (
    <Float speed={reducedMotion ? 0 : 1.5}>
      <ManorModel />
    </Float>
  )
}
`

---

## 6. AWWWARDS TECHNIQUES

### 6.1 Smooth Scroll Hijacking (Lenis + GSAP)

**Why Lenis?** Industry standard for Awwwards sites. Provides buttery-smooth scroll interpolation.

`ash
npm install @studio-freight/lenis
`

**Implementation:**
`	sx
// app/layout.tsx
'use client'

import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function SmoothScrollProvider({ children }) {
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
      smoothTouch: false, // Disable on touch devices
    })
    
    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)
    
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    
    gsap.ticker.lagSmoothing(0)
    
    return () => {
      lenis.destroy()
    }
  }, [])
  
  return <>{children}</>
}
`

---

### 6.2 Cinematic Camera Movements

#### Camera Path Animation

`	sx
// components/3d/controls/CinematicCamera.tsx
import { useRef, useEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import * as THREE from 'three'

export function CinematicCamera() {
  const { camera } = useThree()
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0))
  
  useEffect(() => {
    // Define camera path keyframes
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: '.scroll-sections',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        pin: '.canvas-wrapper'
      }
    })
    
    // Scene 1: Wide establishing shot
    timeline
      .to(camera.position, {
        x: 0,
        y: 5,
        z: 15,
        duration: 1,
        ease: 'power2.inOut'
      })
      .to(targetLookAt.current, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1,
        ease: 'power2.inOut'
      }, '<')
    
    // Scene 2: Fly into vineyard
    timeline
      .to(camera.position, {
        x: -5,
        y: 2,
        z: 8,
        duration: 1,
        ease: 'power2.inOut'
      })
      .to(targetLookAt.current, {
        x: -3,
        y: 1,
        z: 0,
        duration: 1
      }, '<')
    
    // Scene 3: Orbit around room
    timeline
      .to(camera.position, {
        x: 3,
        y: 1.5,
        z: 5,
        duration: 1,
        ease: 'power2.inOut'
      })
      .to(targetLookAt.current, {
        x: 0,
        y: 1.5,
        z: 0,
        duration: 1
      }, '<')
    
    return () => {
      timeline.kill()
    }
  }, [camera])
  
  // Smooth camera look-at
  useFrame(() => {
    camera.lookAt(targetLookAt.current)
  })
  
  return null
}
`

---

### 6.3 Material Transitions (Morph Effect)

**Technique:** Smooth transition between scenes using shader-based morphing.

`glsl
// lib/shaders/morph-transition.glsl
uniform float uProgress; // 0 to 1
uniform sampler2D uTexture1;
uniform sampler2D uTexture2;

varying vec2 vUv;

void main() {
  vec4 color1 = texture2D(uTexture1, vUv);
  vec4 color2 = texture2D(uTexture2, vUv);
  
  // Smooth step transition
  float progress = smoothstep(0.0, 1.0, uProgress);
  
  // Mix colors
  vec4 finalColor = mix(color1, color2, progress);
  
  gl_FragColor = finalColor;
}
`

**React Component:**
`	sx
// components/3d/effects/MorphTransition.tsx
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function MorphTransition({ from, to, progress }) {
  const materialRef = useRef()
  
  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uProgress.value = progress
    }
  })
  
  return (
    <mesh>
      <planeGeometry args={[10, 10]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTexture1: { value: from },
          uTexture2: { value: to },
          uProgress: { value: 0 }
        }}
      />
    </mesh>
  )
}
`

---

### 6.4 Text Reveal in 3D Space

**Technique:** Characters appear sequentially with 3D depth.

`	sx
// components/3d/ui/Text3DReveal.tsx
import { Text } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function Text3DReveal({ children, ...props }) {
  const groupRef = useRef()
  
  useEffect(() => {
    if (!groupRef.current) return
    
    // Animate each character
    const chars = groupRef.current.children
    
    gsap.fromTo(chars, 
      {
        z: -5,
        opacity: 0
      },
      {
        z: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.03,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.text-trigger',
          start: 'top 70%',
        }
      }
    )
  }, [])
  
  return (
    <group ref={groupRef} {...props}>
      <Text
        font="/fonts/CormorantGaramond-Regular.ttf"
        fontSize={2}
        color="#5C6B4F"
        anchorX="center"
        anchorY="middle"
      >
        {children}
      </Text>
    </group>
  )
}
`

---

### 6.5 Cursor Interactions with 3D

**Technique:** Custom cursor that responds to 3D object hover.

`	sx
// components/3d/ui/CustomCursor.tsx
'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  
  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }
    
    window.addEventListener('mousemove', updatePosition)
    return () => window.removeEventListener('mousemove', updatePosition)
  }, [])
  
  return (
    <motion.div
      className="fixed pointer-events-none z-50 mix-blend-difference"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)'
      }}
      animate={{
        width: isHovering ? 60 : 20,
        height: isHovering ? 60 : 20,
      }}
    >
      <div className="w-full h-full rounded-full border-2 border-white" />
    </motion.div>
  )
}

// In 3D scene
export function InteractiveModel() {
  const [hovered, setHovered] = useState(false)
  
  useEffect(() => {
    document.body.style.cursor = hovered ? 'none' : 'auto'
  }, [hovered])
  
  return (
    <mesh
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Model */}
    </mesh>
  )
}
`

---

### 6.6 Parallax Layers (2D + 3D Combined)

**Technique:** Multiple depth layers moving at different speeds.

`	sx
// components/3d/effects/ParallaxLayers.tsx
import { useScroll } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'

export function ParallaxLayers() {
  const scroll = useScroll()
  const layer1 = useRef()
  const layer2 = useRef()
  const layer3 = useRef()
  
  useFrame(() => {
    const offset = scroll.offset
    
    // Different parallax speeds
    if (layer1.current) layer1.current.position.z = offset * 5
    if (layer2.current) layer2.current.position.z = offset * 3
    if (layer3.current) layer3.current.position.z = offset * 1
  })
  
  return (
    <>
      <group ref={layer1}>
        {/* Background elements - slowest */}
      </group>
      <group ref={layer2}>
        {/* Midground elements */}
      </group>
      <group ref={layer3}>
        {/* Foreground elements - fastest */}
      </group>
    </>
  )
}
`

---

### 6.7 Magnetic Elements (Attraction Effect)

**Technique:** Elements that follow cursor with elastic motion.

`	sx
// components/3d/effects/MagneticElement.tsx
import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export function MagneticElement({ children, strength = 0.5 }) {
  const ref = useRef()
  const { pointer } = useThree()
  const targetPosition = useRef(new THREE.Vector3())
  
  useFrame(() => {
    if (!ref.current) return
    
    // Calculate target position based on mouse
    targetPosition.current.x = pointer.x * strength
    targetPosition.current.y = pointer.y * strength
    
    // Lerp to target (elastic effect)
    ref.current.position.lerp(targetPosition.current, 0.1)
  })
  
  return <group ref={ref}>{children}</group>
}
`

---

### 6.8 Liquid/Blob Morphing Shader

**Technique:** Organic shape transitions.

`glsl
// lib/shaders/blob-morph.glsl
uniform float uTime;
uniform float uIntensity;

varying vec2 vUv;

// Noise function
float noise(vec3 p) {
  // Simplex noise implementation
  // (use glsl-noise library)
}

void main() {
  vec3 pos = position;
  
  // Create organic motion
  float n = noise(pos * 2.0 + uTime * 0.5);
  pos += normal * n * uIntensity;
  
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`

---

### 6.9 Award-Winning Reference Sites

**Study these for inspiration:**

1. **Aristide Benoist** (aristidebenoist.com)
   - Smooth scroll with 3D character
   - Camera path animations
   - Technique: GSAP ScrollTrigger + R3F

2. **Lusion** (lusion.co)
   - Liquid transitions between pages
   - Shader-based morphing
   - Technique: Custom shaders + R3F

3. **Active Theory** (activetheory.net)
   - Particle systems
   - Interactive 3D elements
   - Technique: Three.js direct with custom WebGL

4. **Locomotive Scroll Examples**
   - Parallax layers
   - Smooth scroll hijacking
   - Technique: Locomotive Scroll + GSAP

5. **Bruno Simon Portfolio** (bruno-simon.com)
   - Full 3D game-like experience
   - Physics integration
   - Technique: R3F + Cannon.js physics

**Key Patterns:**
- Pin canvas while scrolling content
- Cinematic camera movements (not just orbit)
- Subtle particle ambiance (not overwhelming)
- Material transitions (not hard cuts)
- Performance-first (60fps or nothing)

---

## 7. IMPLEMENTATION PHASES (WAVE-BASED)

### Overview: 4 Waves, Parallelizable After Wave 1

**Total Estimated Effort:** ~120-160 hours
**Timeline:** 4-6 weeks (with parallel development)

---

## WAVE 1: FOUNDATION & INFRASTRUCTURE (CRITICAL PATH)
**Duration:** 1 week | **Effort:** 20-25 hours | **Dependencies:** None

### Objective
Set up 3D infrastructure, tooling, and base canvas system with performance detection.

### Tasks

#### 1.1: Package Installation & Configuration
`ash
# Install core 3D stack
npm install three @react-three/fiber @react-three/drei
npm install gsap @studio-freight/lenis
npm install --save-dev @types/three

# Install optimization tools
npm install @react-three/postprocessing postprocessing

# Development tools
npm install --save-dev leva
`

**Files to Create:**
- 	sconfig.json - Add 3D path aliases

**Acceptance Criteria:**
- [ ] All packages installed without conflicts
- [ ] TypeScript recognizes Three.js types
- [ ] No build errors

---

#### 1.2: GPU Detection & Quality System
**Files to Create:**
- lib/three/gpu-detector.ts - Device capability detection
- lib/three/quality-settings.ts - Performance tier configurations

**Acceptance Criteria:**
- [ ] Detects WebGL support
- [ ] Identifies GPU tier (1-3)
- [ ] Returns appropriate quality settings
- [ ] Handles unsupported devices gracefully

---

#### 1.3: Adaptive Canvas Component
**Files to Create:**
- components/3d/AdaptiveCanvas.tsx - Main canvas wrapper
- components/3d/utils/FPSMonitor.tsx - Performance monitoring
- components/3d/hooks/useGPUTier.ts - React hook for GPU detection

**Acceptance Criteria:**
- [ ] Canvas renders only on client-side
- [ ] Shows fallback for unsupported devices
- [ ] Applies quality settings based on device tier
- [ ] FPS counter visible in development

---

#### 1.4: Asset Pipeline Setup
**Tasks:**
- Copy DRACO decoder to public/draco/
- Create texture compression workflow documentation
- Set up asset folder structure

**Files to Create:**
- public/draco/ - DRACO decoder files
- public/models/.gitkeep
- public/textures/.gitkeep
- lib/three/loaders.ts - Custom asset loaders

**Acceptance Criteria:**
- [ ] DRACO loader configured and working
- [ ] Folder structure created
- [ ] Asset loading utilities ready

---

#### 1.5: Smooth Scroll Setup (Lenis)
**Files to Create:**
- components/providers/SmoothScrollProvider.tsx - Lenis integration
- Update pp/layout.tsx - Wrap with provider

**Acceptance Criteria:**
- [ ] Smooth scroll works on all pages
- [ ] GSAP ScrollTrigger synced with Lenis
- [ ] Disabled on mobile (native scroll)

---

**Wave 1 Deliverables:**
✅ 3D infrastructure ready
✅ Performance detection working
✅ Canvas renders with quality tiers
✅ Asset pipeline configured
✅ Smooth scroll enabled

---

## WAVE 2: CORE 3D FEATURES (PARALLEL TRACKS)
**Duration:** 2 weeks | **Effort:** 60-70 hours | **Dependencies:** Wave 1

### Track 2A: Hero Scene (Priority: P0)
**Duration:** 1 week | **Effort:** 25-30 hours

#### Objective
Create the floating manor hero scene with particles and post-processing.

#### Tasks

**2A.1: Manor 3D Model**
- Create/source low-poly manor model
- Apply DRACO compression
- Optimize textures

**Files to Create:**
- public/models/manor.glb - Main model
- components/3d/models/ManorModel.tsx - React component

**Acceptance Criteria:**
- [ ] Model <500KB compressed
- [ ] Renders at 60fps on tier 3
- [ ] Proper materials applied

---

**2A.2: Particle System**
**Files to Create:**
- components/3d/effects/ParticleSystem.tsx - Reusable particles
- lib/shaders/particles/vertex.glsl - Particle vertex shader
- lib/shaders/particles/fragment.glsl - Particle fragment shader

**Acceptance Criteria:**
- [ ] 1200 particles on desktop, 400 on mobile
- [ ] Smooth floating animation
- [ ] Gold/olive color palette

---

**2A.3: Hero Scene Composition**
**Files to Create:**
- components/3d/scenes/HeroScene.tsx - Full scene
- components/3d/effects/VolumetricLight.tsx - Light rays

**Acceptance Criteria:**
- [ ] Manor floats gently
- [ ] Particles surround model
- [ ] Lighting matches brand aesthetic
- [ ] Post-processing (bloom, vignette) applied

---

**2A.4: Integration with Existing Hero**
**Files to Modify:**
- components/sections/hero.tsx - Add 3D canvas layer
- pp/page.tsx - Integrate HeroScene

**Acceptance Criteria:**
- [ ] 3D canvas behind content
- [ ] Text remains readable
- [ ] Fallback works without 3D
- [ ] No layout shift

---

### Track 2B: Scroll-Driven Cinematic (Priority: P0)
**Duration:** 1.5 weeks | **Effort:** 35-40 hours

#### Objective
Implement scroll-driven camera animations through multiple 3D scenes.

#### Tasks

**2B.1: GSAP ScrollTrigger Camera Control**
**Files to Create:**
- components/3d/controls/ScrollCamera.tsx - Camera controller
- components/3d/hooks/useScroll3D.ts - Hook for scroll data

**Acceptance Criteria:**
- [ ] Camera position synced to scroll
- [ ] Smooth interpolation (60fps)
- [ ] No scroll jank

---

**2B.2: Scene Sequence (5 scenes)**
**Files to Create:**
- components/3d/scenes/ScrollScene.tsx - Main scroll scene
- components/3d/models/VineyardVine.tsx - Vineyard elements
- components/3d/models/OliveBranch.tsx - Olive elements
- components/3d/models/RoomPreview.tsx - Floating room cards

**Acceptance Criteria:**
- [ ] 5 distinct camera positions
- [ ] Smooth transitions between scenes
- [ ] Objects appear/disappear at right scroll points
- [ ] Matches scroll sections in DOM

---

**2B.3: Page Structure & Pinning**
**Files to Modify:**
- pp/page.tsx - Add scroll sections
- pp/globals.css - Add scroll container styles

**Acceptance Criteria:**
- [ ] Canvas pins while scrolling
- [ ] Content scrolls normally
- [ ] Mobile experience gracefully degrades

---

**Wave 2 Parallel Execution:**
- Track 2A and 2B can run simultaneously
- Different developers or sequential with context switching
- Both depend on Wave 1 completion

**Wave 2 Deliverables:**
✅ Hero scene with 3D manor and particles
✅ Scroll-driven cinematic experience
✅ 5 distinct camera scenes
✅ Performance targets met (60fps desktop)

---

## WAVE 3: INTERACTIVE ELEMENTS & ROOM TOURS (PARALLEL)
**Duration:** 1.5 weeks | **Effort:** 40-50 hours | **Dependencies:** Wave 1

### Track 3A: Room Tours (Priority: P1)
**Duration:** 1 week | **Effort:** 25-30 hours

#### Objective
Implement 360° panorama room tours with interactive hotspots.

#### Tasks

**3A.1: Panorama Viewer**
**Files to Create:**
- components/3d/scenes/PanoramaRoom.tsx - 360° viewer
- components/3d/ui/Hotspot.tsx - Interactive markers
- components/3d/controls/TouchOrbit.tsx - Mobile-friendly controls

**Acceptance Criteria:**
- [ ] Loads 360° images
- [ ] Smooth orbit controls
- [ ] Hotspots clickable
- [ ] Mobile touch gestures work

---

**3A.2: Room Integration**
**Files to Modify:**
- pp/accommodation/[slug]/page.tsx - Add 3D viewer
- components/sections/room-card.tsx - Add "View in 3D" button

**Public Assets:**
- public/textures/panoramas/chenin-suite-360.jpg
- public/textures/panoramas/chardonnay-suite-360.jpg
- public/textures/panoramas/shiraz-suite-360.jpg

**Acceptance Criteria:**
- [ ] Each room has 360° view
- [ ] Smooth transition from page to viewer
- [ ] Exit button returns to page
- [ ] Fallback to regular images

---

### Track 3B: Interactive 3D Elements (Priority: P1)
**Duration:** 1 week | **Effort:** 20-25 hours

#### Objective
Create interactive 3D objects for activities and experience pages.

#### Tasks

**3B.1: Wine Bottle Configurator**
**Files to Create:**
- components/3d/models/WineBottle.tsx - Interactive bottle
- public/models/wine-bottle.glb - Model

**Acceptance Criteria:**
- [ ] Bottle rotates on hover
- [ ] Click to inspect (full rotation)
- [ ] Realistic glass material
- [ ] <100KB file size

---

**3B.2: Olive Branch & Garden Elements**
**Files to Create:**
- components/3d/models/OliveBranch.tsx
- components/3d/effects/FloatingElements.tsx
- public/models/olive-branch.glb

**Acceptance Criteria:**
- [ ] Gentle floating animation
- [ ] Used in activities page
- [ ] Organic, natural movement

---

**3B.3: Integration with Pages**
**Files to Modify:**
- pp/activities/page.tsx - Add 3D elements
- pp/vinces-favourites/page.tsx - Add wine bottle

**Acceptance Criteria:**
- [ ] 3D elements enhance content
- [ ] Not distracting or overwhelming
- [ ] Performance maintained

---

**Wave 3 Deliverables:**
✅ 360° room tours working
✅ Interactive wine bottle
✅ Ambient 3D elements on key pages
✅ Touch-friendly controls

---

## WAVE 4: POLISH & OPTIMIZATION (SEQUENTIAL)
**Duration:** 1 week | **Effort:** 20-30 hours | **Dependencies:** Waves 2 & 3

### Objective
Polish animations, optimize performance, and add final Awwwards-level details.

#### Tasks

**4.1: Performance Optimization**
- Bundle analysis and code splitting
- Texture compression audit
- LOD implementation for models
- Memory leak detection

**Acceptance Criteria:**
- [ ] All scenes maintain 60fps on tier 3
- [ ] Mobile maintains 30fps
- [ ] Bundle size <500KB for 3D code
- [ ] No memory leaks

---

**4.2: Advanced Effects**
**Files to Create:**
- components/3d/effects/DepthOfField.tsx - Cinematic focus
- components/3d/effects/ChromaticAberration.tsx - Lens effect
- lib/shaders/postprocessing/custom-effects.glsl

**Acceptance Criteria:**
- [ ] Tier 3 devices get premium effects
- [ ] Subtle and tasteful (not overdone)
- [ ] Can be toggled off for tier 2

---

**4.3: Custom Cursor & Micro-interactions**
**Files to Create:**
- components/3d/ui/CustomCursor.tsx
- components/3d/effects/MagneticElement.tsx

**Acceptance Criteria:**
- [ ] Cursor responds to 3D hovers
- [ ] Elements have magnetic attraction
- [ ] Smooth animations

---

**4.4: Page Transitions (OPTIONAL)**
**Files to Create:**
- components/3d/transitions/PageTransition.tsx
- lib/shaders/liquid-morph.glsl

**Acceptance Criteria:**
- [ ] Smooth transitions between pages
- [ ] Liquid morph effect working
- [ ] No route change delay

---

**4.5: Testing & Browser Compatibility**
- Test on Safari, Firefox, Chrome
- Test on iOS, Android
- Test on low-end devices
- Fallback verification

**Acceptance Criteria:**
- [ ] Works on all modern browsers
- [ ] Graceful degradation on old browsers
- [ ] Mobile performance acceptable
- [ ] Fallbacks tested

---

**Wave 4 Deliverables:**
✅ Performance optimized
✅ Advanced effects polished
✅ Custom cursor and interactions
✅ Cross-browser tested
✅ Production-ready

---

## IMPLEMENTATION TIMELINE

\\\
Week 1: [████████████████████] Wave 1: Foundation (20-25h)
        └─ BLOCKING: All other waves depend on this

Week 2: [████████████] Track 2A: Hero Scene (25-30h)
        [████████████████] Track 2B: Scroll Cinematic (35-40h)
        └─ PARALLEL: Can run simultaneously

Week 3: [████████████] Track 3A: Room Tours (25-30h)
        [████████████] Track 3B: Interactive Elements (20-25h)
        └─ PARALLEL: Can run simultaneously
        └─ Completes Track 2B if needed

Week 4: [████████████████] Wave 4: Polish & Optimization (20-30h)
        └─ SEQUENTIAL: Requires Waves 2 & 3 complete

TOTAL: 4 weeks, 120-160 hours
\\\

---

## PRIORITY MATRIX

| Wave | Track | Priority | Impact | Effort | Risk |
|------|-------|----------|--------|--------|------|
| 1 | Foundation | P0 | Critical | 25h | Low |
| 2A | Hero Scene | P0 | High | 30h | Medium |
| 2B | Scroll Cinematic | P0 | High | 40h | Medium |
| 3A | Room Tours | P1 | Medium | 30h | Low |
| 3B | Interactive Elements | P1 | Medium | 25h | Low |
| 4 | Polish | P2 | Medium | 30h | Low |

**P0 = Must Have (MVP)**
**P1 = Should Have (Post-MVP)**
**P2 = Nice to Have (Enhancement)**

---

## 8. RISK ASSESSMENT & MITIGATIONS

### 8.1 Performance Risks

#### Risk: 3D Performance Degrades on Mid-Tier Devices
**Likelihood:** Medium | **Impact:** High

**Mitigation Strategy:**
1. **Quality Tiers:** Implement automatic detection and quality downgrade
2. **Performance Budget:** Enforce strict limits (see Section 3)
3. **Progressive Enhancement:** Site works perfectly without 3D
4. **Monitoring:** Real-time FPS monitoring in dev, analytics in prod

`	sx
// Example: Automatic quality downgrade
useFrame(() => {
  const fps = calculateFPS()
  
  if (fps < 30 && currentTier > 1) {
    // Automatically reduce quality
    setCurrentTier(currentTier - 1)
    console.warn('Performance degraded, reducing quality tier')
  }
})
`

---

#### Risk: Bundle Size Too Large (First Load)
**Likelihood:** Medium | **Impact:** Medium

**Mitigation Strategy:**
1. **Code Splitting:** Lazy load 3D scenes per page
2. **Tree Shaking:** Import only used Three.js modules
3. **Dynamic Imports:** Load 3D only when needed
4. **DRACO Compression:** Use for all models

**Bundle Budget Enforcement:**
`json
// next.config.ts
export default {
  experimental: {
    optimizePackageImports: ['three', '@react-three/fiber', '@react-three/drei']
  }
}
`

**Target Bundles:**
- Initial: <200KB (3D infrastructure)
- Per Scene: <100KB (code-split)
- Assets: Lazy loaded, progressively

---

#### Risk: Memory Leaks from 3D Assets
**Likelihood:** Medium | **Impact:** High

**Mitigation Strategy:**
1. **Dispose Pattern:** Always dispose geometries/materials on unmount
2. **Asset Caching:** Use drei's built-in caching
3. **Memory Profiling:** Regular Chrome DevTools memory snapshots
4. **Automated Testing:** Memory leak detection in tests

`	sx
// Standard disposal pattern
useEffect(() => {
  return () => {
    scene.traverse((object) => {
      if (object.geometry) object.geometry.dispose()
      if (object.material) {
        if (Array.isArray(object.material)) {
          object.material.forEach(m => m.dispose())
        } else {
          object.material.dispose()
        }
      }
    })
  }
}, [scene])
`

---

### 8.2 Compatibility Risks

#### Risk: Safari/iOS WebGL Issues
**Likelihood:** High | **Impact:** Medium

**Known Issues:**
- Safari has stricter WebGL limits
- iOS limits texture sizes to 4096x4096
- Some shader features unsupported

**Mitigation Strategy:**
1. **Test Early:** Test on Safari/iOS from Wave 1
2. **Texture Limits:** Max 2K textures for mobile
3. **Shader Compatibility:** Use WebGL 1.0 features only
4. **Fallback Detection:** Detect iOS and apply conservative settings

`	sx
const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)

if (isSafari || isIOS) {
  // Apply conservative settings
  settings.textureSize = 2048
  settings.postProcessing = false
}
`

---

#### Risk: WebGL Not Supported
**Likelihood:** Low | **Impact:** High

**Mitigation Strategy:**
1. **Graceful Degradation:** Full 2D fallback experience
2. **Detection:** Check WebGL support before mounting Canvas
3. **Messaging:** Clear indication when 3D not available

`	sx
// Always provide fallback
{isWebGLSupported ? (
  <Canvas>
    <HeroScene />
  </Canvas>
) : (
  <div className="relative h-screen">
    <Image src="/images/hero-fallback.jpg" alt="Manor" fill />
    {/* Same content overlay */}
  </div>
)}
`

---

### 8.3 Development Risks

#### Risk: 3D Asset Pipeline Complexity
**Likelihood:** Medium | **Impact:** Medium

**Challenges:**
- Creating/sourcing 3D models
- Optimizing assets
- Managing multiple formats

**Mitigation Strategy:**
1. **Start Simple:** Use placeholder models initially
2. **Asset Library:** Use free models from Sketchfab (CC license)
3. **Optimization Tools:** Document workflow (see Section 3.3)
4. **Designer Collaboration:** If available, work with 3D designer

**Recommended Sources:**
- Sketchfab (free CC models)
- Poly Haven (free HDRIs and textures)
- TurboSquid (paid, high quality)
- Custom modeling (if budget allows)

---

#### Risk: Scope Creep (Too Ambitious)
**Likelihood:** High | **Impact:** High

**Mitigation Strategy:**
1. **Phased Approach:** Wave 1-2 = MVP, Wave 3-4 = Enhancement
2. **MVP Definition:** Hero scene + scroll cinematic = launch ready
3. **Optional Features:** Room tours, page transitions = post-launch
4. **Time Boxing:** Allocate fixed time per wave

**MVP vs. Full Feature Set:**
`
MVP (Waves 1-2):
✅ Hero scene with particles
✅ Scroll-driven camera
✅ Basic 3D elements
🚀 Launch Ready

Enhanced (Waves 3-4):
➕ Room tours
➕ Interactive elements
➕ Page transitions
🎨 Award-worthy
`

---

### 8.4 UX/Design Risks

#### Risk: 3D Distracts from Content
**Likelihood:** Medium | **Impact:** High

**Mitigation Strategy:**
1. **Subtlety First:** 3D enhances, not dominates
2. **Content Priority:** Text/CTA always readable
3. **User Testing:** Get feedback on distraction level
4. **Toggle Option:** Consider "Reduce Motion" respect

**Design Principles:**
- 3D is background layer (z-index: 0)
- Content remains sharp and readable
- Animations subtle, not flashy
- Performance over spectacle

---

#### Risk: Poor Mobile Experience
**Likelihood:** High | **Impact:** High

**Mitigation Strategy:**
1. **Mobile-First Testing:** Test on actual devices, not just emulators
2. **Simplified 3D:** Reduce complexity on mobile
3. **Touch Interactions:** Ensure touch gestures work
4. **Battery Consideration:** Monitor power consumption

**Mobile-Specific Settings:**
- Lower particle counts (400 vs 1200)
- Disable post-processing
- Simpler models (LOD)
- Native scroll (no smooth scroll hijacking)

---

### 8.5 SEO & Accessibility Risks

#### Risk: SEO Impact from Client-Side 3D
**Likelihood:** Low | **Impact:** Medium

**Mitigation Strategy:**
1. **SSR Content:** All text/content server-rendered
2. **Meta Tags:** Proper OpenGraph images (static)
3. **Semantic HTML:** 3D enhancement, not replacement
4. **Prerendering:** Consider for key pages

`	sx
// Always server-render content
export default function Page() {
  return (
    <>
      {/* SEO content - SSR */}
      <div className="relative z-10">
        <h1>Merindol Manor</h1>
        <p>Luxury accommodation...</p>
      </div>
      
      {/* 3D enhancement - Client only */}
      <ClientOnly>
        <Canvas>
          <HeroScene />
        </Canvas>
      </ClientOnly>
    </>
  )
}
`

---

#### Risk: Accessibility Issues
**Likelihood:** Medium | **Impact:** High

**Mitigation Strategy:**
1. **Keyboard Navigation:** Implement for 3D interactions
2. **Screen Reader:** Provide alt descriptions
3. **Reduced Motion:** Respect prefers-reduced-motion
4. **Focus Management:** Proper focus states

`	sx
// Respect reduced motion
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches

if (prefersReducedMotion) {
  // Disable animations
  animationSpeed = 0
  autoRotate = false
}
`

---

### 8.6 Maintenance Risks

#### Risk: Three.js/R3F Breaking Changes
**Likelihood:** Low | **Impact:** Medium

**Mitigation Strategy:**
1. **Version Pinning:** Lock major versions
2. **Update Strategy:** Test updates in dev branch
3. **Documentation:** Document custom implementations
4. **Community:** Stay updated with R3F ecosystem

`json
// package.json - Pin versions
{
  "dependencies": {
    "three": "~0.160.0",  // Tilde = patch updates only
    "@react-three/fiber": "~8.15.0",
    "@react-three/drei": "~9.95.0"
  }
}
`

---

## 9. PERFORMANCE BUDGET & TARGETS

### 9.1 Loading Performance

| Metric | Target | Maximum | Measurement |
|--------|--------|---------|-------------|
| First Contentful Paint | <1.5s | <2s | Lighthouse |
| Time to Interactive | <3s | <4s | Lighthouse |
| 3D Scene Ready | <2s | <3s | Custom metric |
| Total 3D Bundle | <500KB | <700KB | Bundle analyzer |
| Initial Page Load | <1MB | <1.5MB | Network tab |

---

### 9.2 Runtime Performance

| Metric | Desktop Target | Mobile Target | Critical |
|--------|----------------|---------------|----------|
| FPS (Tier 3) | 60fps | 30fps | ✅ Yes |
| FPS (Tier 2) | 60fps | 30fps | ✅ Yes |
| FPS (Tier 1) | 45fps | 25fps | ⚠️ Acceptable |
| Draw Calls | <100 | <50 | ✅ Yes |
| Triangles | <100K | <30K | ✅ Yes |
| Texture Memory | <100MB | <50MB | ✅ Yes |

---

### 9.3 Asset Budgets

| Asset Type | Per Asset | Total | Format |
|------------|-----------|-------|--------|
| 3D Models | <500KB | <3MB | GLB (DRACO) |
| Textures | <200KB | <2MB | KTX2/WebP |
| HDRIs | <100KB | <300KB | RGBE |
| Shaders | <5KB | <50KB | GLSL (minified) |

---

## 10. SUCCESS METRICS

### 10.1 Technical Metrics

**Performance:**
- [ ] 95% of users experience 60fps (desktop)
- [ ] 90% of users experience 30fps (mobile)
- [ ] <2% WebGL failure rate
- [ ] <5s average 3D scene load time

**Quality:**
- [ ] 0 memory leaks detected
- [ ] <1% JavaScript errors related to 3D
- [ ] 100% browser compatibility (modern browsers)
- [ ] Lighthouse score >90

---

### 10.2 UX Metrics

**Engagement:**
- [ ] Increased time on page (+30% target)
- [ ] Improved scroll depth (+20% target)
- [ ] Higher click-through on 3D CTAs
- [ ] Lower bounce rate (-10% target)

**Accessibility:**
- [ ] 0 WCAG violations
- [ ] Reduced motion respected
- [ ] Keyboard navigation functional

---

### 10.3 Business Metrics

**Conversion:**
- [ ] Increased booking inquiries (+15% target)
- [ ] Higher room detail page views
- [ ] Improved brand perception (qualitative)
- [ ] Award nominations (Awwwards, FWA)

---

## 11. DEPLOYMENT CHECKLIST

### Pre-Launch
- [ ] Test on all major browsers (Chrome, Safari, Firefox, Edge)
- [ ] Test on mobile devices (iOS, Android)
- [ ] Performance audit completed
- [ ] Accessibility audit completed
- [ ] Bundle size verified
- [ ] Asset optimization verified
- [ ] Fallbacks tested
- [ ] Analytics tracking implemented

### Launch
- [ ] Feature flag ready (can disable 3D if issues)
- [ ] CDN configured for 3D assets
- [ ] Error monitoring active (Sentry/LogRocket)
- [ ] Performance monitoring active (Analytics)
- [ ] Rollback plan documented

### Post-Launch
- [ ] Monitor error rates first 48 hours
- [ ] Collect user feedback
- [ ] A/B test 3D vs. 2D (if applicable)
- [ ] Performance optimization based on real data
- [ ] Submit to Awwwards/FWA

---

## 12. CONCLUSION & NEXT STEPS

### Summary

This architecture provides a comprehensive, production-ready plan for implementing Awwwards-level 3D immersive experiences at Merindol Manor. The approach balances:

✅ **Ambition:** Cinematic 3D storytelling
✅ **Pragmatism:** Progressive enhancement, performance budgets
✅ **Maintainability:** Clean architecture, clear patterns
✅ **Scalability:** Wave-based implementation allows for iteration

### Recommended Approach

**For MVP Launch (4-6 weeks):**
1. Complete Waves 1-2 (Hero + Scroll Cinematic)
2. Launch with core 3D experience
3. Gather feedback and performance data

**Post-Launch Enhancements (4-6 weeks):**
1. Implement Waves 3-4 (Room Tours + Polish)
2. Optimize based on real-world data
3. Submit to Awwwards/FWA

### Key Success Factors

1. **Performance First:** Never compromise on 60fps
2. **Progressive Enhancement:** 2D experience must be excellent
3. **Test Early, Test Often:** Real devices, not just dev machines
4. **Stay Subtle:** 3D enhances brand, not overwhelms it
5. **Measure Everything:** FPS, load times, engagement metrics

---

## APPENDIX A: REFERENCE LINKS

### Documentation
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber
- Three.js Docs: https://threejs.org/docs/
- GSAP ScrollTrigger: https://greensock.com/scrolltrigger/
- Lenis Smooth Scroll: https://github.com/studio-freight/lenis

### Learning Resources
- Three.js Journey: https://threejs-journey.com/
- React Three Fiber Tutorials: https://www.youtube.com/@0xca0a
- Awwwards Code Examples: https://www.awwwards.com/websites/web-gl/

### Asset Libraries
- Sketchfab: https://sketchfab.com/ (3D models)
- Poly Haven: https://polyhaven.com/ (HDRIs, textures)
- glTF Sample Models: https://github.com/KhronosGroup/glTF-Sample-Models

### Tools
- gltf-pipeline: https://github.com/CesiumGS/gltf-pipeline
- Bundle Analyzer: https://www.npmjs.com/package/@next/bundle-analyzer
- Chrome DevTools 3D Layers: Built-in

---

## APPENDIX B: CODE SNIPPETS LIBRARY

### Complete Hero Scene Example
`	sx
// components/3d/scenes/HeroScene.tsx
'use client'

import { Canvas } from '@react-three/fiber'
import { Environment, Float, OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { Suspense } from 'react'
import { ManorModel } from '../models/ManorModel'
import { ParticleSystem } from '../effects/ParticleSystem'

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 2, 10], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} />
          <spotLight 
            position={[-10, 5, -5]} 
            intensity={0.6} 
            color="#D4A574" 
            angle={0.6}
            penumbra={0.5}
          />
          
          {/* Environment */}
          <Environment preset="sunset" />
          <fog attach="fog" args={['#FAF8F5', 15, 30]} />
          
          {/* 3D Content */}
          <Float
            speed={1.5}
            rotationIntensity={0.2}
            floatIntensity={0.5}
          >
            <ManorModel />
          </Float>
          
          <ParticleSystem 
            count={1200} 
            spread={15}
            color="#D4A574"
          />
          
          {/* Post-processing */}
          <EffectComposer>
            <Bloom 
              luminanceThreshold={0.9} 
              intensity={0.5} 
              radius={0.4}
            />
            <Vignette offset={0.3} darkness={0.5} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}
`

---

**END OF SPECIFICATION**

*Document Version: 1.0*
*Last Updated: 2024*
*Author: Architecture & Planning Agent*
*Project: Merindol Manor 3D Immersive Experience*

---
