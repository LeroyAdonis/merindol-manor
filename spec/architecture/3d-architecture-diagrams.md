# 3D ARCHITECTURE VISUAL DIAGRAMS

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         USER'S BROWSER                               │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    Next.js App Router                          │  │
│  │  ┌─────────────────────────────────────────────────────────┐  │  │
│  │  │              React Component Tree                        │  │  │
│  │  │                                                          │  │  │
│  │  │  ┌──────────────────┐    ┌──────────────────┐          │  │  │
│  │  │  │  Page Component  │    │   Layout/Header  │          │  │  │
│  │  │  │   (app/page.tsx) │    │   Footer/Nav     │          │  │  │
│  │  │  └────────┬─────────┘    └──────────────────┘          │  │  │
│  │  │           │                                              │  │  │
│  │  │           ▼                                              │  │  │
│  │  │  ┌─────────────────────────────────────┐               │  │  │
│  │  │  │    AdaptiveCanvas (Client Only)     │               │  │  │
│  │  │  │  ┌───────────────────────────────┐  │               │  │  │
│  │  │  │  │ GPU Detection & Quality Tier  │  │               │  │  │
│  │  │  │  └───────────┬───────────────────┘  │               │  │  │
│  │  │  │              ▼                       │               │  │  │
│  │  │  │  ┌───────────────────────────────┐  │               │  │  │
│  │  │  │  │  R3F Canvas                   │  │               │  │  │
│  │  │  │  │  ┌─────────────────────────┐  │  │               │  │  │
│  │  │  │  │  │  Scene Composition      │  │  │               │  │  │
│  │  │  │  │  │  - Models               │  │  │               │  │  │
│  │  │  │  │  │  - Lights               │  │  │               │  │  │
│  │  │  │  │  │  - Effects              │  │  │               │  │  │
│  │  │  │  │  │  - Camera               │  │  │               │  │  │
│  │  │  │  │  └─────────────────────────┘  │  │               │  │  │
│  │  │  │  └───────────────────────────────┘  │               │  │  │
│  │  │  └─────────────────────────────────────┘               │  │  │
│  │  │                                                          │  │  │
│  │  └──────────────────────────────────────────────────────────┘  │  │
│  │                                                                 │  │
│  │  ┌──────────────────────────────────────────────────────────┐  │  │
│  │  │           Animation Orchestration                         │  │  │
│  │  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │  │  │
│  │  │  │Framer Motion │  │     GSAP     │  │  R3F useFrame│  │  │  │
│  │  │  │  (DOM/UI)    │  │ ScrollTrigger│  │  (3D objects)│  │  │  │
│  │  │  └──────────────┘  └──────┬───────┘  └──────────────┘  │  │  │
│  │  │                            │                             │  │  │
│  │  │                            ▼                             │  │  │
│  │  │                    ┌───────────────┐                    │  │  │
│  │  │                    │ Lenis Smooth  │                    │  │  │
│  │  │                    │    Scroll     │                    │  │  │
│  │  │                    └───────────────┘                    │  │  │
│  │  └──────────────────────────────────────────────────────────┘  │  │
│  └─────────────────────────────────────────────────────────────────┘  │
│                                                                        │
│  ┌─────────────────────────────────────────────────────────────────┐  │
│  │                      WebGL / GPU Layer                           │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │  │
│  │  │   Three.js   │→ │   Renderer   │→ │     GPU      │          │  │
│  │  │   (Engine)   │  │   (WebGL)    │  │  (Hardware)  │          │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘          │  │
│  └─────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## Component Architecture

