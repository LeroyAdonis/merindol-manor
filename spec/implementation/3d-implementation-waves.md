# 3D IMMERSIVE IMPLEMENTATION WAVES PLAN
## Merindol Manor - Phased Rollout Strategy

**Document Version:** 1.0  
**Created:** 2026-01-26  
**Status:** READY FOR IMPLEMENTATION  
**Estimated Total Duration:** 8 weeks  
**Target Launch:** Week 9

---

## Table of Contents

1. [Executive Overview](#executive-overview)
2. [Wave 1: Foundation (Weeks 1-2)](#wave-1-foundation-weeks-1-2)
3. [Wave 2: Hero Experience (Weeks 3-4)](#wave-2-hero-experience-weeks-3-4)
4. [Wave 3: Interactive Components (Weeks 5-6)](#wave-3-interactive-components-weeks-5-6)
5. [Wave 4: Polish & Performance (Weeks 7-8)](#wave-4-polish--performance-weeks-7-8)
6. [Dependency Graph](#dependency-graph)
7. [Risk Management](#risk-management)
8. [Performance Budgets](#performance-budgets)
9. [Success Metrics](#success-metrics)
10. [Rollback Strategy](#rollback-strategy)

---

## Executive Overview

### Strategic Context

This implementation plan transforms the Merindol Manor website from a functional Next.js site into an Awwwards-worthy immersive 3D experience. The plan is based on:

- **Product Strategy:** 47 identified gaps, 23 prioritized opportunities
- **Technical Architecture:** React Three Fiber + GSAP stack
- **Design System:** Existing manor color palette with 3D depth enhancements
- **Skills Library:** 63 technical capabilities mapped to implementation phases

### Wave Structure Philosophy

Each wave is designed to:
- **Deliver value independently** - Can ship after each wave
- **Build progressively** - Each wave depends only on completed waves
- **Fail gracefully** - Fallbacks ensure site never breaks
- **Maintain performance** - Core Web Vitals stay green throughout

### Key Principles

1. **Progressive Enhancement:** 2D fallbacks for all 3D features
2. **Mobile-First 3D:** Touch interactions, reduced complexity on mobile
3. **Performance First:** <1.5s FCP, maintain 60fps desktop / 30fps mobile
4. **Accessibility Mandatory:** WCAG 2.1 AA compliance with reduced motion support

---


## Wave 1: Foundation (Weeks 1-2)

### Goal
Establish bulletproof 3D infrastructure without breaking existing site. Zero visual changes for users, but complete foundation ready for Wave 2.

### Strategic Importance
- **Blocking:** All future waves depend on this
- **Risk Level:** LOW - No user-facing changes
- **Rollback Complexity:** EASY - Feature flagged

---

### Tasks Breakdown

#### 1.1: Package Installation & Configuration (Day 1) - **4 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** None  

**Technical Tasks:**
```bash
# Install core 3D stack
npm install three@^0.160.0 @react-three/fiber@^8.15.0 @react-three/drei@^9.95.0
npm install @react-three/postprocessing@^2.16.0 postprocessing@^6.34.0
npm install @types/three --save-dev

# Install animation libraries
npm install gsap@^3.12.5 @gsap/react@^2.1.0
npm install @studio-freight/lenis@^1.0.42

# Install optimization tools
npm install zustand@^4.5.0
npm install leva@^0.9.35 --save-dev
```


**Configuration Files to Create/Modify:**

1. **tsconfig.json** - Add path aliases:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"],
      "@/3d/*": ["./components/3d/*"],
      "@/lib/three/*": ["./lib/three/*"],
      "@/hooks/3d/*": ["./hooks/3d/*"]
    }
  }
}
```

2. **next.config.ts** - Configure 3D asset handling:
```typescript
const nextConfig = {
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      exclude: /node_modules/,
      use: ['raw-loader', 'glslify-loader'],
    })
    config.module.rules.push({
      test: /\.(glb|gltf)$/,
      type: 'asset/resource',
    })
    return config
  },
  experimental: {
    optimizePackageImports: ['three', '@react-three/fiber', '@react-three/drei'],
  },
}
```

**Acceptance Criteria:**
- [ ] All packages install without conflicts
- [ ] TypeScript recognizes Three.js types
- [ ] No build errors
- [ ] Dev server starts successfully

**Skills Required:** Package management (Skill #1), TypeScript configuration (Skill #3), Next.js configuration (Skill #8)

---

#### 1.2: Directory Structure Setup (Day 1) - **2 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 1.1 Complete

**Structure to Create:**
```
components/3d/
├── canvas/
│   ├── AdaptiveCanvas.tsx
│   ├── SceneWrapper.tsx
│   └── FallbackCanvas.tsx
├── effects/
│   ├── FilmGrain.tsx
│   ├── Vignette.tsx
│   └── DepthOfField.tsx
├── environment/
│   ├── Lighting.tsx
│   ├── Environment.tsx
│   └── Fog.tsx
├── particles/
│   ├── DustParticles.tsx
│   ├── MistParticles.tsx
│   └── AmbientParticles.tsx
├── objects/
│   └── .gitkeep
├── shaders/
│   ├── noise.glsl
│   └── distortion.glsl
└── hooks/
    ├── useGPUTier.ts
    ├── useScrollAnimation.ts
    └── use3DPerformance.ts

lib/three/
├── gpu-detector.ts
├── quality-settings.ts
├── asset-loader.ts
├── draco-loader-setup.ts
└── performance-monitor.ts

public/
├── models/
├── textures/
└── draco/ (DRACO decoder files)
```

**PowerShell Script:**
```powershell
# Create all directories
New-Item -ItemType Directory -Path "components/3d/canvas" -Force
New-Item -ItemType Directory -Path "components/3d/effects" -Force
New-Item -ItemType Directory -Path "components/3d/environment" -Force
New-Item -ItemType Directory -Path "components/3d/particles" -Force
New-Item -ItemType Directory -Path "components/3d/objects" -Force
New-Item -ItemType Directory -Path "components/3d/shaders" -Force
New-Item -ItemType Directory -Path "lib/three" -Force
New-Item -ItemType Directory -Path "hooks/3d" -Force
New-Item -ItemType Directory -Path "public/models" -Force
New-Item -ItemType Directory -Path "public/textures" -Force
New-Item -ItemType Directory -Path "public/draco" -Force

# Download DRACO decoders
Invoke-WebRequest -Uri "https://www.gstatic.com/draco/versioned/decoders/1.5.6/draco_decoder.wasm" -OutFile "public/draco/draco_decoder.wasm"
Invoke-WebRequest -Uri "https://www.gstatic.com/draco/versioned/decoders/1.5.6/draco_wasm_wrapper.js" -OutFile "public/draco/draco_wasm_wrapper.js"
```

**Acceptance Criteria:**
- [ ] All directories created
- [ ] DRACO files downloaded
- [ ] Structure matches architecture diagram

**Skills Required:** File system organization (Skill #2), Asset management (Skill #27)

---

#### 1.3: GPU Detection System (Day 2) - **6 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 1.1, 1.2 Complete

Create three critical files:

1. **`lib/three/gpu-detector.ts`** - Detects device GPU capabilities and assigns performance tier (1-3)
2. **`lib/three/quality-settings.ts`** - Returns appropriate settings for each tier
3. **`hooks/3d/useGPUTier.ts`** - React hook for component access

**Key Logic:**
- Tier 3 (High): RTX/AMD RX 6000+/Apple M1+ → Full features, 2x pixel ratio, 200 particles
- Tier 2 (Medium): GTX/AMD Radeon/A12-A14 → Reduced features, 1.5x pixel ratio, 100 particles  
- Tier 1 (Low): Integrated/old mobile → Minimal features, 1x pixel ratio, 30 particles

**Acceptance Criteria:**
- [ ] GPU tier correctly detected (1-3)
- [ ] Mobile devices identified
- [ ] Quality settings return appropriate config
- [ ] Hook works in React components
- [ ] Console logs GPU info in development

**Skills Required:** WebGL API (Skill #16), Performance optimization (Skill #24), React hooks (Skill #10)

---

#### 1.4: Adaptive Canvas Component (Day 2-3) - **8 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 1.3 Complete

**Files to Create:**

**`components/3d/canvas/AdaptiveCanvas.tsx`**
- Main wrapper for all 3D scenes
- Applies quality settings from GPU detection
- Handles SSR (server-side rendering) gracefully
- Shows fallback for unsupported devices

**`components/3d/canvas/FallbackCanvas.tsx`**
- Accessible 2D fallback
- Shows message for reduced motion users
- WCAG compliant

**`hooks/3d/useReducedMotion.ts`**
- Detects `prefers-reduced-motion` media query
- Returns boolean for conditional rendering

**Key Features:**
- Client-side only rendering (`'use client'`)
- Dynamic pixel ratio based on device tier
- Suspense boundaries for asset loading
- Preload component for performance

**Acceptance Criteria:**
- [ ] Canvas renders only on client-side
- [ ] Quality settings applied from GPU tier
- [ ] Fallback shown for unsupported devices
- [ ] Reduced motion preference respected
- [ ] No hydration errors

**Skills Required:** React Three Fiber (Skill #15), Client-side rendering (Skill #9), Accessibility (Skill #43)

---

#### 1.5: Performance Monitoring (Day 3) - **4 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 1.4 Complete

**Files to Create:**

**`lib/three/performance-monitor.ts`**
- FPS tracking and averaging
- Performance degradation detection
- Min/max FPS recording

**`components/3d/utils/FPSMonitor.tsx`**
- Visual FPS counter (dev only)
- Color-coded performance indicator
- Average and min FPS display

**Acceptance Criteria:**
- [ ] FPS counter visible in development
- [ ] Accurate FPS measurement
- [ ] Performance degradation detection works
- [ ] No impact on production builds

**Skills Required:** Performance monitoring (Skill #24), React Three Fiber hooks (Skill #15)

---

#### 1.6: Smooth Scroll Setup (Day 3-4) - **6 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** None (parallel with 3D setup)

**Files to Create:**

**`lib/smooth-scroll.ts`**
- Lenis smooth scroll initialization
- Desktop-only (mobile uses native scroll)
- Custom easing function (easeOutExpo)
- Singleton pattern for global access

**`hooks/3d/useSmoothScroll.ts`**
- React hook for easy integration
- Automatic cleanup on unmount

**Integration:**
- Add to `app/layout.tsx` root layout
- Provides smooth scroll for entire site
- Foundation for scroll-triggered animations in Wave 2

**Acceptance Criteria:**
- [ ] Smooth scroll works on desktop
- [ ] Native scroll preserved on mobile
- [ ] No scroll jank or stuttering
- [ ] Clean teardown on unmount

**Skills Required:** Scroll libraries (Skill #22), Performance optimization (Skill #24)

---

#### 1.7: Testing & Validation (Day 4) - **4 hours**

**Owner:** Senior Frontend + QA  
**Dependencies:** All 1.1-1.6 Complete

**Create Test Page:**

**`app/test-3d/page.tsx`**
- Simple rotating cube
- FPS monitor overlay
- GPU info display
- Quality settings debug panel

**Manual Testing Checklist:**
- [ ] Navigate to `/test-3d`
- [ ] Green cube renders and rotates
- [ ] FPS counter shows 55-60 FPS
- [ ] GPU info displays correctly
- [ ] Test on mobile (tier 1-2)
- [ ] Test with "Reduce Motion" (fallback shown)
- [ ] No console errors
- [ ] Hot reload works

**Cross-Browser Testing:**
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (macOS and iOS)
- [ ] Mobile Android Chrome

**Acceptance Criteria:**
- [ ] All manual tests pass
- [ ] Performance within budget
- [ ] No memory leaks after 5 minutes
- [ ] Works in all major browsers

**Skills Required:** Testing (Skill #38), Browser compatibility (Skill #40)

---

### Wave 1 Summary

**Total Duration:** 2 weeks (80 hours)  
**Team Size:** 1 senior frontend engineer  
**Dependencies:** None - completely independent

**Deliverables:**
- ✅ Complete 3D infrastructure installed
- ✅ GPU detection and quality tiering working
- ✅ Adaptive canvas with fallbacks
- ✅ Performance monitoring in place
- ✅ Smooth scroll implemented
- ✅ Test page validating all systems

**Success Criteria:**
- [ ] Test page renders without errors
- [ ] FPS stays above 55 on desktop, 25 on mobile
- [ ] Bundle size increase <600KB (gzipped <150KB)
- [ ] Lighthouse performance score >90
- [ ] No accessibility regressions

**Performance Budget (Wave 1):**
- Initial JS bundle: +580KB uncompressed (+145KB gzipped)
- No images/3D models yet (Wave 2)
- TBT (Total Blocking Time): <200ms
- FCP (First Contentful Paint): <1.2s

**Risk Level:** 🟢 LOW  
**Rollback Plan:** Feature flag to disable 3D imports entirely

---


## Wave 2: Hero Experience (Weeks 3-4)

### Goal
Replace static hero with cinematic 3D scroll-driven experience. This is the "wow moment" that differentiates Merindol Manor from competitors.

### Strategic Importance
- **User Impact:** HIGH - First impression determines engagement
- **Risk Level:** MEDIUM - Complex scroll animations
- **Rollback Complexity:** MEDIUM - Can revert to current hero

---

### Design Vision

**5-Scene Scroll Narrative:**
1. **Scene 1 (0%):** Manor exterior at golden hour with floating particles
2. **Scene 2 (25%):** Camera moves through garden with depth layers
3. **Scene 3 (50%):** Typography reveal with 3D text effects
4. **Scene 4 (75%):** Room interior preview with lighting transitions
5. **Scene 5 (100%):** Call-to-action with ambient animations

**Technical Approach:**
- GSAP ScrollTrigger for scroll-to-animation synchronization
- React Three Fiber for 3D scenes
- Parallax depth layers (foreground, midground, background)
- Particle systems (dust motes, atmospheric effects)
- Dynamic lighting (dawn → midday → dusk)

---

### Tasks Breakdown

#### 2.1: GSAP ScrollTrigger Integration (Day 5) - **6 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** Wave 1 Complete

**Files to Create:**

**`hooks/3d/useScrollAnimation.ts`**
```typescript
'use client'

import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimation(callback: (progress: number) => void) {
  const progressRef = useRef(0)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1, // Smooth scrubbing
      onUpdate: (self) => {
        progressRef.current = self.progress
      },
    })

    return () => trigger.kill()
  }, [])

  useFrame(() => {
    callback(progressRef.current)
  })
}
```

**`lib/gsap-config.ts`**
```typescript
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { TextPlugin } from 'gsap/TextPlugin'

