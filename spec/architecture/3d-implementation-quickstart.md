# 3D IMPLEMENTATION QUICK START GUIDE

## For Developers: Getting Started with Wave 1

This is a condensed, actionable guide to implement **Wave 1: Foundation** in the first week.

---

## Day 1: Package Installation & Setup (4 hours)

### Step 1: Install Dependencies

```bash
# Core 3D stack
npm install three @react-three/fiber @react-three/drei
npm install @types/three --save-dev

# Animation & scroll
npm install gsap @studio-freight/lenis

# Post-processing (optional for Wave 1, required for Wave 2)
npm install @react-three/postprocessing postprocessing

# Dev tools
npm install leva --save-dev
```

### Step 2: Update tsconfig.json

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"],
      "@/3d/*": ["./components/3d/*"],
      "@/lib/three/*": ["./lib/three/*"]
    }
  }
}
```

### Step 3: Create Directory Structure

```bash
# Create all necessary directories
mkdir -p components/3d/{scenes,models,effects,controls,ui,hooks,utils}
mkdir -p lib/three
mkdir -p lib/shaders
mkdir -p public/{models,textures,draco}
```

### Step 4: Copy DRACO Decoder

```bash
# Copy DRACO files to public directory
cp -r node_modules/three/examples/jsm/libs/draco public/
```

**Verification:**
- [ ] All packages installed
- [ ] No TypeScript errors
- [ ] Directory structure created
- [ ] DRACO files in public/draco/

---

## Day 2: GPU Detection System (4-5 hours)

### Create: `lib/three/gpu-detector.ts`

```typescript
export interface GPUTier {
  tier: 1 | 2 | 3 | 'unsupported'
  isMobile: boolean
  fps: number
}

export function detectGPUTier(): GPUTier {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
  
  if (!gl) {
    return { tier: 'unsupported', isMobile: false, fps: 0 }
  }
  
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
  
  const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
  const renderer = debugInfo 
    ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
    : ''
  
  if (isMobile) {
    if (/Apple GPU|Mali-G7/.test(renderer)) {
      return { tier: 2, isMobile: true, fps: 30 }
    }
    return { tier: 1, isMobile: true, fps: 30 }
  } else {
    if (/NVIDIA|AMD Radeon|Intel Iris/.test(renderer)) {
      return { tier: 3, isMobile: false, fps: 60 }
    }
    return { tier: 2, isMobile: false, fps: 60 }
  }
}
```

### Create: `lib/three/quality-settings.ts`

```typescript
export interface QualitySettings {
  enabled: boolean
  dpr: number
  antialias: boolean
  shadows: boolean
  particles: number
  postProcessing: boolean
  textureSize: number
}

export const QUALITY_PRESETS: Record<string, QualitySettings> = {
  unsupported: {
    enabled: false,
    dpr: 1,
    antialias: false,
    shadows: false,
    particles: 0,
    postProcessing: false,
    textureSize: 512
  },
  tier1: {
    enabled: true,
    dpr: 1,
    antialias: false,
    shadows: false,
    particles: 400,
    postProcessing: false,
    textureSize: 1024
  },
  tier2: {
    enabled: true,
    dpr: 1.5,
    antialias: true,
    shadows: true,
    particles: 800,
    postProcessing: true,
    textureSize: 2048
  },
  tier3: {
    enabled: true,
    dpr: 2,
    antialias: true,
    shadows: true,
    particles: 1500,
    postProcessing: true,
    textureSize: 4096
  }
}

export function getQualitySettings(tier: 'unsupported' | 1 | 2 | 3): QualitySettings {
  const key = tier === 'unsupported' ? 'unsupported' : `tier${tier}`
  return QUALITY_PRESETS[key] || QUALITY_PRESETS.tier1
}
```

### Create: `components/3d/hooks/useGPUTier.ts`

```typescript
'use client'

import { useEffect, useState } from 'react'
import { detectGPUTier, type GPUTier } from '@/lib/three/gpu-detector'
import { getQualitySettings, type QualitySettings } from '@/lib/three/quality-settings'