```
components/3d/
│
├── AdaptiveCanvas.tsx ◄──────────────────┐ Main entry point
│   └── Uses useGPUTier hook              │ All 3D scenes mount here
│                                          │
├── scenes/                                │
│   ├── HeroScene.tsx ◄─────────────────┐ │
│   │   ├── ManorModel                  │ │
│   │   ├── ParticleSystem              │ │
│   │   └── VolumetricLight             │ │
│   │                                    │ │
│   ├── ScrollScene.tsx ◄───────────────┤ │
│   │   ├── ScrollCamera                │ │
│   │   ├── VineyardVine                │ │
│   │   ├── OliveBranch                 │ │
│   │   └── RoomPreview                 │ │
│   │                                    │ │
│   ├── RoomTourScene.tsx               │ │
│   └── PanoramaRoom.tsx                │ │
│                                        │ │
├── models/                              │ │
│   ├── ManorModel.tsx ◄────────────────┤ │
│   ├── WineBottle.tsx                  │ │
│   ├── OliveBranch.tsx                 │ │
│   └── VineyardVine.tsx                │ │
│                                        │ │
├── effects/                             │ │
│   ├── ParticleSystem.tsx ◄────────────┤ │
│   ├── VolumetricLight.tsx             │ │
│   ├── LiquidTransition.tsx            │ │
│   └── shaders/                        │ │
│       ├── particles.glsl              │ │
│       └── fog.glsl                    │ │
│                                        │ │
├── controls/                            │ │
│   ├── ScrollCamera.tsx ◄──────────────┤ │
│   ├── MouseParallax.tsx               │ │
│   └── TouchOrbit.tsx                  │ │
│                                        │ │
├── hooks/                               │ │
│   ├── useGPUTier.ts ◄─────────────────┘ │
│   ├── useScroll3D.ts                    │
│   └── useMouse3D.ts                     │
│                                          │
└── utils/                                │
    ├── FPSMonitor.tsx                    │
    └── AssetPreloader.tsx                │
                                          │
lib/three/                                │
├── gpu-detector.ts ◄─────────────────────┘
├── quality-settings.ts
├── loaders.ts
└── performance-budget.ts
```

---

## Data Flow: GPU Detection → Rendering

```
User Opens Page
       │
       ▼
┌──────────────────┐
│  Page Component  │
│   (SSR/Client)   │
└────────┬─────────┘
         │
         ▼
┌─────────────────────────┐
│  AdaptiveCanvas mounts  │
│    (Client-side only)   │
└───────────┬─────────────┘
            │
            ▼
┌────────────────────────────┐
│  useGPUTier() hook runs    │
│  ┌──────────────────────┐  │
│  │ detectGPUTier()      │  │
│  │  - Check WebGL       │  │
│  │  - Read GPU renderer │  │
│  │  - Detect mobile     │  │
│  └──────────┬───────────┘  │
└─────────────┼──────────────┘
              │
              ▼
     ┌────────────────┐
     │ Tier Detected  │
     │ (1, 2, 3, or X)│
     └────────┬───────┘
              │
              ▼
┌─────────────────────────────┐
│  getQualitySettings(tier)   │
│  ┌──────────────────────┐   │
│  │ Returns config:      │   │
│  │  - dpr: 1 / 1.5 / 2 │   │
│  │  - particles: 400/   │   │
│  │    800/1500          │   │
│  │  - shadows: on/off   │   │
│  │  - postprocessing    │   │
│  └──────────┬───────────┘   │
└─────────────┼───────────────┘
              │
              ▼
      ┌───────────────┐
      │ Apply Settings│
      │ to Canvas     │
      └───────┬───────┘
              │
              ├──► dpr={[1, settings.dpr]}
              ├──► antialias={settings.antialias}
              ├──► shadows={settings.shadows}
              │
              ▼
      ┌───────────────┐
      │ Render Scene  │
      └───────────────┘
```

---

## Scroll Animation Flow

```
User Scrolls Page
       │
       ▼
┌──────────────────────┐
│  Lenis Smooth Scroll │
│  (Interpolates       │
│   scroll position)   │
└──────────┬───────────┘
           │
           ├──────────────────────┐
           │                      │
           ▼                      ▼
┌────────────────────┐   ┌────────────────────┐
│  GSAP ScrollTrigger│   │  @react-three/drei │
│  - Pin canvas      │   │  useScroll() hook  │
│  - Calculate       │   │  - offset: 0-1     │
│    progress        │   │  - range: visible  │
└─────────┬──────────┘   └─────────┬──────────┘
          │                        │
          │ Camera position        │ Scene visibility
          │ Object transforms      │ LOD switching
          │                        │
          ▼                        ▼
┌─────────────────────────────────────┐
│      3D Scene Updates                │
│  ┌───────────────────────────────┐  │
│  │  useFrame(() => {             │  │
│  │    camera.position.z =        │  │
│  │      lerp(start, end, offset) │  │
│  │  })                           │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
          │
          ▼
   ┌──────────────┐
   │  GPU Renders │
   │  at 60fps    │
   └──────────────┘
```

---

## Performance Budget Flow

