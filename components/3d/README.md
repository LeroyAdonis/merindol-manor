# 3D Components Infrastructure

Awwwards-winning 3D immersive experience foundation for Merindol Manor.

## 📁 Structure

```
components/3d/
├── canvas/
│   ├── Canvas3D.tsx       # Main canvas wrapper with SSR handling
│   └── Scene.tsx          # Base scene with lights and environment
├── effects/
│   ├── Particles.tsx      # Reusable particle system
│   └── PostProcessing.tsx # Film grain, vignette effects
├── hooks/
│   ├── useGPUTier.ts      # GPU detection for quality scaling
│   ├── useReducedMotion.ts # Accessibility hook
│   ├── useSmoothScroll.ts  # Lenis smooth scroll integration
│   └── useScrollProgress.ts # Scroll position 0-1 tracking
├── utils/
│   ├── three-utils.ts     # Helper functions (lerp, clamp, etc.)
│   └── quality-settings.ts # Quality tier configurations
├── TestScene.tsx          # Test component
└── index.ts               # Central exports
```

## 🚀 Quick Start

### Basic 3D Scene

```tsx
import { Canvas3D, Scene, Particles } from '@/components/3d';

export default function MyPage() {
  return (
    <div className="h-screen">
      <Canvas3D>
        <Scene>
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#c9a96e" />
          </mesh>
          <Particles />
        </Scene>
      </Canvas3D>
    </div>
  );
}
```

### With GPU-Aware Quality Scaling

```tsx
import { Canvas3D, Scene, useGPUTier } from '@/components/3d';

function MyScene() {
  const { tier } = useGPUTier();
  
  return (
    <Canvas3D shadows={tier === 'high'}>
      <Scene>
        {/* Your 3D content */}
      </Scene>
    </Canvas3D>
  );
}
```

### With Smooth Scrolling

```tsx
'use client';

import { useSmoothScroll } from '@/components/3d';

export default function Layout({ children }) {
  useSmoothScroll(); // Enables buttery-smooth Lenis scrolling
  
  return <>{children}</>;
}
```

## 🎨 Components

### Canvas3D

Main wrapper for all 3D scenes with automatic performance optimization.

**Props:**
- `children`: React nodes (3D scene content)
- `className?`: CSS classes
- `camera?`: Camera configuration `{ position: [x, y, z], fov: number }`
- `shadows?`: Enable shadow rendering (auto-disabled on low-tier GPUs)

**Features:**
- ✅ SSR-safe (client-side only rendering)
- ✅ Adaptive DPR (device pixel ratio) based on GPU tier
- ✅ Automatic preloading of assets
- ✅ Performance-optimized rendering

### Scene

Pre-configured lighting and environment setup with luxury aesthetics.

**Props:**
- `children`: React nodes
- `environment?`: HDRI preset (sunset, dawn, night, etc.)

**Features:**
- ✅ Three-point lighting system (key, fill, ambient)
- ✅ Warm, golden hour color palette
- ✅ GPU-tier based shadow/environment quality
- ✅ Contact shadows for grounding (high-tier only)

### Particles

Atmospheric floating particle system.

**Props:**
- `count?`: Number of particles (auto-scaled by GPU tier)
- `color?`: Particle color (default: `#c9a96e`)
- `size?`: Particle size (default: `0.02`)
- `spread?`: Distribution range (default: `10`)

**Features:**
- ✅ Organic sine/cosine wave movement
- ✅ Performance-optimized (depthWrite disabled)
- ✅ GPU-tier based particle count scaling

### PostProcessing

Cinematic effects for premium feel.

**Props:**
- `enabled?`: Toggle effects (default: `true`)

**Features:**
- ✅ Subtle film grain
- ✅ Vignette for depth
- ✅ Auto-disabled on low-tier devices

## 🎣 Hooks

### useGPUTier()

Detects GPU capabilities and returns appropriate quality settings.

**Returns:**
```tsx
{
  tier: 'high' | 'medium' | 'low',
  dpr: [number, number] // [min, max] device pixel ratio
}
```

**Detection Logic:**
- Checks WebGL renderer information
- Considers device memory
- Auto-downgrades mobile devices
- Returns optimized DPR settings

### useReducedMotion()

Respects user's motion preferences for accessibility.

**Returns:** `boolean` - true if user prefers reduced motion

### useSmoothScroll()