export function useGPUTier() {
  const [tier, setTier] = useState<GPUTier | null>(null)
  const [settings, setSettings] = useState<QualitySettings | null>(null)
  
  useEffect(() => {
    const detected = detectGPUTier()
    const quality = getQualitySettings(detected.tier)
    
    setTier(detected)
    setSettings(quality)
    
    console.log('GPU Tier:', detected.tier, 'Settings:', quality)
  }, [])
  
  return { tier, settings, isLoading: !tier }
}
```

**Test:**
```bash
npm run dev
# Open browser console, should see GPU tier detected
```

---

## Day 3: Adaptive Canvas Component (5-6 hours)

### Create: `components/3d/AdaptiveCanvas.tsx`

```typescript
'use client'

import { Canvas } from '@react-three/fiber'
import { ReactNode, Suspense } from 'react'
import { useGPUTier } from './hooks/useGPUTier'

interface AdaptiveCanvasProps {
  children: ReactNode
  fallback: ReactNode
  className?: string
}

export function AdaptiveCanvas({ children, fallback, className = '' }: AdaptiveCanvasProps) {
  const { tier, settings, isLoading } = useGPUTier()
  
  // Show fallback while detecting or if unsupported
  if (isLoading || !settings?.enabled) {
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
      <Suspense fallback={null}>
        {children}
      </Suspense>
    </Canvas>
  )
}
```

### Create: `components/3d/utils/FPSMonitor.tsx`

```typescript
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
  
  if (process.env.NODE_ENV !== 'development') return null
  
  return (
    <group>
      {/* This renders in 3D space but we'll use HTML overlay */}
    </group>
  )
}

// Separate HTML component
export function FPSDisplay() {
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
  
  if (process.env.NODE_ENV !== 'development') return null
  
  const color = fps < 30 ? 'bg-red-500' : fps < 50 ? 'bg-yellow-500' : 'bg-green-500'
  
  return (
    <div className={`fixed top-4 right-4 z-50 px-4 py-2 rounded ${color} text-white font-mono text-sm`}>
      FPS: {fps}
    </div>
  )
}
```

### Test Scene: `components/3d/scenes/TestScene.tsx`

```typescript
'use client'

import { OrbitControls } from '@react-three/drei'
import { FPSMonitor } from '../utils/FPSMonitor'