```
┌─────────────────────────────────────────────────────────┐
│                   PERFORMANCE MONITORING                 │
└─────────────────────────────────────────────────────────┘

Bundle Size Check                 Runtime Performance Check
       │                                   │
       ▼                                   ▼
┌──────────────┐                  ┌─────────────────┐
│ Build Time   │                  │  FPSMonitor     │
│ - Webpack    │                  │  useFrame()     │
│ - Bundle     │                  │  tracks FPS     │
│   Analyzer   │                  └────────┬────────┘
└──────┬───────┘                           │
       │                                   ▼
       │                          ┌─────────────────┐
       ▼                          │ FPS < 30?       │
┌──────────────┐                  └────────┬────────┘
│ Total > 500KB│                           │
└──────┬───────┘                           │ Yes
       │ Yes                               ▼
       ▼                          ┌─────────────────────┐
┌──────────────┐                  │ Auto-degrade tier   │
│   WARNING    │                  │ - Reduce particles  │
│   Optimize!  │                  │ - Disable effects   │
└──────────────┘                  │ - Lower textures    │
                                  └─────────────────────┘

Asset Size Check
       │
       ▼
┌────────────────┐
│ Model > 500KB? │
│ Texture > 200KB│
└───────┬────────┘
        │ Yes
        ▼
┌────────────────┐
│  Optimization  │
│  Required:     │
│  - DRACO       │
│  - KTX2        │
│  - LOD         │
└────────────────┘
```

---

## Scene Composition Pattern

```
<Canvas>
  │
  ├─► <Lights>
  │     ├─ <ambientLight />
  │     ├─ <directionalLight />
  │     └─ <pointLight />
  │
  ├─► <Environment>
  │     └─ HDR background
  │
  ├─► <Camera Control>
  │     ├─ ScrollCamera (GSAP)
  │     └─ MouseParallax
  │
  ├─► <3D Objects>
  │     ├─ <Float>
  │     │   └─ <ManorModel />
  │     │
  │     ├─ <ParticleSystem />
  │     └─ <OliveBranch />
  │
  ├─► <Effects>
  │     ├─ <fog />
  │     └─ <EffectComposer>
  │           ├─ <Bloom />
  │           ├─ <Vignette />
  │           └─ <DepthOfField />
  │
  └─► <Helpers> (dev only)
        ├─ <FPSMonitor />
        └─ <Stats />
</Canvas>
```

---

## File Loading Sequence

```
Page Load
   │
   ▼
┌─────────────────────┐
│ HTML/CSS/JS Loaded  │
│ (SSR content ready) │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Canvas Mounts       │
│ (Client-side)       │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────────────┐
│ Start Asset Loading         │
│ ┌─────────────────────────┐ │
│ │ Parallel Loading:       │ │
│ │                         │ │
│ │ ┌─► DRACO decoder      │ │
│ │ │                       │ │
│ │ ├─► Manor model (GLB)  │ │
│ │ │                       │ │
│ │ ├─► Environment HDR    │ │
│ │ │                       │ │
│ │ └─► Textures (KTX2)    │ │
│ └─────────────────────────┘ │
└──────────┬──────────────────┘
           │
           ├─► Show loading indicator
           │   (optional progress bar)
           │
           ▼
┌─────────────────────┐
│ All Assets Loaded   │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│ Render Scene        │
│ Start animations    │
└─────────────────────┘
```

---

## State Management: React ↔ 3D

```
React Component State          3D Scene State
        │                            │
        │                            │
   ┌────▼────┐                 ┌────▼────┐
   │ Zustand │                 │ Three.js│
   │  Store  │                 │ Objects │
   └────┬────┘                 └────┬────┘
        │                            │
        │        Bridge              │
        └──────────┬──────────────────┘
                   │
         ┌─────────▼────────┐
         │  useSceneStore   │
         │                  │
         │  - currentSection│
         │  - cameraPos     │
         │  - isTransition  │
         └──────────────────┘
                   │
         ┌─────────┼─────────┐
         │                   │
    ┌────▼─────┐      ┌─────▼────┐
    │  React   │      │   R3F    │
    │Components│      │ useFrame │
    └──────────┘      └──────────┘

Example Flow:
1. User clicks "Next Section" button (React)
2. Update store: setCurrentSection(1)
3. R3F useFrame reads store value
4. Animate camera to new position
5. Store updates: setTransitioning(false)
6. React UI updates button states
```

