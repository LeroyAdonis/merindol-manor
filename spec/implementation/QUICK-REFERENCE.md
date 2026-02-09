# 3D IMPLEMENTATION QUICK REFERENCE

**For Developers:** Essential commands, patterns, and decision trees

---

## 🚀 Quick Start Commands

### Initial Setup (Wave 1, Day 1)
```bash
# Install all 3D packages
npm install three@^0.160.0 @react-three/fiber@^8.15.0 @react-three/drei@^9.95.0
npm install @react-three/postprocessing@^2.16.0 postprocessing@^6.34.0
npm install gsap@^3.12.5 @gsap/react@^2.1.0
npm install @studio-freight/lenis@^1.0.42
npm install zustand@^4.5.0
npm install @types/three --save-dev
npm install leva@^0.9.35 --save-dev

# Create directory structure
New-Item -ItemType Directory -Path "components/3d/{canvas,effects,environment,particles,objects,shaders}" -Force
New-Item -ItemType Directory -Path "lib/three" -Force
New-Item -ItemType Directory -Path "hooks/3d" -Force
New-Item -ItemType Directory -Path "public/{models,textures,draco}" -Force

# Download DRACO decoders
Invoke-WebRequest -Uri "https://www.gstatic.com/draco/versioned/decoders/1.5.6/draco_decoder.wasm" -OutFile "public/draco/draco_decoder.wasm"
Invoke-WebRequest -Uri "https://www.gstatic.com/draco/versioned/decoders/1.5.6/draco_wasm_wrapper.js" -OutFile "public/draco/draco_wasm_wrapper.js"

# Start development
npm run dev
```

---

## 📁 File Structure Cheat Sheet

```
components/3d/
├── canvas/
│   ├── AdaptiveCanvas.tsx        # Main 3D wrapper - use everywhere
│   └── FallbackCanvas.tsx        # 2D fallback
├── scenes/
│   ├── HeroScene.tsx             # Wave 2: 5-scene hero
│   └── HeroSceneMobile.tsx       # Wave 2: Mobile version
├── particles/
│   ├── DustParticles.tsx         # Wave 2: Ambient particles
│   └── MistParticles.tsx         # Wave 2: Atmospheric mist
├── interactive/
│   ├── TiltCard.tsx              # Wave 3: 3D tilt wrapper
│   ├── MagneticButton.tsx        # Wave 3: Magnetic CTA
│   └── CustomCursor.tsx          # Wave 3: Global cursor
├── effects/
│   ├── FilmGrain.tsx             # Wave 4: Post-processing
│   └── Vignette.tsx              # Wave 4: Edge darkening
└── transitions/
    └── PageTransition.tsx        # Wave 4: Page animations

lib/three/
├── gpu-detector.ts               # Wave 1: Device capability detection
├── quality-settings.ts           # Wave 1: Performance tiers
├── performance-monitor.ts        # Wave 1: FPS tracking
└── asset-loader.ts               # Wave 1: Optimized loading

hooks/3d/
├── useGPUTier.ts                 # Wave 1: Get device tier
├── useReducedMotion.ts           # Wave 1: Accessibility
├── useScrollAnimation.ts         # Wave 2: GSAP scroll sync
├── useCardTilt.ts                # Wave 3: Tilt interaction
└── useMagneticButton.ts          # Wave 3: Magnetic effect
```

---

## 🎯 Common Patterns

### Pattern 1: Add 3D Scene to Page
```typescript
// app/my-page/page.tsx
'use client'

import AdaptiveCanvas from '@/components/3d/canvas/AdaptiveCanvas'
import MyScene from '@/components/3d/scenes/MyScene'

export default function MyPage() {
  return (
    <section className="relative h-screen">
      <AdaptiveCanvas className="absolute inset-0">
        <MyScene />
      </AdaptiveCanvas>
      
      {/* Overlay content */}
      <div className="relative z-10">
        <h1>My Page</h1>
      </div>
    </section>
  )
}
```

### Pattern 2: Add Tilt to Card
```typescript
// components/my-card.tsx
'use client'

import TiltCard from '@/components/3d/interactive/TiltCard'

export default function MyCard() {
  return (
    <TiltCard maxTilt={8} scale={1.05}>
      <div className="bg-white p-6 rounded-lg shadow-card">
        {/* Card content */}
      </div>
    </TiltCard>
  )
}
```

### Pattern 3: Add Depth Layers
```typescript
<div className="relative">
  {/* Background layer */}
  <div style={{ transform: 'translateZ(10px)' }}>
    Background content
  </div>
  
  {/* Mid layer */}
  <div style={{ transform: 'translateZ(40px)' }}>
    Main content
  </div>
  
  {/* Front layer */}
  <div style={{ transform: 'translateZ(80px)' }}>
    Floating element
  </div>
</div>
```