export function TestScene() {
  return (
    <>
      <OrbitControls />
      <FPSMonitor />
      
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      
      {/* Test cube */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#5C6B4F" />
      </mesh>
      
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#FAF8F5" />
      </mesh>
    </>
  )
}
```

### Test in a Page: Create `app/test-3d/page.tsx`

```typescript
'use client'

import { AdaptiveCanvas } from '@/components/3d/AdaptiveCanvas'
import { TestScene } from '@/components/3d/scenes/TestScene'
import Image from 'next/image'

export default function Test3DPage() {
  return (
    <main className="relative h-screen">
      {/* 3D Canvas */}
      <AdaptiveCanvas
        fallback={
          <div className="absolute inset-0 bg-manor-stone-50 flex items-center justify-center">
            <p className="text-manor-olive-700">3D not supported on this device</p>
          </div>
        }
        className="absolute inset-0"
      >
        <TestScene />
      </AdaptiveCanvas>
      
      {/* Overlay content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white bg-black/50 p-8 rounded">
          <h1 className="text-4xl font-display mb-4">3D Test Scene</h1>
          <p>Rotate the cube with your mouse</p>
        </div>
      </div>
    </main>
  )
}
```

**Test:**
```bash
npm run dev
# Navigate to /test-3d
# Should see rotating cube with FPS counter
```

---

## Day 4: Smooth Scroll Setup (4 hours)

### Create: `components/providers/SmoothScrollProvider.tsx`

```typescript
'use client'

import { useEffect, ReactNode } from 'react'
import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
      smoothTouch: false, // Disabled on mobile
    })
    
    lenis.on('scroll', ScrollTrigger.update)
    
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    
    gsap.ticker.lagSmoothing(0)
    
    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])
  
  return <>{children}</>
}
```

### Update: `app/layout.tsx`

```typescript
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
```

**Test:**
```bash
# Navigate through site, scroll should feel smoother
# Mobile should maintain native scroll
```

---

## Day 5: Asset Loaders & Documentation (3-4 hours)

### Create: `lib/three/loaders.ts`

```typescript
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader'
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader'

// Singleton loaders
let gltfLoader: GLTFLoader | null = null
let rgbeLoader: RGBELoader | null = null

export function getGLTFLoader(): GLTFLoader {
  if (!gltfLoader) {
    const dracoLoader = new DRACOLoader()
    dracoLoader.setDecoderPath('/draco/')
    
    gltfLoader = new GLTFLoader()
    gltfLoader.setDRACOLoader(dracoLoader)
  }
  
  return gltfLoader
}

export function getRGBELoader(): RGBELoader {
  if (!rgbeLoader) {
    rgbeLoader = new RGBELoader()
  }
  
  return rgbeLoader
}
```

### Create: `components/3d/utils/AssetPreloader.tsx`

```typescript
'use client'

import { useGLTF } from '@react-three/drei'
import { useEffect } from 'react'

const CRITICAL_ASSETS = [
  // Add model paths as you create them
  // '/models/manor.glb',
]

export function AssetPreloader() {
  useEffect(() => {
    // Preload critical assets
    CRITICAL_ASSETS.forEach(path => {
      useGLTF.preload(path)
    })
  }, [])
  
  return null
}
```

### Document Asset Optimization Workflow

Create: `docs/3d-asset-workflow.md`

```markdown
# 3D Asset Optimization Workflow

## Model Optimization

1. **Export from 3D Software (Blender/C4D)**
   - Format: GLB (binary GLTF)
   - Enable DRACO compression in export
   - Target polycount: <50K triangles

2. **Additional Compression (if needed)**
   ```bash
   npx gltf-pipeline -i input.glb -o output.glb -d
   ```

3. **Verify Size**
   - Target: <500KB per model
   - Check in browser DevTools Network tab

## Texture Optimization

1. **Resize Textures**
   - Desktop: 2K max (2048x2048)
   - Mobile: 1K max (1024x1024)

2. **Convert to WebP/KTX2**
   ```bash
   # Use Squoosh CLI or similar
   npx @squoosh/cli --webp auto input.png
   ```

3. **Compress**
   - Target: <200KB per texture

## Testing Checklist

- [ ] Model loads in <2s
- [ ] No missing textures
- [ ] Materials look correct
- [ ] File size within budget
```

---

## Wave 1 Completion Checklist

### Technical Verification
- [ ] All packages installed and working
- [ ] GPU detection accurately identifies devices
- [ ] Quality tiers properly applied
- [ ] Canvas renders without errors
- [ ] FPS monitor shows stable frame rates
- [ ] Smooth scroll feels natural (desktop)
- [ ] Asset loaders configured
- [ ] Test scene renders correctly

### Code Quality
- [ ] TypeScript has no errors
- [ ] ESLint passes
- [ ] Console has no warnings
- [ ] File structure matches spec

### Documentation
- [ ] Asset workflow documented
- [ ] Team knows how to add 3D scenes
- [ ] Performance budgets understood

---

## Next Steps: Wave 2

Once Wave 1 is complete and verified:

1. **Track 2A:** Start building HeroScene
   - Source/create manor model
   - Implement particle system
   - Add post-processing

2. **Track 2B:** Start scroll cinematics
   - Plan camera path
   - Create scene sequence
   - Integrate with page scroll

**Estimated Start Date:** Week 2, Day 1

---

## Troubleshooting Common Issues

### "Cannot find module 'three'"
```bash
npm install --force
# or
rm -rf node_modules package-lock.json && npm install
```

### Canvas not rendering
- Check browser console for WebGL errors
- Verify Canvas is client-side only ('use client')
- Check if device supports WebGL

### Performance issues
- Verify GPU tier detection working
- Check FPS monitor
- Reduce particle count
- Disable post-processing temporarily

### Smooth scroll conflicts
- Ensure no other scroll libraries installed
- Check for CSS `overflow: hidden` on body
- Verify Lenis initialized after DOM ready

---

## Support Resources

- React Three Fiber Docs: https://docs.pmnd.rs/react-three-fiber
- Three.js Examples: https://threejs.org/examples/
- GSAP Forums: https://greensock.com/forums/
- Team Discord: [Your channel]

---

**End of Quick Start Guide**