Enables buttery-smooth scrolling using Lenis.

**Returns:** `RefObject<Lenis>` - Lenis instance reference

**Features:**
- ✅ Custom luxury easing curve
- ✅ Auto-disabled for reduced motion preference
- ✅ 60fps performance

### useScrollProgress()

Tracks scroll position as normalized value (0-1).

**Returns:** `number` - Scroll progress (0 = top, 1 = bottom)

## 🛠️ Utilities

### three-utils.ts

Math and Three.js helper functions:

```tsx
import { lerp, clamp, map, smoothstep, degToRad } from '@/components/3d';

// Linear interpolation
const value = lerp(0, 100, 0.5); // 50

// Clamp value
const clamped = clamp(150, 0, 100); // 100

// Map range
const mapped = map(50, 0, 100, 0, 1); // 0.5

// Smooth interpolation
const smooth = smoothstep(0, 100, 50); // ~0.5 with smoothing

// Angle conversion
const rad = degToRad(90); // 1.5708...
```

### quality-settings.ts

Quality presets for different GPU tiers:

```tsx
import { qualityPresets, getQualitySettings } from '@/components/3d';

const settings = qualityPresets.high;
// {
//   particleCount: 1000,
//   shadowMapSize: 2048,
//   postProcessing: true,
//   antialias: true,
//   pixelRatio: [1, 2]
// }
```

## 🎭 GSAP Animations

Located in `lib/gsap/`, provides scroll-driven animation utilities.

### Basic Usage

```tsx
import { fadeIn, scaleReveal, parallax } from '@/lib/gsap';

useEffect(() => {
  fadeIn('.hero-title', { delay: 0.2, y: 50 });
  scaleReveal('.hero-image', { scale: 0.9 });
  parallax('.background', { yPercent: -30 });
}, []);
```

### Available Functions

- `fadeIn()` - Fade in with optional Y movement
- `scaleReveal()` - Scale and fade reveal
- `parallax()` - Parallax scroll effect
- `staggerFadeIn()` - Staggered list animations
- `pinSection()` - Pin element while scrolling
- `horizontalScroll()` - Horizontal scroll container

## 🎨 Design System Integration

All components use Merindol Manor's luxury color palette:

- **Primary Gold:** `#c9a96e` (manor-gold)
- **Warm Light:** `#f5e6d3` (key light)
- **Soft Fill:** `#e8d5c4` (fill light)

## ⚡ Performance Features

1. **GPU Tier Detection**
   - High: Desktop with dedicated GPU (RTX, GTX, etc.)
   - Medium: Integrated graphics
   - Low: Mobile or low-end devices

2. **Adaptive Quality Scaling**
   - Particle count: 1000 → 500 → 200
   - Shadow maps: 2048 → 1024 → 512
   - Post-processing: On → On → Off
   - Anti-aliasing: On → Off → Off

3. **Accessibility**
   - Respects `prefers-reduced-motion`
   - Smooth scroll auto-disabled when needed
   - High contrast support ready

4. **Memory Management**
   - Automatic geometry/material disposal
   - Texture cleanup utilities
   - Optimized buffer attributes

## 🧪 Testing

Use the `TestScene` component to verify infrastructure:

```tsx
import { TestScene } from '@/components/3d';

export default function TestPage() {
  return <TestScene />;
}
```

Should render:
- ✅ Floating golden cube
- ✅ 500 atmospheric particles
- ✅ Proper lighting and shadows
- ✅ Smooth animations

## 📦 Dependencies

- `three` - 3D rendering engine
- `@react-three/fiber` - React renderer for Three.js
- `@react-three/drei` - Useful helpers and abstractions
- `@react-three/postprocessing` - Post-processing effects
- `lenis` - Smooth scroll library
- `gsap` - Animation library
- `gsap/ScrollTrigger` - Scroll-driven animations

## 🔜 Next Steps

This foundation is ready for:
1. ✅ Hero section 3D model integration
2. ✅ Room showcase 3D carousel
3. ✅ Interactive floor plan navigation
4. ✅ Scroll-driven parallax scenes
5. ✅ Custom shaders and materials

## 📝 Notes

- All components are client-side only (`'use client'`)
- TypeScript strict mode compliant
- Production-ready with error boundaries
- Optimized for SEO (SSR-compatible structure)
- Mobile-first responsive approach