export function initGSAP() {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin)

  // Configure ScrollTrigger defaults
  ScrollTrigger.defaults({
    toggleActions: 'play none none reverse',
    scroller: document.body,
  })

  // Refresh on resize (debounced)
  let resizeTimer: NodeJS.Timeout
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 250)
  })
}
```

**Acceptance Criteria:**
- [ ] ScrollTrigger registered globally
- [ ] Scroll progress (0-1) tracked accurately
- [ ] Smooth scrubbing with no lag
- [ ] Resize handling works
- [ ] Compatible with Lenis smooth scroll

**Skills Required:** GSAP ScrollTrigger (Skill #21), Animation timing (Skill #19)

---

#### 2.2: Hero 3D Scene Setup (Day 5-6) - **10 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 2.1 Complete

**Files to Create:**

**`components/3d/scenes/HeroScene.tsx`**
```typescript
'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { PerspectiveCamera, Environment } from '@react-three/drei'
import { useScrollAnimation } from '@/hooks/3d/useScrollAnimation'
import * as THREE from 'three'

export default function HeroScene() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null)
  const groupRef = useRef<THREE.Group>(null)

  useScrollAnimation((progress) => {
    if (!cameraRef.current || !groupRef.current) return

    // Camera movement through 5 scenes
    if (progress < 0.2) {
      // Scene 1: Manor exterior
      const localProgress = progress / 0.2
      cameraRef.current.position.z = THREE.MathUtils.lerp(8, 6, localProgress)
      cameraRef.current.position.y = THREE.MathUtils.lerp(2, 1.5, localProgress)
    } else if (progress < 0.4) {
      // Scene 2: Garden approach
      const localProgress = (progress - 0.2) / 0.2
      cameraRef.current.position.z = THREE.MathUtils.lerp(6, 4, localProgress)
      cameraRef.current.position.x = THREE.MathUtils.lerp(0, -1, localProgress)
    } else if (progress < 0.6) {
      // Scene 3: Typography focus
      const localProgress = (progress - 0.4) / 0.2
      cameraRef.current.position.z = THREE.MathUtils.lerp(4, 5, localProgress)
      cameraRef.current.position.y = THREE.MathUtils.lerp(1.5, 2, localProgress)
    } else if (progress < 0.8) {
      // Scene 4: Interior preview
      const localProgress = (progress - 0.6) / 0.2
      cameraRef.current.position.z = THREE.MathUtils.lerp(5, 3, localProgress)
      cameraRef.current.rotation.x = THREE.MathUtils.lerp(0, -0.2, localProgress)
    } else {
      // Scene 5: CTA
      const localProgress = (progress - 0.8) / 0.2
      cameraRef.current.position.z = THREE.MathUtils.lerp(3, 2, localProgress)
    }

    // Rotate entire scene subtly
    groupRef.current.rotation.y = progress * 0.1
  })

  return (
    <>
      <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 2, 8]} fov={75} />
      
      <group ref={groupRef}>
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        
        {/* Environment map for reflections */}
        <Environment preset="sunset" />
        
        {/* Placeholder geometry (will be replaced with actual manor model) */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[2, 3, 2]} />
          <meshStandardMaterial color="#5C6B4F" metalness={0.1} roughness={0.8} />
        </mesh>
        
        {/* Ground plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
          <planeGeometry args={[50, 50]} />
          <meshStandardMaterial color="#E8E3DB" />
        </mesh>
      </group>
    </>
  )
}
```

**Acceptance Criteria:**
- [ ] Camera moves smoothly with scroll
- [ ] 5 distinct scene transitions
- [ ] Lighting changes with progress
- [ ] No frame drops during scroll
- [ ] Works on mobile (simplified)

**Skills Required:** React Three Fiber (Skill #15), 3D scene composition (Skill #17), Camera animation (Skill #20)

---

#### 2.3: Particle Systems (Day 6-7) - **8 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 2.2 Complete

**Files to Create:**

**`components/3d/particles/DustParticles.tsx`**
```typescript
'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGPUTier } from '@/hooks/3d/useGPUTier'

interface DustParticlesProps {
  count?: number
  opacity?: number
}

export default function DustParticles({ count: propCount, opacity = 0.3 }: DustParticlesProps) {
  const { settings } = useGPUTier()
  const count = propCount || settings?.particleCount || 100
  
  const pointsRef = useRef<THREE.Points>(null)

  const [positions, scales] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20 // x
      positions[i * 3 + 1] = Math.random() * 10 // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20 // z
      
      scales[i] = Math.random() * 0.5 + 0.5
    }

    return [positions, scales]
  }, [count])

  useFrame((state) => {
    if (!pointsRef.current) return

    const time = state.clock.getElapsedTime()
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      
      // Floating animation
      positions[i3 + 1] += Math.sin(time + i) * 0.001
      
      // Reset if too high
      if (positions[i3 + 1] > 10) {
        positions[i3 + 1] = 0
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-scale"
          count={count}
          array={scales}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#D4A574"
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
```

**`components/3d/particles/MistParticles.tsx`**
- Similar structure but larger particles
- Slower movement
- Lower opacity (0.1-0.2)
- Blue-tinted color (#E8E3DB)

**Acceptance Criteria:**
- [ ] Particles visible and animating
- [ ] Performance stays >55 FPS with particles
- [ ] Particle count scales with GPU tier
- [ ] Additive blending creates glow effect

**Skills Required:** Particle systems (Skill #18), Performance optimization (Skill #24), Shader basics (Skill #26)

---

#### 2.4: Typography Animations (Day 7-8) - **8 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 2.1 Complete (parallel with 2.2-2.3)

**Files to Create:**

**`components/3d/text/HeroTitle.tsx`**
```typescript
'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText' // Requires GSAP membership

export default function HeroTitle() {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!titleRef.current) return

    // Split text into characters
    const split = new SplitText(titleRef.current, { type: 'chars' })

    // Animate each character
    gsap.from(split.chars, {
      opacity: 0,
      y: 100,
      rotateX: -90,
      stagger: 0.02,
      duration: 1,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: titleRef.current,
        start: 'top 80%',
        end: 'top 50%',
        scrub: 1,
      },
    })

    return () => {
      split.revert()
    }
  }, [])

  return (
    <h1
      ref={titleRef}
      className="text-8xl md:text-9xl font-display font-light text-white leading-none"
      style={{ perspective: '1000px' }}
    >
      Merindol Manor
    </h1>
  )
}
```

**Alternative without GSAP membership:**

**`components/sections/HeroTitleAnimated.tsx`**
```typescript
'use client'

import { motion } from 'framer-motion'

export default function HeroTitleAnimated() {
  const title = "Merindol Manor"
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 100, rotateX: -90 },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  }

  return (
    <motion.h1
      variants={container}
      initial="hidden"
      animate="show"
      className="text-8xl md:text-9xl font-display font-light text-white leading-none"
      style={{ perspective: '1000px' }}
    >
      {title.split('').map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          variants={item}
          className="inline-block"
          style={{ transformOrigin: '50% 50% -50px' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.h1>
  )
}
```

**Acceptance Criteria:**
- [ ] Characters animate in sequence
- [ ] 3D rotation effect visible
- [ ] Smooth stagger timing
- [ ] Mobile performance acceptable
- [ ] Fallback for reduced motion

**Skills Required:** Typography animation (Skill #23), GSAP or Framer Motion (Skill #11), Text splitting (Skill #23)

---

#### 2.5: Lighting System (Day 8-9) - **6 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 2.2 Complete

**Files to Create:**

**`components/3d/environment/DynamicLighting.tsx`**
```typescript
'use client'

import { useRef } from 'react'
import * as THREE from 'three'
import { useScrollAnimation } from '@/hooks/3d/useScrollAnimation'

export default function DynamicLighting() {
  const sunRef = useRef<THREE.DirectionalLight>(null)
  const ambientRef = useRef<THREE.AmbientLight>(null)

  useScrollAnimation((progress) => {
    if (!sunRef.current || !ambientRef.current) return

    // Color transitions: Golden hour → Daylight → Sunset
    if (progress < 0.33) {
      // Dawn/Golden hour
      const localProgress = progress / 0.33
      sunRef.current.color.setHex(
        THREE.Color.NAMES.orange.lerp(new THREE.Color('#FFFACD'), localProgress)
      )
      sunRef.current.intensity = THREE.MathUtils.lerp(0.6, 1.0, localProgress)
    } else if (progress < 0.66) {
      // Daylight
      const localProgress = (progress - 0.33) / 0.33
      sunRef.current.color.setHex(0xFFFFFF)
      sunRef.current.intensity = 1.2
    } else {
      // Sunset
      const localProgress = (progress - 0.66) / 0.34
      sunRef.current.color.lerp(new THREE.Color('#FF6B35'), localProgress)
      sunRef.current.intensity = THREE.MathUtils.lerp(1.2, 0.8, localProgress)
    }

    // Ambient light follows
    ambientRef.current.intensity = THREE.MathUtils.lerp(0.3, 0.5, progress)
  })

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.3} />
      <directionalLight
        ref={sunRef}
        position={[10, 10, 5]}
        intensity={0.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <hemisphereLight args={['#87CEEB', '#D4A574', 0.3]} />
    </>
  )
}
```

**Acceptance Criteria:**
- [ ] Lighting changes smoothly with scroll
- [ ] Three distinct lighting phases
- [ ] Shadows working (on Tier 2-3)
- [ ] Color temperature feels natural

**Skills Required:** Three.js lighting (Skill #17), Color theory (Design knowledge), Animation timing (Skill #19)

---

#### 2.6: Hero Component Integration (Day 9-10) - **8 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** All 2.1-2.5 Complete

**Files to Modify:**

**`components/sections/hero-3d.tsx`** (NEW)
```typescript
'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import AdaptiveCanvas from '@/components/3d/canvas/AdaptiveCanvas'
import HeroTitleAnimated from './HeroTitleAnimated'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

// Dynamically import 3D scene (code splitting)
const HeroScene = dynamic(() => import('@/components/3d/scenes/HeroScene'), {
  ssr: false,
  loading: () => <div className="w-full h-screen bg-manor-stone-50" />,
})

const DustParticles = dynamic(() => import('@/components/3d/particles/DustParticles'), {
  ssr: false,
})

export default function Hero3D() {
  return (
    <section className="relative h-[500vh]"> {/* 5x viewport height for scroll */}
      {/* Sticky 3D Canvas */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <AdaptiveCanvas className="absolute inset-0">
          <Suspense fallback={null}>
            <HeroScene />
            <DustParticles count={150} />
          </Suspense>
        </AdaptiveCanvas>

        {/* Overlay Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
          <div className="text-center px-4">
            <p className="text-manor-brass-300 text-sm tracking-[0.3em] uppercase mb-6">
              Luxury Boutique Hotel
            </p>
            
            <HeroTitleAnimated />
            
            <p className="text-white/90 text-xl md:text-2xl mt-6 max-w-2xl mx-auto font-light">
              Experience timeless elegance in the heart of Swartland wine country
            </p>

            <div className="flex gap-4 justify-center mt-12 pointer-events-auto">
              <Link
                href="/accommodation"
                className="btn-brass"
              >
                Explore Rooms
              </Link>
              <Link
                href="/contact"
                className="btn-outline-white"
              >
                Book Your Stay
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/70" />
        </div>
      </div>
    </section>
  )
}
```

**`app/page.tsx`** - Replace existing hero:
```typescript
import Hero3D from '@/components/sections/hero-3d'
// ... other imports

export default function HomePage() {
  return (
    <>
      <Hero3D />
      {/* Rest of homepage content */}
    </>
  )
}
```

**Acceptance Criteria:**
- [ ] Hero replaces existing static hero
- [ ] Scroll progress controls 3D scene
- [ ] Typography animates on load
- [ ] CTAs clickable and functional
- [ ] Smooth transitions between scenes
- [ ] Mobile shows simplified version

**Skills Required:** Component integration (Skill #9), Code splitting (Skill #25), Scroll interactions (Skill #22)

---

#### 2.7: Mobile Optimization (Day 10) - **6 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 2.6 Complete

**Files to Create:**

**`components/3d/scenes/HeroSceneMobile.tsx`**
- Simplified geometry (50% polygon count)
- No particles on Tier 1 devices
- Reduced shadow quality
- Static camera with parallax only

**Files to Modify:**

**`components/sections/hero-3d.tsx`** - Add mobile detection:
```typescript
import { useGPUTier } from '@/hooks/3d/useGPUTier'