### Pattern 4: Check GPU Tier
```typescript
'use client'

import { useGPUTier } from '@/hooks/3d/useGPUTier'

export default function MyComponent() {
  const { gpuInfo, settings } = useGPUTier()
  
  if (!gpuInfo || gpuInfo.tier < 2) {
    return <SimplifiedVersion />
  }
  
  return <FullFeatured3DVersion />
}
```

### Pattern 5: Respect Reduced Motion
```typescript
'use client'

import { useReducedMotion } from '@/hooks/3d/useReducedMotion'

export default function AnimatedComponent() {
  const prefersReducedMotion = useReducedMotion()
  
  if (prefersReducedMotion) {
    return <StaticVersion />
  }
  
  return <AnimatedVersion />
}
```

---

## 🎨 CSS Utilities Reference

```css
/* 3D Transform Utilities */
.preserve-3d {
  transform-style: preserve-3d;
}

.perspective-1000 {
  perspective: 1000px;
}

/* Depth Layers (use inline styles for Z values) */
/* Z-index reference:
   Background: translateZ(10px)
   Content: translateZ(40px)
   Floating: translateZ(60px-80px)
*/

/* Gradient Utilities */
.bg-gradient-radial {
  background-image: radial-gradient(var(--tw-gradient-stops));
}

/* Focus Indicators (Accessibility) */
*:focus-visible {
  @apply outline-2 outline-offset-2 outline-manor-brass-500;
}
```

---

## 🔧 Performance Optimization Checklist

### Before Commit
- [ ] Dynamic imports for 3D components (`dynamic(() => import())`)
- [ ] Proper `'use client'` directives on client components
- [ ] No 3D in initial bundle (lazy loaded)
- [ ] Images optimized (WebP/AVIF)
- [ ] No console.logs in production code

### Before PR
- [ ] FPS counter shows >55 on your machine
- [ ] Test on mobile device (or Chrome DevTools mobile emulation)
- [ ] Check bundle size impact (`ANALYZE=true npm run build`)
- [ ] Lighthouse score >90 on test page
- [ ] No accessibility violations (Axe DevTools)

### Before Merge
- [ ] Code review approved
- [ ] All tests passing
- [ ] Performance budget not exceeded
- [ ] Cross-browser tested (Chrome, Firefox, Safari)

---

## 🐛 Debugging Guide

### Issue: Canvas Not Rendering
**Symptoms:** Blank screen, no 3D content visible

**Checklist:**
1. Check browser console for WebGL errors
2. Verify `'use client'` directive at top of component
3. Confirm `AdaptiveCanvas` is client-side only
4. Check GPU tier detection: `console.log(useGPUTier())`
5. Try in different browser (WebGL support varies)

**Fix:**
```typescript
// Ensure dynamic import
const MyScene = dynamic(() => import('@/components/3d/scenes/MyScene'), {
  ssr: false,
  loading: () => <div>Loading 3D...</div>
})
```

---

### Issue: Poor Performance / Low FPS
**Symptoms:** Stuttering, lag, FPS counter shows <30

**Checklist:**
1. Check FPS monitor (development mode)
2. Verify GPU tier: Should auto-reduce quality on low-end devices
3. Count particle systems: Should match device tier
4. Check for memory leaks (Chrome DevTools > Memory)
5. Profile with React DevTools Profiler

**Fix:**
```typescript
// Reduce particle count
<DustParticles count={settings?.particleCount || 50} />

// Disable post-processing on low tier
{settings?.postProcessing && <FilmGrain />}

// Simplify geometry
{gpuInfo?.tier >= 2 ? <HighPolyModel /> : <LowPolyModel />}
```

---

### Issue: Smooth Scroll Not Working
**Symptoms:** Scroll feels janky, not smooth

**Checklist:**
1. Verify Lenis initialized in `layout.tsx`
2. Check for conflicting CSS (`overflow: hidden` on body)
3. Confirm not on mobile (Lenis disabled on touch devices)
4. Check for other scroll libraries conflicts

**Fix:**
```typescript
// lib/smooth-scroll.ts
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
if (isMobile) return null // Don't init on mobile
```

---

### Issue: Hydration Errors
**Symptoms:** React hydration mismatch warnings

**Checklist:**
1. Ensure all 3D components have `'use client'`
2. Use `useState` with `null` initial for client-only state
3. Dynamic imports for all 3D components
4. Check for server/client conditional rendering

**Fix:**
```typescript
// Use client-only rendering
const [mounted, setMounted] = useState(false)

useEffect(() => {
  setMounted(true)
}, [])

if (!mounted) return null

return <ClientOnlyComponent />
```

---

### Issue: TypeScript Errors with Three.js
**Symptoms:** `Property 'geometry' does not exist on type 'Object3D'`