---

## Progressive Enhancement Strategy

```
Device Capability Detection
           │
           ▼
    ┌──────────────┐
    │ WebGL Check  │
    └──────┬───────┘
           │
           ├─► Supported ─────┐
           │                  │
           │                  ▼
           │         ┌─────────────────┐
           │         │  GPU Tier Check │
           │         └────────┬────────┘
           │                  │
           │         ┌────────┼─────────┬─────────┐
           │         │        │         │         │
           │      Tier 1   Tier 2   Tier 3    Mobile
           │         │        │         │         │
           │         ▼        ▼         ▼         ▼
           │      ┌────┐   ┌────┐   ┌────┐   ┌────┐
           │      │Low │   │Med │   │High│   │Low │
           │      │Q   │   │Q   │   │Q   │   │Q   │
           │      └──┬─┘   └──┬─┘   └──┬─┘   └──┬─┘
           │         │        │         │         │
           │         └────────┴─────────┴─────────┘
           │                  │
           │                  ▼
           │         ┌─────────────────┐
           │         │ 3D Experience   │
           │         │ with quality    │
           │         │ settings applied│
           │         └─────────────────┘
           │
           └─► Not Supported
                     │
                     ▼
            ┌─────────────────┐
            │ 2D Fallback     │
            │ - Static images │
            │ - Framer Motion │
            │ - Full content  │
            └─────────────────┘
```

---

## Animation Timeline (Scroll-Driven)

```
Scroll Progress: 0% ────────────────────────────────────► 100%

Section 1 (0-20%): Hero
┌─────────────────────────────────┐
│  Camera: [0, 2, 10]             │
│  Manor: Floating, visible       │
│  Particles: 1200, active        │
│  Opacity: 1.0                   │
└─────────────────────────────────┘
                │
                │ Transition (20-25%)
                ▼
Section 2 (25-45%): Vineyard
┌─────────────────────────────────┐
│  Camera: [-5, 2, 8]             │
│  Manor: Fade out                │
│  Vines: Grow in                 │
│  Particles: 800, green tint     │
└─────────────────────────────────┘
                │
                │ Transition (45-50%)
                ▼
Section 3 (50-70%): Rooms
┌─────────────────────────────────┐
│  Camera: [3, 1.5, 5]            │
│  Vines: Fade out                │
│  Room Previews: Float in        │
│  Particles: 600, gold           │
└─────────────────────────────────┘
                │
                │ Transition (70-75%)
                ▼
Section 4 (75-95%): Olive Grove
┌─────────────────────────────────┐
│  Camera: [0, 3, 12]             │
│  Rooms: Fade out                │
│  Olive Branches: Active         │
│  Particles: 1000, silver-green  │
└─────────────────────────────────┘
                │
                │ Transition (95-100%)
                ▼
Section 5 (100%): Estate View
┌─────────────────────────────────┐
│  Camera: [0, 8, 20]             │
│  Full estate visible            │
│  All elements present           │
│  Particles: 400, ambient        │
└─────────────────────────────────┘
```

---

## Error Handling & Fallbacks

```
┌─────────────────────────────────────────┐
│         Error Detection                  │
└─────────────────────────────────────────┘
                │
    ┌───────────┼───────────────┐
    │           │               │
    ▼           ▼               ▼
┌────────┐  ┌────────┐  ┌──────────────┐
│WebGL   │  │Asset   │  │Performance   │
│Not     │  │Load    │  │Degradation   │
│Supported  │Failure │  │              │
└────┬───┘  └────┬───┘  └──────┬───────┘
     │           │              │
     ▼           ▼              ▼
┌──────────────────────────────────────┐
│         Fallback Strategies          │
└──────────────────────────────────────┘
     │           │              │
     ▼           ▼              ▼
┌────────┐  ┌────────┐  ┌──────────────┐
│Show 2D │  │Retry   │  │Reduce        │
│Version │  │with    │  │Quality       │
│        │  │Timeout │  │Auto          │
└────────┘  └────────┘  └──────────────┘
     │           │              │
     └───────────┴──────────────┘
                 │
                 ▼
      ┌─────────────────────┐
      │  User Experience    │
      │  Maintained         │
      └─────────────────────┘
```

---

**END OF DIAGRAMS**