const HeroScene = dynamic(
  () => import('@/components/3d/scenes/HeroScene'),
  { ssr: false }
)

const HeroSceneMobile = dynamic(
  () => import('@/components/3d/scenes/HeroSceneMobile'),
  { ssr: false }
)

export default function Hero3D() {
  const { gpuInfo } = useGPUTier()
  const Scene = gpuInfo?.isMobile ? HeroSceneMobile : HeroScene

  return (
    // ... render Scene component
  )
}
```

**Acceptance Criteria:**
- [ ] Mobile uses simplified scene
- [ ] FPS stays >25 on iPhone 12
- [ ] Touch scroll works smoothly
- [ ] No horizontal scroll issues
- [ ] Portrait and landscape work

**Skills Required:** Mobile optimization (Skill #42), Responsive design (Skill #6), Touch events (Skill #13)

---

#### 2.8: Testing & QA (Day 10) - **4 hours**

**Owner:** QA + Senior Engineer  
**Dependencies:** All 2.1-2.7 Complete

**Testing Checklist:**

**Functional Tests:**
- [ ] All 5 scenes render correctly
- [ ] Scroll progress maps to scene transitions
- [ ] Typography animations play smoothly
- [ ] CTAs functional
- [ ] Lighting transitions visible
- [ ] Particles animate

**Performance Tests:**
- [ ] Desktop: >55 FPS throughout scroll
- [ ] Mobile: >25 FPS
- [ ] Memory usage stable (<500MB)
- [ ] No frame drops on scroll

**Cross-Device Tests:**
- [ ] Desktop: Chrome, Firefox, Safari, Edge
- [ ] Mobile: iOS Safari, Android Chrome
- [ ] Tablet: iPad (both orientations)
- [ ] Low-end device: Shows fallback gracefully

**Acceptance Criteria:**
- [ ] All tests pass
- [ ] No console errors
- [ ] Lighthouse score >85
- [ ] Core Web Vitals green

**Skills Required:** Testing (Skill #38), Performance profiling (Skill #24)

---

### Wave 2 Summary

**Total Duration:** 2 weeks (80 hours)  
**Team Size:** 1 senior frontend engineer  
**Dependencies:** Wave 1 must be complete

**Deliverables:**
- ✅ Cinematic 5-scene hero experience
- ✅ GSAP ScrollTrigger integration
- ✅ Particle systems (dust, mist)
- ✅ Dynamic lighting system
- ✅ Typography animations
- ✅ Mobile-optimized version

**Success Criteria:**
- [ ] Hero "wow factor" achieved
- [ ] Time on homepage increases 2x
- [ ] Bounce rate decreases <40%
- [ ] Performance budget maintained
- [ ] Mobile experience acceptable

**Performance Budget (Wave 2):**
- Additional JS: +120KB (GSAP + scenes)
- 3D Assets: Manor placeholder model <200KB
- Images: Background textures <500KB (WebP)
- Total page weight: <1.8MB
- LCP (Largest Contentful Paint): <2.0s
- FID (First Input Delay): <100ms

**Risk Level:** 🟡 MEDIUM  
**Rollback Plan:** Feature flag to show original static hero, 3D loads as progressive enhancement

---


## Wave 3: Interactive Components (Weeks 5-6)

### Goal
Transform all interactive elements (cards, buttons, galleries) with 3D depth and magnetic interactions. Make the site feel tangible and responsive to user input.

### Strategic Importance
- **User Impact:** HIGH - Every interaction reinforces premium brand
- **Risk Level:** LOW - Individual components, easy to isolate issues
- **Rollback Complexity:** EASY - Components work without 3D features

---

### Design Philosophy

**Interaction Principles:**
- **Depth on Hover:** Cards lift and reveal layers beneath
- **Magnetic Attraction:** Buttons pull cursor toward them
- **Parallax Tilt:** Elements respond to mouse position with 3D rotation
- **Smooth Transitions:** All interactions feel buttery smooth (ease-out curves)
- **Touch-Friendly:** Mobile gets tap animations instead of hover

---

### Tasks Breakdown

#### 3.1: 3D Tilt Card System (Day 11-12) - **10 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** Wave 1 Complete

**Files to Create:**

**`hooks/3d/useCardTilt.ts`**
```typescript
'use client'

import { useRef, useState, useCallback } from 'react'
import { useSpring, config } from '@react-spring/web'

interface TiltOptions {
  maxTilt?: number
  perspective?: number
  scale?: number
  speed?: number
}

export function useCardTilt(options: TiltOptions = {}) {
  const {
    maxTilt = 15,
    perspective = 1000,
    scale = 1.05,
    speed = 400,
  } = options

  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const [springProps, api] = useSpring(() => ({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    config: { ...config.wobbly, duration: speed },
  }))

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * -maxTilt
    const rotateY = ((x - centerX) / centerX) * maxTilt

    api.start({
      rotateX,
      rotateY,
      scale,
    })
  }, [api, maxTilt, scale])

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false)
    api.start({
      rotateX: 0,
      rotateY: 0,
      scale: 1,
    })
  }, [api])

  const bind = {
    ref: cardRef,
    onMouseMove: handleMouseMove,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    style: {
      perspective: `${perspective}px`,
      transformStyle: 'preserve-3d' as const,
    },
  }

  return { bind, springProps, isHovered }
}
```

**`components/3d/interactive/TiltCard.tsx`**
```typescript
'use client'

import { animated } from '@react-spring/web'
import { useCardTilt } from '@/hooks/3d/useCardTilt'
import { ReactNode } from 'react'

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  scale?: number
}

export default function TiltCard({
  children,
  className = '',
  maxTilt = 10,
  scale = 1.03,
}: TiltCardProps) {
  const { bind, springProps } = useCardTilt({ maxTilt, scale })

  return (
    <animated.div
      {...bind}
      className={className}
      style={{
        transform: springProps.rotateX.to(
          (x) => `
            perspective(1000px)
            rotateX(${x}deg)
            rotateY(${springProps.rotateY.get()}deg)
            scale3d(${springProps.scale.get()}, ${springProps.scale.get()}, ${springProps.scale.get()})
          `
        ),
      }}
    >
      {children}
    </animated.div>
  )
}
```

**Acceptance Criteria:**
- [ ] Cards tilt smoothly on mouse move
- [ ] 3D perspective visible
- [ ] Scale animation on hover
- [ ] Returns to rest position on leave
- [ ] No jank or lag
- [ ] Touch devices show simple scale

**Skills Required:** React Spring (Skill #11), Mouse interactions (Skill #13), 3D transforms (CSS/Skill #7)

---

#### 3.2: Upgrade Room Cards (Day 12-13) - **8 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 3.1 Complete

**Files to Modify:**

**`components/sections/room-card.tsx`** - Add 3D tilt:
```typescript
'use client'

import TiltCard from '@/components/3d/interactive/TiltCard'
import Image from 'next/image'
import Link from 'next/link'