**Fix:**
```typescript
// Install types
npm install --save-dev @types/three

// Type assertions
const mesh = object as THREE.Mesh
mesh.geometry.dispose()

// Or use type guards
if ('geometry' in object) {
  object.geometry.dispose()
}
```

---

## 📊 Performance Budget Quick Check

Run these commands before committing:

```bash
# Check bundle size
npm run build
# Look for: Initial JS bundle should be <250KB gzipped

# Analyze bundle
ANALYZE=true npm run build
# Opens visualization - ensure 3D libs are code-split

# Lighthouse audit
npm run build && npm run start
# Then run Lighthouse in Chrome DevTools
# Target: Performance >90, Accessibility 100

# Check image sizes
ls -lh public/images/
# All images should be <500KB, prefer WebP/AVIF
```

---

## 🎯 Decision Trees

### When to Use TiltCard vs Plain Div?

```
Is this an interactive card (room, testimonial, activity)?
├─ YES → Use TiltCard
│   └─ Is performance critical? (>20 cards on page)
│       ├─ YES → Use lower maxTilt (5-8) and scale (1.02)
│       └─ NO → Use standard (maxTilt=10, scale=1.05)
└─ NO → Use plain div (no tilt needed)
```

### When to Use MagneticButton?

```
Is this a primary CTA?
├─ YES → Use MagneticButton
└─ NO → Is it a secondary action?
    ├─ YES → Use MagneticButton with lower strength (0.2)
    └─ NO → Use regular button (tertiary actions)
```

### When to Use 3D Scene vs Image?

```
Is this the hero section?
├─ YES → Use 3D scene (HeroScene)
└─ NO → Does user need to interact with object?
    ├─ YES → Use 3D scene (e.g., room tour, product viewer)
    └─ NO → Is page performance critical?
        ├─ YES → Use optimized image
        └─ NO → Consider 3D for visual impact
```

### Which GPU Tier Settings to Use?

```
Tier 3 (High-end): RTX, AMD RX 6000+, Apple M1+
├─ Pixel Ratio: 2x
├─ Shadows: ON
├─ Post-processing: ON
├─ Particles: 200
└─ Target FPS: 60

Tier 2 (Medium): GTX, AMD Radeon, A12-A14
├─ Pixel Ratio: 1.5x
├─ Shadows: ON
├─ Post-processing: OFF
├─ Particles: 100
└─ Target FPS: 60

Tier 1 (Low-end): Integrated, old mobile
├─ Pixel Ratio: 1x
├─ Shadows: OFF
├─ Post-processing: OFF
├─ Particles: 30
└─ Target FPS: 30
```

---

## 🚨 Emergency Contacts

### Critical Production Issue
1. **Check Vercel Dashboard:** https://vercel.com/[your-project]/deployments
2. **Instant Rollback:** Click previous deployment → "Promote to Production"
3. **Alert Team:** Post in #dev-urgent Slack channel
4. **Notify Stakeholders:** Email product owner within 15 minutes

### Feature Flag Emergency Disable
```bash
# In Vercel dashboard → Environment Variables
NEXT_PUBLIC_ENABLE_3D=false

# Or via Vercel CLI
vercel env add NEXT_PUBLIC_ENABLE_3D false production
vercel --prod --force
```

### Performance Emergency
If FPS drops below 30 on most devices:
```typescript
// Temporary fix: Reduce particle count globally
// lib/three/quality-settings.ts
particleCount: Math.floor(settings.particleCount * 0.5) // 50% reduction
```

---

## 📚 Essential Documentation Links

- **React Three Fiber:** https://docs.pmnd.rs/react-three-fiber
- **Three.js Docs:** https://threejs.org/docs/
- **GSAP ScrollTrigger:** https://greensock.com/docs/v3/Plugins/ScrollTrigger
- **Lenis Smooth Scroll:** https://github.com/studio-freight/lenis
- **Next.js Image:** https://nextjs.org/docs/api-reference/next/image
- **Framer Motion:** https://www.framer.com/motion/

---

## ✅ Daily Checklist for Developers

### Morning (Start of Day)
- [ ] Pull latest from main
- [ ] Check Slack for blockers
- [ ] Review today's tasks from implementation plan
- [ ] Start dev server: `npm run dev`

### During Development
- [ ] FPS counter visible (development mode)
- [ ] Test changes on mobile emulation
- [ ] Check console for warnings/errors
- [ ] Commit frequently with clear messages

### Before Committing
- [ ] Run `npm run build` (no errors)
- [ ] Lighthouse score >85
- [ ] Cross-browser test (Chrome + one other)
- [ ] Code formatted (Prettier)

### End of Day
- [ ] Push commits to feature branch
- [ ] Update progress in project tracker
- [ ] Note any blockers for tomorrow
- [ ] Clean up temp files

---

**Last Updated:** 2026-01-26  
**For Full Details:** See `spec/implementation/3d-implementation-waves.md`