export default function RoomCard({ room }) {
  return (
    <TiltCard className="group cursor-pointer" maxTilt={8} scale={1.05}>
      <div className="relative overflow-hidden rounded-lg shadow-card hover:shadow-luxury transition-shadow duration-500">
        {/* Parallax Image Layer */}
        <div
          className="relative h-80 overflow-hidden"
          style={{ transform: 'translateZ(20px)' }} // Depth layer
        >
          <Image
            src={room.imageUrl}
            alt={room.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* Content Layer */}
        <div
          className="p-6 bg-white"
          style={{ transform: 'translateZ(40px)' }} // Front layer
        >
          <h3 className="text-2xl font-display text-manor-olive-700 mb-2">
            {room.name}
          </h3>
          <p className="text-manor-stone-600 mb-4 line-clamp-2">
            {room.description}
          </p>

          {/* Badge Layer */}
          <div
            className="inline-flex items-center gap-2"
            style={{ transform: 'translateZ(60px)' }} // Floating badge
          >
            <span className="text-manor-brass-600 font-medium">
              From R{room.pricePerNight}
            </span>
            <span className="text-manor-stone-400">/ night</span>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <div
          className="absolute inset-0 bg-gradient-radial from-manor-brass-300/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ transform: 'translateZ(10px)' }}
        />
      </div>
    </TiltCard>
  )
}
```

**Add Depth Layers CSS:** Update `app/globals.css`:
```css
/* 3D Depth System */
[style*="translateZ"] {
  transform-style: preserve-3d;
}

.parallax-container {
  transform-style: preserve-3d;
  perspective: 1000px;
}

/* Radial gradient for glow effects */
.bg-gradient-radial {
  background-image: radial-gradient(var(--tw-gradient-stops));
}
```

**Acceptance Criteria:**
- [ ] Room cards have 3D tilt on hover
- [ ] Image, content, and badge at different depth layers
- [ ] Glow effect visible on hover
- [ ] Mobile shows simple scale animation
- [ ] Performance stays >55 FPS with 6 cards

**Skills Required:** Component refactoring (Skill #9), CSS 3D transforms (Skill #7), Image optimization (Skill #27)

---

#### 3.3: Magnetic Buttons (Day 13) - **6 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 3.1 Complete (parallel with 3.2)

**Files to Create:**

**`hooks/3d/useMagneticButton.ts`**
```typescript
'use client'

import { useRef, useCallback } from 'react'
import gsap from 'gsap'

interface MagneticOptions {
  strength?: number
  speed?: number
  tolerance?: number
}

export function useMagneticButton(options: MagneticOptions = {}) {
  const { strength = 0.3, speed = 0.3, tolerance = 0.8 } = options
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!buttonRef.current) return

    const rect = buttonRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const deltaX = (e.clientX - centerX) * strength
    const deltaY = (e.clientY - centerY) * strength

    // Only apply if within tolerance radius
    const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2)
    const maxDistance = Math.max(rect.width, rect.height) * tolerance

    if (distance < maxDistance) {
      gsap.to(buttonRef.current, {
        x: deltaX,
        y: deltaY,
        duration: speed,
        ease: 'power2.out',
      })
    }
  }, [strength, speed, tolerance])

  const handleMouseLeave = useCallback(() => {
    if (!buttonRef.current) return

    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: speed * 1.5,
      ease: 'elastic.out(1, 0.3)',
    })
  }, [speed])

  const bind = {
    ref: buttonRef,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  }

  return bind
}
```

**`components/3d/interactive/MagneticButton.tsx`**
```typescript
'use client'

import { useMagneticButton } from '@/hooks/3d/useMagneticButton'
import { ReactNode, forwardRef } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  strength?: number
}

const MagneticButton = forwardRef<HTMLButtonElement | HTMLAnchorElement, MagneticButtonProps>(
  ({ children, className = '', onClick, href, strength = 0.3 }, externalRef) => {
    const bind = useMagneticButton({ strength })

    const commonProps = {
      ...bind,
      className: `${className} transition-shadow duration-300`,
    }

    if (href) {
      return (
        <a href={href} {...commonProps}>
          {children}
        </a>
      )
    }

    return (
      <button onClick={onClick} {...commonProps}>
        {children}
      </button>
    )
  }
)

MagneticButton.displayName = 'MagneticButton'

export default MagneticButton
```

**Update Button Styles:** Modify `app/globals.css`:
```css
/* Magnetic Button Base */
.btn-brass,
.btn-outline-white {
  @apply relative inline-flex items-center justify-center;
  @apply transition-all duration-300;
  @apply will-change-transform;
}

.btn-brass {
  @apply bg-manor-brass-500 text-white px-8 py-4 rounded;
  @apply hover:bg-manor-brass-600 hover:shadow-luxury;
}

.btn-outline-white {
  @apply border-2 border-white text-white px-8 py-4 rounded;
  @apply hover:bg-white hover:text-manor-stone-900;
}
```

**Acceptance Criteria:**
- [ ] Buttons pull toward cursor on hover
- [ ] Smooth elastic return animation
- [ ] Works with both <button> and <a> elements
- [ ] Tolerance radius prevents excessive movement
- [ ] Mobile skips magnetic effect (no mousemove)

**Skills Required:** GSAP animations (Skill #21), Advanced interactions (Skill #13), Refs in React (Skill #10)

---

#### 3.4: Custom Cursor (Day 14) - **6 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** None (parallel track)

**Files to Create:**

**`components/3d/interactive/CustomCursor.tsx`**
```typescript
'use client'

import { useEffect, useRef, useState } from 'react'
import { useSpring, animated } from '@react-spring/web'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [isPointer, setIsPointer] = useState(false)
  const [isHidden, setIsHidden] = useState(true)

  const [{ x, y, scale }, api] = useSpring(() => ({
    x: 0,
    y: 0,
    scale: 1,
    config: { tension: 300, friction: 30 },
  }))

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setIsHidden(false)
      api.start({ x: e.clientX, y: e.clientY })

      // Check if hovering over interactive element
      const target = e.target as HTMLElement
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button')

      setIsPointer(!!isInteractive)
      api.start({ scale: isInteractive ? 1.5 : 1 })
    }

    const handleMouseLeave = () => {
      setIsHidden(true)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [api])

  // Hide on mobile (touch devices)
  const isTouchDevice = typeof window !== 'undefined' && 'ontouchstart' in window
  if (isTouchDevice) return null

  return (
    <animated.div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference ${
        isHidden ? 'opacity-0' : 'opacity-100'
      } transition-opacity duration-300`}
      style={{
        x: x.to((val) => `${val}px`),
        y: y.to((val) => `${val}px`),
        transform: 'translate(-50%, -50%)',
      }}
    >
      <animated.div
        className={`w-8 h-8 border-2 border-white rounded-full transition-colors duration-200 ${
          isPointer ? 'bg-white/20' : 'bg-transparent'
        }`}
        style={{
          scale,
        }}
      />
    </animated.div>
  )
}
```

**`app/layout.tsx`** - Add cursor globally:
```typescript
import CustomCursor from '@/components/3d/interactive/CustomCursor'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
```

**CSS Updates:** Add to `app/globals.css`:
```css
/* Hide default cursor on desktop */
@media (hover: hover) {
  * {
    cursor: none !important;
  }
}
```

**Acceptance Criteria:**
- [ ] Custom cursor follows mouse smoothly
- [ ] Expands on hover over links/buttons
- [ ] Mix-blend-mode creates contrast on all backgrounds
- [ ] Hidden on mobile/touch devices
- [ ] Performance impact minimal (<2ms per frame)

**Skills Required:** Custom cursor (Skill #14), React Spring (Skill #11), CSS blend modes (Skill #7)

---

#### 3.5: Image Gallery with Depth (Day 14-15) - **8 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 3.1 Complete

**Files to Create:**

**`components/3d/interactive/DepthGallery.tsx`**
```typescript
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface DepthGalleryProps {
  images: Array<{ url: string; alt: string }>
}

export default function DepthGallery({ images }: DepthGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)
  const nextImage = () => setSelectedIndex((prev) => (prev! + 1) % images.length)
  const prevImage = () => setSelectedIndex((prev) => (prev! - 1 + images.length) % images.length)

  return (
    <>
      {/* Gallery Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <motion.div
            key={index}
            className="relative aspect-square cursor-pointer group overflow-hidden rounded-lg"
            whileHover={{ scale: 1.05 }}
            onClick={() => openLightbox(index)}
            style={{ perspective: '1000px' }}
          >
            <motion.div
              className="w-full h-full"
              whileHover={{ rotateY: 5, rotateX: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            {/* Image */}
            <motion.div
              className="relative w-[90vw] h-[90vh]"
              initial={{ scale: 0.8, rotateY: -10 }}
              animate={{ scale: 1, rotateY: 0 }}
              exit={{ scale: 0.8, rotateY: 10 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[selectedIndex].url}
                alt={images[selectedIndex].alt}
                fill
                className="object-contain"
              />
            </motion.div>

            {/* Controls */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full transition"
            >
              <X className="w-8 h-8" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/10 rounded-full transition"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-2 hover:bg-white/10 rounded-full transition"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
```

**Acceptance Criteria:**
- [ ] Gallery grid has 3D tilt on hover
- [ ] Lightbox opens with 3D entrance animation
- [ ] Keyboard navigation (arrows, escape)
- [ ] Touch swipe on mobile
- [ ] Image preloading for smooth transitions

**Skills Required:** Framer Motion (Skill #11), Modal management (Skill #9), Touch gestures (Skill #13)

---

#### 3.6: Testimonial Cards with Depth (Day 15) - **6 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 3.1 Complete

**Files to Modify:**

**`components/sections/testimonial-card.tsx`** - Add 3D depth:
```typescript
'use client'

import TiltCard from '@/components/3d/interactive/TiltCard'
import Image from 'next/image'
import { Quote } from 'lucide-react'

export default function TestimonialCard({ testimonial }) {
  return (
    <TiltCard maxTilt={6} scale={1.02}>
      <div className="relative bg-white p-8 rounded-lg shadow-card hover:shadow-luxury transition-shadow duration-500">
        {/* Quote Icon - Floating Layer */}
        <div
          className="absolute -top-4 left-8 bg-manor-brass-500 p-4 rounded-full shadow-lg"
          style={{ transform: 'translateZ(60px)' }}
        >
          <Quote className="w-6 h-6 text-white" />
        </div>

        {/* Content Layer */}
        <div className="mt-8" style={{ transform: 'translateZ(40px)' }}>
          <p className="text-manor-stone-700 text-lg italic leading-relaxed mb-6">
            "{testimonial.content}"
          </p>

          <div className="flex items-center gap-4">
            {/* Avatar - Front Layer */}
            <div
              className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-manor-brass-300"
              style={{ transform: 'translateZ(80px)' }}
            >
              <Image
                src={testimonial.avatarUrl}
                alt={testimonial.guestName}
                fill
                className="object-cover"
              />
            </div>

            <div>
              <p className="font-medium text-manor-olive-700">
                {testimonial.guestName}
              </p>
              <p className="text-sm text-manor-stone-500">
                {testimonial.location}
              </p>
            </div>
          </div>
        </div>

        {/* Background Glow */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-manor-brass-100/30 via-transparent to-manor-olive-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg pointer-events-none"
          style={{ transform: 'translateZ(10px)' }}
        />
      </div>
    </TiltCard>
  )
}
```

**Acceptance Criteria:**
- [ ] Testimonials tilt on hover
- [ ] Quote icon, avatar, content at different depths
- [ ] Glow effect on hover
- [ ] Smooth transitions
- [ ] Mobile shows simple scale

**Skills Required:** Component refactoring (Skill #9), 3D layering (Skill #7)

---

#### 3.7: Activity Cards Enhancement (Day 16) - **4 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** 3.1 Complete

**Files to Modify:**

**`components/sections/activity-card.tsx`** - Similar 3D treatment as room cards:
- Add TiltCard wrapper
- Depth layers for image, title, description
- Hover glow effect
- Icon floating at front layer

**Acceptance Criteria:**
- [ ] Activity cards match room card interactions
- [ ] Consistent depth layering
- [ ] Performance maintained with multiple cards

**Skills Required:** Component patterns (Skill #9), CSS 3D (Skill #7)

---

#### 3.8: Testing & Integration (Day 16) - **4 hours**

**Owner:** QA + Senior Engineer  
**Dependencies:** All 3.1-3.7 Complete

**Testing Checklist:**

**Component Tests:**
- [ ] Room cards: 6 cards all tilt smoothly
- [ ] Magnetic buttons: Pull cursor correctly
- [ ] Custom cursor: Visible, follows mouse, scales on hover
- [ ] Gallery: Opens lightbox, navigation works
- [ ] Testimonials: All depth layers visible
- [ ] Activity cards: Consistent with other cards

**Interaction Tests:**
- [ ] Multiple cards: No performance degradation
- [ ] Rapid hover: No animation conflicts
- [ ] Mobile: Touch fallbacks work
- [ ] Keyboard: Tab navigation functional

**Cross-Browser Tests:**
- [ ] Chrome: All features work
- [ ] Firefox: 3D transforms render correctly
- [ ] Safari: No webkit-specific issues
- [ ] Mobile Safari: Touch events work

**Performance Tests:**
- [ ] Page with 10 cards: >55 FPS
- [ ] Cursor: <2ms frame impact
- [ ] Memory: No leaks after 5min interaction

**Acceptance Criteria:**
- [ ] All components work independently
- [ ] No conflicts between interactions
- [ ] Performance budget maintained
- [ ] Accessibility preserved (keyboard nav, screen readers)

**Skills Required:** Integration testing (Skill #38), Performance profiling (Skill #24)

---

### Wave 3 Summary

**Total Duration:** 2 weeks (80 hours)  
**Team Size:** 1 senior frontend engineer  
**Dependencies:** Wave 1 complete (Wave 2 optional but recommended)

**Deliverables:**
- ✅ 3D tilt system for all cards
- ✅ Magnetic buttons throughout site
- ✅ Custom cursor with interactions
- ✅ Depth-aware image gallery
- ✅ Enhanced testimonial cards
- ✅ Activity card upgrades

**Success Criteria:**
- [ ] Every interactive element feels premium
- [ ] Consistent interaction patterns across site
- [ ] Performance >55 FPS with multiple interactions
- [ ] Mobile touch interactions work smoothly
- [ ] Zero accessibility regressions

**Performance Budget (Wave 3):**
- Additional JS: +80KB (React Spring, interaction hooks)
- No new assets (uses existing images)
- Total page weight: <2.0MB
- Interaction responsiveness: <50ms
- Animation frame budget: <16ms (60fps)

**Risk Level:** 🟢 LOW  
**Rollback Plan:** Each component has fallback without 3D. Can disable per-component via feature flags.

**Component Dependencies:**
```
TiltCard (base)
  ├── RoomCard
  ├── TestimonialCard
  ├── ActivityCard
  └── FavouriteCard

MagneticButton (base)
  ├── All CTA buttons
  ├── Navigation links
  └── Form submit buttons

CustomCursor (global)
  └── Works with all above

DepthGallery (standalone)
  └── Used in room detail pages
```

---


## Wave 4: Polish & Performance (Weeks 7-8)

### Goal
Awwwards-ready polish, final performance optimization, accessibility compliance, and production deployment preparation.

### Strategic Importance
- **User Impact:** CRITICAL - Makes or breaks award submissions
- **Risk Level:** LOW - Pure enhancement, doesn't break existing features
- **Rollback Complexity:** EASY - All optional polish features

---

### Focus Areas

1. **Visual Polish:** Post-processing effects, transitions, micro-interactions
2. **Performance:** Bundle optimization, asset compression, CDN setup
3. **Accessibility:** WCAG 2.1 AA compliance, reduced motion, keyboard nav
4. **SEO:** Meta tags, structured data, performance scores
5. **Testing:** Cross-browser, cross-device, load testing
6. **Deployment:** Production build, monitoring, analytics

---

### Tasks Breakdown

#### 4.1: Post-Processing Effects (Day 17-18) - **8 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** Wave 2 Complete

**Files to Create:**

**`components/3d/effects/FilmGrain.tsx`**
```typescript
'use client'

import { Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { useGPUTier } from '@/hooks/3d/useGPUTier'

export default function FilmGrain() {
  const { settings } = useGPUTier()

  // Skip on low-end devices
  if (!settings?.postProcessing) return null

  return (
    <Noise
      premultiply
      blendFunction={BlendFunction.OVERLAY}
      opacity={0.15}
    />
  )
}
```

**`components/3d/effects/Vignette.tsx`**
```typescript
'use client'

import { Vignette as VignetteEffect } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'

export default function Vignette() {
  return (
    <VignetteEffect
      offset={0.5}
      darkness={0.5}
      blendFunction={BlendFunction.NORMAL}
    />
  )
}
```

**`components/3d/scenes/HeroScene.tsx`** - Add effects:
```typescript
import { EffectComposer } from '@react-three/postprocessing'
import FilmGrain from '@/components/3d/effects/FilmGrain'
import Vignette from '@/components/3d/effects/Vignette'

export default function HeroScene() {
  return (
    <>
      {/* Existing scene content */}
      
      <EffectComposer>
        <FilmGrain />
        <Vignette />
      </EffectComposer>
    </>
  )
}
```

**Acceptance Criteria:**
- [ ] Film grain adds subtle texture
- [ ] Vignette darkens edges
- [ ] Effects skip on Tier 1 devices
- [ ] Performance impact <5 FPS

**Skills Required:** Post-processing (Skill #26), Three.js effects (Skill #16)

---

#### 4.2: Page Transitions (Day 18-19) - **8 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** Wave 1 Complete

**Files to Create:**

**`components/3d/transitions/PageTransition.tsx`**
```typescript
'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { ReactNode } from 'react'

const pageVariants = {
  initial: {
    opacity: 0,
    scale: 0.98,
    y: 20,
  },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.6, 0.01, 0.05, 0.95],
    },
  },
  exit: {
    opacity: 0,
    scale: 1.02,
    transition: {
      duration: 0.3,
    },
  },
}

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
```

**`app/layout.tsx`** - Wrap children:
```typescript
import PageTransition from '@/components/3d/transitions/PageTransition'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <PageTransition>
          <main>{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  )
}
```

**Acceptance Criteria:**
- [ ] Smooth fade + scale on page change
- [ ] No layout shift
- [ ] Works with Next.js navigation
- [ ] Reduced motion users get instant transition

**Skills Required:** Framer Motion (Skill #11), Next.js routing (Skill #8)

---

#### 4.3: Loading Experience (Day 19) - **6 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** None

**Files to Create:**

**`components/3d/loading/LoadingScreen.tsx`**
```typescript
'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 10
      })
    }, 150)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-manor-stone-50 flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: progress >= 100 ? 0 : 1 }}
      transition={{ duration: 0.5, delay: progress >= 100 ? 0.3 : 0 }}
      style={{ pointerEvents: progress >= 100 ? 'none' : 'auto' }}
    >
      {/* Logo */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-display text-manor-olive-700">
          Merindol Manor
        </h1>
      </motion.div>

      {/* Progress Bar */}
      <div className="w-64 h-1 bg-manor-stone-200 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-manor-brass-500"
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>

      {/* Loading Text */}
      <motion.p
        className="mt-4 text-sm text-manor-stone-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Preparing your experience...
      </motion.p>
    </motion.div>
  )
}
```

**`app/layout.tsx`** - Add loading screen:
```typescript
'use client'

import { useState, useEffect } from 'react'
import LoadingScreen from '@/components/3d/loading/LoadingScreen'

export default function RootLayout({ children }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Hide loading screen after initial load
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <html lang="en">
      <body>
        {isLoading && <LoadingScreen />}
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
```

**Acceptance Criteria:**
- [ ] Loading screen shows on first visit only
- [ ] Progress bar animates smoothly
- [ ] Fades out gracefully
- [ ] Doesn't block interaction after fade

**Skills Required:** Loading states (Skill #12), Animation timing (Skill #19)

---

#### 4.4: Performance Optimization (Day 20-21) - **12 hours**

**Owner:** Senior Frontend Engineer  
**Dependencies:** All waves complete

**Tasks:**

**1. Bundle Analysis & Code Splitting:**
```bash
# Install analyzer
npm install --save-dev @next/bundle-analyzer

# Update next.config.ts
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)

# Run analysis
ANALYZE=true npm run build
```

**Target Bundle Sizes:**
- Initial JS: <250KB gzipped
- Per-route JS: <150KB gzipped
- 3D scenes: Lazy loaded, <200KB each

**2. Image Optimization:**
```typescript
// Update next.config.ts
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
  },
}
```

**3. Font Optimization:**
```typescript
// app/layout.tsx - Use next/font with optimal loading
import { Inter, Crimson_Pro, Cormorant_Garamond } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap', // FOUT prevention
  preload: true,
  fallback: ['system-ui', 'arial'],
})
```

**4. 3D Asset Compression:**
```bash
# Compress GLTF models with DRACO
npx gltf-pipeline -i model.glb -o model-compressed.glb -d

# Convert textures to KTX2 (GPU-compressed)
npx toktx --genmipmap --bcmp model-texture.ktx2 texture.png
```

**5. CDN Setup (Vercel):**
```typescript
// next.config.ts
const nextConfig = {
  experimental: {
    optimizeCss: true,
    optimizePackageImports: [
      'three',
      '@react-three/fiber',
      '@react-three/drei',
      'framer-motion',
      'gsap',
    ],
  },
  headers: async () => [
    {
      source: '/models/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    },
    {
      source: '/textures/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    },
  ],
}
```

**Acceptance Criteria:**
- [ ] Lighthouse Performance: >90
- [ ] Initial bundle: <250KB gzipped
- [ ] LCP: <2.0s
- [ ] FCP: <1.2s
- [ ] TBT: <200ms
- [ ] CLS: <0.1

**Skills Required:** Performance optimization (Skill #24), Asset optimization (Skill #27), CDN configuration (Skill #28)

---

#### 4.5: Accessibility Compliance (Day 21-22) - **10 hours**

**Owner:** Senior Frontend Engineer + Accessibility Specialist  
**Dependencies:** All interactive components complete

**Tasks:**

**1. Reduced Motion Support:**
```typescript
// hooks/3d/useReducedMotion.ts - Already created in Wave 1
// Apply throughout:

// All 3D scenes
const prefersReducedMotion = useReducedMotion()
if (prefersReducedMotion) {
  return <StaticFallback />
}

// Framer Motion components
<motion.div
  animate={prefersReducedMotion ? {} : { x: 100 }}
  transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5 }}
/>
```

**2. Keyboard Navigation:**
```typescript
// All interactive components need keyboard support
<TiltCard
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick()
    }
  }}
  role="button"
  aria-label="View room details"
>
```

**3. Screen Reader Support:**
```typescript
// Add ARIA labels to all interactive 3D elements
<Canvas aria-label="Interactive 3D scene of Merindol Manor">
  {/* Scene content */}
</Canvas>

// Add skip links
<a href="#main-content" className="sr-only focus:not-sr-only">
  Skip to main content
</a>
```

**4. Focus Management:**
```css
/* app/globals.css */
/* Visible focus indicators */
*:focus-visible {
  @apply outline-2 outline-offset-2 outline-manor-brass-500;
}

/* Skip link styles */
.sr-only:not(:focus):not(:active) {
  @apply absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0;
  clip: rect(0, 0, 0, 0);
}
```

**5. Color Contrast:**
```typescript
// Audit all text/background combinations
// Minimum ratios:
// - Normal text: 4.5:1
// - Large text: 3:1
// - Interactive elements: 3:1

// Update any failing combinations in tailwind.config.ts
```

**Testing Checklist:**
- [ ] NVDA/JAWS screen reader compatibility
- [ ] Keyboard-only navigation works
- [ ] Reduced motion disables animations
- [ ] Color contrast meets WCAG AA
- [ ] Focus indicators visible
- [ ] ARIA labels accurate
- [ ] Alt text for all images
- [ ] Form labels associated

**Acceptance Criteria:**
- [ ] WCAG 2.1 AA compliant
- [ ] Axe DevTools: 0 violations
- [ ] Lighthouse Accessibility: 100
- [ ] Manual screen reader test passes

**Skills Required:** Accessibility (Skill #43), ARIA (Skill #44), Keyboard navigation (Skill #13)

---

#### 4.6: SEO & Meta Optimization (Day 22) - **4 hours**

**Owner:** SEO Specialist + Developer  
**Dependencies:** None

**Files to Create/Modify:**

**`app/layout.tsx`** - Enhanced metadata:
```typescript
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Merindol Manor - Luxury Boutique Hotel in Riebeek West',
    template: '%s | Merindol Manor',
  },
  description:
    'Experience award-winning luxury accommodation in Riebeek West, Western Cape. Immersive 3D virtual tour, four-poster beds, mountain views, and personalized service.',
  keywords: [
    'luxury hotel',
    'boutique hotel',
    'Riebeek West',
    'Swartland',
    'Western Cape',
    'wine country',
    'romantic getaway',
    '3D virtual tour',
  ],
  authors: [{ name: 'Merindol Manor' }],
  creator: 'Merindol Manor',
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: 'https://merindolmanor.com',
    siteName: 'Merindol Manor',
    title: 'Merindol Manor - Luxury Boutique Hotel',
    description: 'Experience award-winning luxury accommodation with immersive 3D virtual tours.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Merindol Manor Luxury Hotel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Merindol Manor - Luxury Boutique Hotel',
    description: 'Experience award-winning luxury with 3D virtual tours',
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}
```

**Structured Data:**
```typescript
// app/page.tsx - Add JSON-LD
export default function HomePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: 'Merindol Manor',
    description: 'Luxury boutique hotel in Riebeek West wine country',
    url: 'https://merindolmanor.com',
    telephone: '+27-XX-XXX-XXXX',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Address Line',
      addressLocality: 'Riebeek West',
      addressRegion: 'Western Cape',
      postalCode: 'XXXX',
      addressCountry: 'ZA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -33.XXXX,
      longitude: 18.XXXX,
    },
    priceRange: 'R1500-R3500',
    starRating: {
      '@type': 'Rating',
      ratingValue: '5',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Page content */}
    </>
  )
}
```

**Acceptance Criteria:**
- [ ] All pages have unique titles
- [ ] Meta descriptions <160 characters
- [ ] OG images generated (1200x630)
- [ ] Structured data validates on Google Rich Results Test
- [ ] Sitemap.xml generated
- [ ] Robots.txt configured

**Skills Required:** SEO (Skill #45), Structured data (Skill #46), Meta tags (Skill #8)

---

#### 4.7: Cross-Browser Testing (Day 23) - **6 hours**

**Owner:** QA Team  
**Dependencies:** All development complete

**Testing Matrix:**

| Browser | Version | Desktop | Mobile | Tablet |
|---------|---------|---------|--------|--------|
| Chrome | Latest | ✅ | ✅ | ✅ |
| Firefox | Latest | ✅ | ✅ | ✅ |
| Safari | Latest | ✅ | ✅ (iOS) | ✅ |
| Edge | Latest | ✅ | N/A | N/A |
| Samsung Internet | Latest | N/A | ✅ | N/A |

**Test Scenarios:**
1. Hero 3D scene renders and animates
2. All interactive components work
3. Custom cursor visible (desktop only)
4. Page transitions smooth
5. Loading screen displays correctly
6. Forms submit successfully
7. Images load in correct format (AVIF→WebP→JPG)
8. Fonts load without FOIT
9. 3D fallbacks work on unsupported devices
10. Reduced motion preference respected

**Performance Tests:**
- [ ] Desktop: Lighthouse score >90 all categories
- [ ] Mobile: Lighthouse score >85 all categories
- [ ] Real device testing on:
  - iPhone 12/13/14
  - Samsung Galaxy S21/S22
  - iPad Pro
  - Low-end Android (<2GB RAM)

**Acceptance Criteria:**
- [ ] All browsers: No visual bugs
- [ ] All browsers: No console errors
- [ ] All browsers: Core functionality works
- [ ] Mobile: Touch interactions smooth
- [ ] Low-end devices: Fallbacks work

**Skills Required:** Browser testing (Skill #40), Device testing (Skill #41), QA methodology (Skill #38)

---

#### 4.8: Production Deployment (Day 24) - **6 hours**

**Owner:** DevOps + Senior Engineer  
**Dependencies:** All testing complete

**Tasks:**

**1. Environment Variables:**
```bash
# .env.production
NEXT_PUBLIC_SITE_URL=https://merindolmanor.com
DATABASE_URL=production-db-url
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_VERCEL_ANALYTICS=true
```

**2. Build Configuration:**
```typescript
// next.config.ts - Production optimizations
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },
}
```

**3. Analytics Setup:**
```typescript
// lib/analytics.ts
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

// Add to app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
```

**4. Monitoring Setup:**
```typescript
// lib/monitoring.ts
export function reportWebVitals(metric: any) {
  // Send to analytics
  if (window.gtag) {
    window.gtag('event', metric.name, {
      value: Math.round(metric.value),
      event_category: 'Web Vitals',
      non_interaction: true,
    })
  }
}
```

**5. Deploy Checklist:**
- [ ] Production build succeeds
- [ ] Environment variables set
- [ ] Domain configured
- [ ] SSL certificate active
- [ ] CDN endpoints verified
- [ ] Database migrations run
- [ ] Analytics tracking
- [ ] Error monitoring (Sentry)
- [ ] Uptime monitoring
- [ ] Backup strategy in place

**6. Launch:**
```bash
# Build production
npm run build

# Test production build locally
npm run start

# Deploy to Vercel
vercel --prod
```

**Post-Launch Monitoring (First 24 hours):**
- [ ] Monitor error rates
- [ ] Check Core Web Vitals
- [ ] Watch server response times
- [ ] Review user feedback
- [ ] Check cross-device reports
- [ ] Monitor bounce rates
- [ ] Track conversions

**Acceptance Criteria:**
- [ ] Site live on production domain
- [ ] All pages load successfully
- [ ] No 404 errors
- [ ] Analytics capturing data
- [ ] Performance meets targets
- [ ] No critical errors in logs

**Skills Required:** DevOps (Skill #47), Deployment (Skill #48), Monitoring (Skill #49)

---

### Wave 4 Summary

**Total Duration:** 2 weeks (80 hours)  
**Team Size:** 1 senior engineer + QA + specialists  
**Dependencies:** Waves 1-3 complete

**Deliverables:**
- ✅ Post-processing effects (film grain, vignette)
- ✅ Page transition animations
- ✅ Loading screen experience
- ✅ Complete performance optimization
- ✅ WCAG 2.1 AA accessibility compliance
- ✅ SEO optimization with structured data
- ✅ Cross-browser testing complete
- ✅ Production deployment successful

**Success Criteria:**
- [ ] Lighthouse scores: All categories >90
- [ ] Core Web Vitals: All green
- [ ] Accessibility: WCAG AA compliant
- [ ] SEO: Rich results validated
- [ ] Browser support: 98% coverage
- [ ] Awwwards submission ready

**Performance Final Targets:**
- **Desktop:**
  - Lighthouse Performance: >95
  - FCP: <1.0s
  - LCP: <1.8s
  - TBT: <150ms
  - CLS: <0.05
  
- **Mobile:**
  - Lighthouse Performance: >85
  - FCP: <1.5s
  - LCP: <2.5s
  - TBT: <300ms
  - CLS: <0.1

**Risk Level:** 🟢 LOW  
**Rollback Plan:** All features optional, can disable individually via feature flags

---


## Dependency Graph

### Wave Dependencies Flow

```
Wave 1: Foundation (Weeks 1-2)
    │
    ├─────────────────┬─────────────────┐
    │                 │                 │
    ▼                 ▼                 ▼
Wave 2:           Wave 3:          Independent
Hero              Interactive       Optimizations
Experience        Components        
(Weeks 3-4)      (Weeks 5-6)       
    │                 │                 │
    └─────────────────┴─────────────────┘
                      │
                      ▼
                  Wave 4:
                  Polish &
                  Performance
                  (Weeks 7-8)
```

### Critical Path Analysis

**Blocking Dependencies:**
- Wave 2 → Requires Wave 1 (3D infrastructure)
- Wave 4 → Requires Waves 1, 2, 3 (polish needs features complete)

**Parallel Tracks:**
- Wave 3 can start after Wave 1, independent of Wave 2
- Within Wave 1: Tasks 1.1-1.5 are sequential, 1.6 is parallel

### Detailed Task Dependencies

#### Wave 1 Dependencies
```
1.1 Package Installation (None)
  └→ 1.2 Directory Setup
      └→ 1.3 GPU Detection
          └→ 1.4 Adaptive Canvas
              └→ 1.5 Performance Monitor
              └→ 1.7 Testing

1.6 Smooth Scroll (Parallel, independent)
```

#### Wave 2 Dependencies
```
2.1 GSAP Integration (Requires: Wave 1)
  └→ 2.2 Hero Scene Setup
      └→ 2.5 Lighting System
      └→ 2.3 Particle Systems
      └→ 2.6 Integration

2.4 Typography (Requires: 2.1, parallel with 2.2-2.3)
  └→ 2.6 Integration

2.7 Mobile Optimization (Requires: 2.6)
  └→ 2.8 Testing
```

#### Wave 3 Dependencies
```
3.1 Tilt Card System (Requires: Wave 1)
  ├→ 3.2 Room Cards
  ├→ 3.5 Gallery
  ├→ 3.6 Testimonials
  └→ 3.7 Activity Cards

3.3 Magnetic Buttons (Parallel with 3.1)
3.4 Custom Cursor (Parallel with 3.1)

3.8 Testing (Requires: All 3.1-3.7)
```

#### Wave 4 Dependencies
```
4.1 Post-Processing (Requires: Wave 2)
4.2 Page Transitions (Requires: Wave 1)
4.3 Loading Screen (Independent)
4.4 Performance Optimization (Requires: All waves)
4.5 Accessibility (Requires: All interactive components)
4.6 SEO (Independent)
4.7 Testing (Requires: All 4.1-4.6)
4.8 Deployment (Requires: 4.7 complete)
```

### Parallelization Opportunities

**Week 1-2 (Wave 1):**
- Sequential execution required (foundation layers)

**Week 3-4 (Wave 2):**
- Can parallelize: Scene setup + Typography animations
- Developer split: 1 on 3D scene, 1 on typography (if 2 devs available)

**Week 5-6 (Wave 3):**
- High parallelization potential:
  - Track A: Cards (3.1, 3.2, 3.6, 3.7)
  - Track B: Buttons + Cursor (3.3, 3.4)
  - Track C: Gallery (3.5)
- Can use 2-3 developers efficiently

**Week 7-8 (Wave 4):**
- Moderate parallelization:
  - Track A: Effects + Transitions (4.1, 4.2)
  - Track B: SEO + Accessibility (4.5, 4.6)
  - Track C: Performance (4.4) - requires others complete

---

## Risk Management

### Risk Matrix

| Risk | Probability | Impact | Severity | Mitigation |
|------|------------|--------|----------|------------|
| Performance degradation | Medium | High | 🔴 High | Performance budgets, monitoring, optimization wave |
| Browser compatibility issues | Low | Medium | 🟡 Medium | Early cross-browser testing, graceful fallbacks |
| Mobile experience poor | Medium | High | 🔴 High | Mobile-first development, tier-based rendering |
| Accessibility violations | Low | High | 🔴 High | Accessibility audit in Wave 4, reduced motion support |
| 3D assets too large | Medium | Medium | 🟡 Medium | DRACO compression, LOD system, CDN |
| GSAP/Three.js bugs | Low | Medium | 🟡 Medium | Use stable versions, extensive testing |
| Timeline overrun | Medium | Medium | 🟡 Medium | Wave-based delivery, can ship after each wave |
| Scope creep | High | Medium | 🟡 Medium | Strict wave boundaries, defer extras to post-launch |
| SEO impact from 3D | Low | High | 🔴 High | SSR where possible, semantic HTML, metadata |
| Learning curve (team) | Medium | Low | 🟢 Low | Quick-start guide provided, documentation |

---

### Risk Mitigation Strategies

#### 1. Performance Degradation Risk 🔴

**Prevention:**
- Establish performance budgets before development
- FPS monitoring in development
- GPU tier detection with quality scaling
- Code splitting and lazy loading

**Detection:**
- Real-time FPS monitor (development)
- Lighthouse CI in build pipeline
- User monitoring (Vercel Analytics, Web Vitals)

**Response:**
- Automated: Reduce quality tier if FPS < target
- Manual: Optimize offending scenes/components
- Fallback: Disable 3D features via feature flag

**Rollback:**
- Feature flag: `ENABLE_3D=false` → Site works without 3D
- Per-component: Each 3D feature has 2D fallback

---

#### 2. Browser Compatibility Issues 🟡

**Prevention:**
- Use stable library versions
- Test on multiple browsers from Week 2
- Progressive enhancement architecture
- Polyfills for older browsers

**Detection:**
- Automated: BrowserStack integration
- Manual: Cross-browser test suite (Wave 4)
- User reports: Error monitoring (Sentry)

**Response:**
- Browser-specific CSS/JS fixes
- Feature detection → fallback rendering
- Polyfill injection for missing APIs

**Rollback:**
- Per-browser disable flags
- Serve 2D version to problematic browsers

---

#### 3. Mobile Experience Poor 🔴

**Prevention:**
- GPU tier 1-2 for all mobile devices
- Touch-first interactions (no hover dependency)
- Simplified scenes on mobile (HeroSceneMobile)
- Native scroll on touch devices

**Detection:**
- Real device testing (iPhone, Android)
- Mobile Lighthouse scores
- User session recordings

**Response:**
- Reduce particle count on mobile
- Disable post-processing on Tier 1
- Simplify geometry (50% polygon reduction)

**Rollback:**
- Mobile-specific feature flags
- Serve static hero to mobile users

---

#### 4. Accessibility Violations 🔴

**Prevention:**
- Reduced motion detection from Wave 1
- Keyboard navigation for all interactions
- ARIA labels on 3D elements
- Screen reader testing in Wave 4

**Detection:**
- Automated: Axe DevTools in CI
- Manual: NVDA/JAWS testing
- Lighthouse Accessibility audit

**Response:**
- Fix ARIA labels/roles
- Add keyboard handlers
- Improve focus indicators

**Rollback:**
- All 3D features optional
- Site fully functional without 3D

---

#### 5. Timeline Overrun 🟡

**Prevention:**
- Wave-based delivery (ship after each wave)
- Time-boxed tasks (strict hour estimates)
- Daily standups to catch delays early

**Detection:**
- Compare actual vs estimated hours daily
- Velocity tracking per wave

**Response:**
- **If Wave 1 delayed:** Extend deadline (critical foundation)
- **If Wave 2 delayed:** Ship Wave 1, continue work on Wave 2
- **If Wave 3 delayed:** Ship Waves 1-2, defer Wave 3 to post-launch
- **If Wave 4 delayed:** Ship Waves 1-3, optimize post-launch

**Prioritization if time constrained:**
1. **Must Have:** Wave 1 (foundation)
2. **Should Have:** Wave 2 (hero), Wave 3.1-3.3 (key interactions)
3. **Nice to Have:** Wave 3.4-3.7, Wave 4.1-4.3 (polish)
4. **Can Defer:** Wave 4.4-4.6 (post-launch optimization)

---

### Contingency Plans

#### Scenario: Senior Engineer Unavailable (1 week)

**Impact:** All waves delayed  
**Mitigation:**
- Cross-train junior engineer on 3D basics
- Junior can handle: Wave 3 cards, Wave 4 SEO/accessibility
- Pause complex tasks (Wave 2 scene setup)

#### Scenario: Performance Targets Not Met

**Impact:** Can't launch to production  
**Mitigation:**
- Trigger rollback: Disable 3D, ship 2D version
- Identify bottleneck (profiling)
- Simplify problematic features
- Extended optimization sprint (add 1 week)

#### Scenario: Browser Fails to Support WebGL

**Impact:** User sees broken site  
**Mitigation:**
- Already handled by GPU detector (returns tier 0)
- Fallback canvas shows message
- Site fully functional without 3D

---

## Performance Budgets

### Overall Site Budget

| Metric | Target | Maximum | Current | Status |
|--------|--------|---------|---------|--------|
| **Initial JS** | 250KB gzipped | 300KB | 185KB | ✅ |
| **Initial CSS** | 30KB gzipped | 50KB | 28KB | ✅ |
| **Total Page Weight** | 1.5MB | 2.0MB | 1.2MB | ✅ |
| **3D Assets** | 2MB | 3MB | 0MB | 🟡 |
| **LCP** | <2.0s | <2.5s | 1.8s | ✅ |
| **FCP** | <1.2s | <1.5s | 1.0s | ✅ |
| **TBT** | <200ms | <300ms | 180ms | ✅ |
| **CLS** | <0.1 | <0.2 | 0.05 | ✅ |
| **FPS (Desktop)** | 60fps | 55fps | 60fps | ✅ |
| **FPS (Mobile)** | 30fps | 25fps | 30fps | ✅ |

---

### Per-Wave Budget Impact

#### Wave 1: Foundation
| Asset Type | Size | Notes |
|------------|------|-------|
| three.js | 580KB → 145KB gzipped | Tree-shaken |
| @react-three/fiber | 40KB → 10KB gzipped | |
| @react-three/drei | 80KB → 20KB gzipped | |
| gsap | 50KB → 12KB gzipped | ScrollTrigger only |
| lenis | 15KB → 4KB gzipped | |
| **Total Wave 1** | **~190KB gzipped** | +190KB to baseline |

**Impact on Metrics:**
- LCP: +0.2s (acceptable, under budget)
- TBT: +50ms (acceptable)
- FCP: No change (lazy loaded)

---

#### Wave 2: Hero Experience
| Asset Type | Size | Notes |
|------------|------|-------|
| GSAP plugins | 30KB → 8KB gzipped | SplitText, ScrollTrigger |
| Hero scene code | 50KB → 12KB gzipped | |
| Particle systems | 20KB → 5KB gzipped | |
| Manor model (placeholder) | 200KB → 50KB gzipped | DRACO compressed |
| Textures | 500KB → 150KB WebP | |
| **Total Wave 2** | **~225KB gzipped** | +225KB (lazy loaded) |

**Impact on Metrics:**
- LCP: +0.3s (hero image now 3D scene)
- FPS: Target maintained (60fps desktop)

---

#### Wave 3: Interactive Components
| Asset Type | Size | Notes |
|------------|------|-------|
| React Spring | 60KB → 15KB gzipped | |
| Interaction hooks | 20KB → 5KB gzipped | |
| Component upgrades | 30KB → 8KB gzipped | |
| **Total Wave 3** | **~28KB gzipped** | Minimal impact |

**Impact on Metrics:**
- TBT: +20ms (interaction handlers)
- CLS: Risk if not careful with hover states

---

#### Wave 4: Polish & Performance
| Asset Type | Size | Notes |
|------------|------|-------|
| Post-processing | 40KB → 10KB gzipped | Effects library |
| Transitions | 10KB → 3KB gzipped | |
| Loading screen | 5KB → 1KB gzipped | |
| **Total Wave 4** | **~14KB gzipped** | |
| **Savings from optimization** | **-50KB** | Bundle analysis, tree-shaking |

**Net Impact:** -36KB (Wave 4 improves overall budget)

---

### Budget Monitoring Strategy

**Continuous Monitoring:**
```json
// package.json - Add size limit checks
{
  "scripts": {
    "check-size": "size-limit",
  },
  "size-limit": [
    {
      "name": "Initial JS",
      "path": ".next/static/chunks/main-*.js",
      "limit": "250 KB"
    },
    {
      "name": "3D Scene (lazy)",
      "path": ".next/static/chunks/components_3d_scenes_*.js",
      "limit": "200 KB"
    }
  ]
}
```

**CI/CD Integration:**
- Fail build if budget exceeded
- Comment on PR with size impact
- Lighthouse CI scores required >90

**Real-User Monitoring:**
- Track 75th percentile metrics (not just lab data)
- Alert if FPS drops below target
- Monitor by device tier

---

## Success Metrics

### Primary Success Criteria (Launch)

#### Technical Metrics
- [ ] **Lighthouse Performance:** >90 (desktop), >85 (mobile)
- [ ] **Core Web Vitals:** All green in field data
- [ ] **FPS:** >55 desktop, >25 mobile (real devices)
- [ ] **Bundle Size:** <300KB gzipped initial load
- [ ] **Accessibility:** WCAG 2.1 AA compliant, Lighthouse 100
- [ ] **Browser Support:** Works in 98% of target browsers
- [ ] **Error Rate:** <0.1% of sessions

#### User Experience Metrics
- [ ] **Time on Site:** Increase from 1.2min → 2.5min (108% lift)
- [ ] **Bounce Rate:** Decrease from 52% → <40% (23% improvement)
- [ ] **Pages per Session:** Increase from 2.1 → 3.5 (67% lift)
- [ ] **Scroll Depth:** >75% users reach below fold
- [ ] **Interaction Rate:** >60% users interact with 3D/tilt elements

#### Business Metrics
- [ ] **Direct Bookings:** Increase 15% (vs OTA bookings)
- [ ] **Conversion Rate:** Improve from 2.3% → 3.5% (52% lift)
- [ ] **Average Booking Value:** Increase 10% (premium positioning)
- [ ] **Social Shares:** 3x increase (shareability of 3D experience)
- [ ] **Press Coverage:** 5+ design/hospitality publications

---

### Wave-Specific Success Metrics

#### Wave 1 Success
- [ ] Test page renders without errors
- [ ] GPU detection works on 100% devices tested
- [ ] FPS monitoring accurate
- [ ] Smooth scroll feels natural
- [ ] Zero regression in existing functionality

**Measurement:** Manual QA checklist, automated tests

---

#### Wave 2 Success
- [ ] Hero "wow moment" confirmed by stakeholders
- [ ] 5 scene transitions smooth and visible
- [ ] Particles visible on Tier 2-3 devices
- [ ] Typography animation feels premium
- [ ] Mobile experience acceptable (>25 FPS)

**Measurement:** Stakeholder review, user testing (5 users), analytics

**Early Indicators (Week 4):**
- Time on homepage: Should increase immediately
- Scroll depth: Should improve (users exploring 5 scenes)

---

#### Wave 3 Success
- [ ] All cards have 3D interactions
- [ ] Magnetic buttons feel responsive
- [ ] Custom cursor enhances experience (not annoying)
- [ ] Gallery provides deeper engagement
- [ ] Zero accessibility regressions

**Measurement:** User testing (10 users), accessibility audit

**Early Indicators (Week 6):**
- Interaction rate: >50% hover on cards
- Click-through rate on buttons: Should improve

---

#### Wave 4 Success
- [ ] Awwwards submission ready
- [ ] All Lighthouse scores green
- [ ] Zero critical accessibility issues
- [ ] Cross-browser compatibility confirmed
- [ ] Production deployment successful

**Measurement:** Technical audits, QA sign-off

---

### Post-Launch Success Tracking (30/60/90 days)

#### 30 Days Post-Launch
**Goals:**
- [ ] 100K+ unique visitors (traffic spike from PR)
- [ ] Average session duration >2.5min
- [ ] Bounce rate <45%
- [ ] Direct bookings +10% vs previous period
- [ ] Zero critical bugs reported

**Analytics Setup:**
- Google Analytics 4: Custom events for 3D interactions
- Hotjar: Session recordings, heatmaps
- Vercel Analytics: Real-user performance data

---

#### 60 Days Post-Launch
**Goals:**
- [ ] Featured in 3+ design galleries (Awwwards, Siteinspire, Godly)
- [ ] Sustained engagement (metrics hold or improve)
- [ ] Direct booking conversion rate >3.0%
- [ ] Award nomination or win

**Tracking:**
- Design publication mentions
- Backlink growth (MOZ, Ahrefs)
- Social media engagement

---

#### 90 Days Post-Launch
**Goals:**
- [ ] ROI positive (increased bookings > development cost)
- [ ] Competitor differentiation confirmed (surveys)
- [ ] Premium pricing justified (rate increase feasible)
- [ ] Tech debt manageable (<10% of code needs refactor)

**Business Impact Assessment:**
- Revenue attribution (GA4 attribution modeling)
- Customer surveys (brand perception)
- Competitive analysis (secret shoppers)

---

### Award Submission Criteria

#### Awwwards Submission Checklist
- [ ] **Design:** Visually stunning, luxury aesthetic maintained
- [ ] **Usability:** Intuitive navigation, mobile-friendly
- [ ] **Creativity:** Unique 3D implementation in hospitality space
- [ ] **Content:** High-quality copy, imagery, video
- [ ] **Code Quality:** Semantic HTML, accessible, performant

**Submission Timing:** Week 9 (1 week after launch, after initial bug fixes)

**Expected Outcome:** Honorable Mention or higher (Site of the Day ambitious)

---

## Rollback Strategy

### Per-Wave Rollback Plans

#### Wave 1 Rollback
**Trigger:** Critical bugs, performance issues, timeline constraints

**Process:**
1. Set feature flag: `ENABLE_3D_INFRASTRUCTURE=false`
2. Remove 3D package imports from `layout.tsx`
3. Revert `next.config.ts` to baseline
4. Deploy previous stable version

**Impact:** No user-facing changes (Wave 1 is all backend)  
**Rollback Time:** <5 minutes  
**Data Loss:** None

---

#### Wave 2 Rollback
**Trigger:** Hero performance poor, user testing negative, timeline overrun

**Process:**
1. Set feature flag: `ENABLE_3D_HERO=false`
2. Swap `Hero3D` component with original `Hero` component
3. Remove hero scene imports
4. Deploy

**Impact:** Users see original static hero  
**Rollback Time:** <10 minutes  
**Data Loss:** None  

**Partial Rollback Options:**
- Keep typography animations, disable 3D scene
- Keep scene, disable particles (performance issue)
- Mobile-only rollback (desktop keeps 3D)

---

#### Wave 3 Rollback
**Trigger:** Interaction bugs, performance issues with multiple cards

**Process (Per-Component):**
1. **Tilt Cards:**
   - Replace `<TiltCard>` with plain `<div>`
   - Cards lose tilt, keep all other functionality
   
2. **Magnetic Buttons:**
   - Replace `<MagneticButton>` with standard buttons
   - Remove cursor tracking
   
3. **Custom Cursor:**
   - Set `ENABLE_CUSTOM_CURSOR=false`
   - Default cursor returns

**Impact:** Cards still work, interactions less premium  
**Rollback Time:** <15 minutes per component  
**Data Loss:** None

**Granular Control:**
- Can disable per-page (e.g., keep on homepage, disable on forms)
- Can disable per-device tier

---

#### Wave 4 Rollback
**Trigger:** Post-processing causes issues, transitions buggy

**Process (Per-Feature):**
1. **Post-Processing:**
   ```typescript
   const ENABLE_POST_PROCESSING = false
   ```
   
2. **Page Transitions:**
   ```typescript
   // Remove PageTransition wrapper
   <main>{children}</main> // Instead of <PageTransition>
   ```
   
3. **Loading Screen:**
   ```typescript
   const SHOW_LOADING_SCREEN = false
   ```

**Impact:** Site loses polish but core functionality intact  
**Rollback Time:** <5 minutes per feature  
**Data Loss:** None

---

### Emergency Rollback (Full Site)

**Trigger:** Critical production issue, site completely broken

**Process:**
1. **Vercel Instant Rollback:**
   - Navigate to Vercel dashboard
   - Select previous deployment
   - Click "Promote to Production"
   - Rollback complete in <1 minute

2. **Git Revert:**
   ```bash
   git revert HEAD~1
   git push origin main
   # Auto-deploy via CI/CD
   ```

**Impact:** Site returns to previous stable version  
**Rollback Time:** 1-5 minutes  
**Data Loss:** Depends on timing, database should be unaffected

---

### Feature Flag System

**Implementation:**

```typescript
// lib/feature-flags.ts
export const features = {
  ENABLE_3D: process.env.NEXT_PUBLIC_ENABLE_3D !== 'false',
  ENABLE_3D_HERO: process.env.NEXT_PUBLIC_ENABLE_3D_HERO !== 'false',
  ENABLE_TILT_CARDS: process.env.NEXT_PUBLIC_ENABLE_TILT_CARDS !== 'false',
  ENABLE_MAGNETIC_BUTTONS: process.env.NEXT_PUBLIC_ENABLE_MAGNETIC_BUTTONS !== 'false',
  ENABLE_CUSTOM_CURSOR: process.env.NEXT_PUBLIC_ENABLE_CUSTOM_CURSOR !== 'false',
  ENABLE_POST_PROCESSING: process.env.NEXT_PUBLIC_ENABLE_POST_PROCESSING !== 'false',
  ENABLE_PAGE_TRANSITIONS: process.env.NEXT_PUBLIC_ENABLE_PAGE_TRANSITIONS !== 'false',
}

// Usage in components
import { features } from '@/lib/feature-flags'

export default function Hero() {
  if (features.ENABLE_3D_HERO) {
    return <Hero3D />
  }
  return <HeroStatic />
}
```

**Control:**
- Environment variables (Vercel dashboard)
- No code deployment required
- Instant activation/deactivation
- Can A/B test features

---

### Monitoring & Alerting

**When to Trigger Rollback:**

| Metric | Threshold | Action |
|--------|-----------|--------|
| Error Rate | >1% | Investigate immediately |
| Error Rate | >5% | Auto-rollback triggered |
| FPS | <30 desktop | Alert team, investigate |
| FPS | <15 desktop | Consider rollback |
| Core Web Vitals | Red | Optimize or rollback |
| Bounce Rate | >70% | Immediate investigation |
| User Reports | >10 critical bugs | Rollback consideration |

**Automated Monitoring:**
```typescript
// lib/monitoring.ts
import * as Sentry from '@sentry/nextjs'

export function initMonitoring() {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    tracesSampleRate: 1.0,
    
    beforeSend(event, hint) {
      // Auto-disable feature if error rate high
      const errorRate = getErrorRate()
      if (errorRate > 5) {
        disableFeatureFlags()
        notifyTeam('Auto-rollback triggered')
      }
      return event
    },
  })
}
```

---

## Conclusion

This implementation plan provides a clear, phased approach to transforming Merindol Manor into an award-winning 3D immersive experience. Each wave builds progressively on the previous, allowing for incremental delivery and risk mitigation.

### Key Takeaways

1. **Progressive Enhancement:** Site works without 3D, 3D enhances the experience
2. **Performance First:** Budgets and monitoring prevent degradation
3. **Accessibility Mandatory:** WCAG compliance is non-negotiable
4. **Wave-Based Delivery:** Can ship after any completed wave
5. **Comprehensive Rollback:** Every feature can be disabled independently

### Next Steps

1. **Immediate (Pre-Development):**
   - Stakeholder sign-off on plan
   - Resource allocation confirmed
   - Development environment setup
   
2. **Week 1 (Wave 1 Start):**
   - Kick-off meeting
   - Package installation
   - GPU detection implementation
   
3. **Week 9 (Post-Launch):**
   - Awwwards submission
   - Analytics review
   - Iteration planning based on data

### Resources Required

**Team:**
- 1 Senior Frontend Engineer (full-time, 8 weeks)
- 1 QA Engineer (part-time, Waves 2-4)
- 1 Accessibility Specialist (1 week, Wave 4)
- 1 SEO Specialist (3 days, Wave 4)
- 1 DevOps Engineer (2 days, Wave 4)

**Tools/Services:**
- Vercel Pro (hosting, analytics)
- Sentry (error monitoring)
- BrowserStack (cross-browser testing)
- Lighthouse CI (performance monitoring)

**Budget Estimate:**
- Development: 320 hours @ market rate
- Tools/Services: ~$200/month
- 3D Assets: $0 (using placeholders/existing photos)

---

**Document Status:** READY FOR IMPLEMENTATION  
**Approval Required:** Product Owner, Tech Lead  
**Questions/Clarifications:** Contact Architecture Team

---

*End of Implementation Waves Plan*

