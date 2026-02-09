# 3D Immersive Architecture Documentation

## Overview

This directory contains comprehensive technical specifications for implementing Awwwards-level 3D immersive experiences at Merindol Manor using React Three Fiber, GSAP, and Next.js 15.

---

## Document Index

### 📐 Main Architecture Specification
**File:** `3d-immersive-architecture.md`

The complete technical architecture document covering:
- Technology selection & rationale (React Three Fiber, GSAP, Lenis)
- 3D feature specifications (Hero scene, scroll cinematics, room tours)
- Performance strategy (GPU detection, quality tiers, optimization)
- File structure and organization
- Integration patterns (Next.js, state management, animations)
- Awwwards techniques (smooth scroll, camera movements, shaders)
- Implementation phases (Wave 1-4, parallelizable)
- Risk assessment and mitigations
- Performance budgets and success metrics

**Audience:** Architects, Lead Developers, Technical Decision Makers  
**Estimated Reading Time:** 45-60 minutes

---

### 🚀 Quick Start Implementation Guide
**File:** `3d-implementation-quickstart.md`

A condensed, actionable 5-day guide for implementing Wave 1 (Foundation):
- Day 1: Package installation & setup
- Day 2: GPU detection system
- Day 3: Adaptive Canvas component
- Day 4: Smooth scroll setup
- Day 5: Asset loaders & documentation

**Audience:** Developers starting implementation  
**Estimated Reading Time:** 20 minutes  
**Hands-on Time:** 20-25 hours (1 week)

---

### 📊 Visual Diagrams & Architecture Maps
**File:** `3d-architecture-diagrams.md`

ASCII diagrams visualizing:
- System architecture overview
- Component hierarchy and data flow
- GPU detection → rendering pipeline
- Scroll animation flow
- Performance monitoring flow
- Scene composition patterns
- Progressive enhancement strategy
- Animation timelines

**Audience:** Visual learners, architects, team onboarding  
**Estimated Reading Time:** 15 minutes

---

## Quick Reference

### Technology Stack

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| 3D Engine | Three.js | ~0.160.0 | Core WebGL rendering |
| React Integration | @react-three/fiber | ~8.15.0 | Declarative 3D in React |
| Helpers | @react-three/drei | ~9.95.0 | Pre-built components |
| Animation | GSAP | Latest | Scroll-driven animations |
| Smooth Scroll | Lenis | Latest | Butter-smooth scrolling |
| Post-processing | @react-three/postprocessing | Latest | Visual effects |
| Dev Tools | Leva | Latest | Debug controls |

### Performance Targets

| Metric | Desktop | Mobile |
|--------|---------|--------|
| FPS | 60fps | 30fps |
| Initial Bundle | <500KB | <500KB |
| Asset Load Time | <2s | <3s |
| Time to Interactive | <3s | <4s |

### Implementation Timeline

```
Week 1: Foundation (Wave 1) - BLOCKING
Week 2: Hero + Scroll (Wave 2A + 2B) - PARALLEL
Week 3: Rooms + Interactive (Wave 3A + 3B) - PARALLEL
Week 4: Polish & Optimization (Wave 4) - SEQUENTIAL

Total: 4 weeks, 120-160 hours
```

---

## Getting Started

### For Architects & Planners
1. Read `3d-immersive-architecture.md` (Sections 1-3, 7-8)
2. Review risk assessment and mitigations
3. Approve technology selections
4. Allocate resources per wave

### For Developers (Starting Implementation)
1. Read `3d-implementation-quickstart.md`
2. Follow Day 1-5 setup instructions
3. Reference `3d-architecture-diagrams.md` for visual understanding
4. Consult main spec for detailed requirements

### For Designers (3D Asset Creation)
1. Review Section 3.3 of main spec (Asset Optimization)
2. Follow asset budgets:
   - Models: <500KB per asset
   - Textures: <200KB per asset
   - Total 3D assets: <3MB
3. Use DRACO compression for models
4. Export as GLB format

### For QA & Testing
1. Review Section 9 of main spec (Performance Budget)
2. Test on all device tiers (1, 2, 3)
3. Verify fallbacks work
4. Check performance metrics

---

## Key Architectural Decisions

### ✅ React Three Fiber (R3F) over Three.js Direct
**Rationale:**
- Declarative API matches existing React patterns
- Better integration with Next.js App Router
- Ecosystem support (pmndrs)
- Easier state management

### ✅ GSAP ScrollTrigger for Scroll Animations
**Rationale:**
- Industry standard (90% of Awwwards winners use it)
- Pixel-perfect scroll synchronization
- Better performance than Framer Motion for scroll
- Proven track record

### ✅ Progressive Enhancement Strategy
**Rationale:**
- Site works perfectly without 3D
- Graceful degradation for unsupported devices
- Better SEO and accessibility
- Reduced risk

### ✅ Quality Tiers (1, 2, 3)
**Rationale:**
- Automatic performance optimization
- Better user experience across devices
- Prevents poor performance on low-end hardware
- Data-driven quality adjustments

### ✅ Wave-Based Implementation
**Rationale:**
- Allows parallel development (Waves 2 & 3)
- MVP-first approach (Waves 1-2)
- Reduces risk of scope creep
- Clear milestones

---

## File Structure Reference

```
components/3d/
├── AdaptiveCanvas.tsx           # Main canvas wrapper
├── scenes/                      # Scene compositions
│   ├── HeroScene.tsx
│   ├── ScrollScene.tsx
│   └── RoomTourScene.tsx
├── models/                      # 3D model components
│   ├── ManorModel.tsx
│   └── WineBottle.tsx
├── effects/                     # Visual effects
│   ├── ParticleSystem.tsx
│   └── VolumetricLight.tsx
├── hooks/                       # Custom R3F hooks
│   ├── useGPUTier.ts
│   └── useScroll3D.ts
└── utils/                       # Utilities
    ├── FPSMonitor.tsx
    └── AssetPreloader.tsx

lib/three/
├── gpu-detector.ts              # Device capability detection
├── quality-settings.ts          # Performance tier configs
├── loaders.ts                   # Asset loaders (DRACO, RGBE)
└── performance-budget.ts        # Budget enforcement

public/
├── models/                      # GLB files (DRACO compressed)
├── textures/                    # KTX2/WebP textures
└── draco/                       # DRACO decoder files
```

---

## Success Criteria

### Wave 1 Complete When:
- [ ] GPU detection working accurately
- [ ] Canvas renders with quality tiers
- [ ] Smooth scroll feels natural
- [ ] Test scene renders at 60fps
- [ ] Asset pipeline configured

### Wave 2 Complete When:
- [ ] Hero scene with manor + particles live
- [ ] Scroll-driven cinematic working
- [ ] 5 camera positions animate smoothly
- [ ] Performance targets met (60fps desktop)

### Wave 3 Complete When:
- [ ] Room tours functional
- [ ] Interactive elements engaging
- [ ] Touch controls working on mobile

### Wave 4 Complete When:
- [ ] All performance budgets met
- [ ] Cross-browser tested
- [ ] Production-ready
- [ ] Awwwards submission prepared

---

## Support & Resources

### Internal Documentation
- Main Spec: `3d-immersive-architecture.md`
- Quick Start: `3d-implementation-quickstart.md`
- Diagrams: `3d-architecture-diagrams.md`
- Project Spec: `../spec/` (main project docs)

### External Resources
- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber)
- [Three.js Manual](https://threejs.org/manual/)
- [GSAP ScrollTrigger](https://greensock.com/scrolltrigger/)
- [Lenis Smooth Scroll](https://github.com/studio-freight/lenis)

### Learning Resources
- [Three.js Journey](https://threejs-journey.com/) - Premium course
- [Bruno Simon Portfolio](https://bruno-simon.com/) - Reference site
- [Awwwards Collection](https://www.awwwards.com/websites/webgl/) - Inspiration

### Asset Libraries
- [Sketchfab](https://sketchfab.com/) - 3D models (free & paid)
- [Poly Haven](https://polyhaven.com/) - Free HDRIs & textures
- [glTF Sample Models](https://github.com/KhronosGroup/glTF-Sample-Models) - Test assets

---

## FAQ

### Q: Do we need a 3D artist on the team?
**A:** Not required for Wave 1-2 (MVP). Can use free assets from Sketchfab or simple geometric shapes. For premium quality (Wave 3-4), a 3D artist is recommended.

### Q: What if 3D performance is poor on some devices?
**A:** The quality tier system automatically degrades performance. If issues persist, we can disable 3D for specific devices and show 2D fallback.

### Q: How much does this impact bundle size?
**A:** Initial 3D bundle: ~500KB. Per-scene code: ~100KB. All code-split and lazy-loaded. Total increase: ~700KB-1MB (for entire 3D system).

### Q: Will this hurt SEO?
**A:** No. All content is server-rendered. 3D is client-side enhancement only. Meta tags, text, and structure remain SEO-friendly.

### Q: Can we disable 3D after launch if needed?
**A:** Yes. Feature flag approach allows instant disable. Site works perfectly without 3D (progressive enhancement).

### Q: What's the maintenance burden?
**A:** Low. Three.js/R3F are stable. Main maintenance: updating assets and tweaking animations. No complex backend systems.

---

## Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2024 | Initial architecture specification | Architecture Agent |

---

## Next Steps

1. **Review & Approval:** Stakeholders review main specification
2. **Resource Allocation:** Assign developers to waves
3. **Wave 1 Kickoff:** Follow quick start guide
4. **Asset Planning:** Begin 3D model sourcing/creation
5. **Weekly Check-ins:** Monitor progress against timeline

---

**Questions or Need Clarification?**

Refer to detailed sections in main specification or consult with the architecture team.

---

*Last Updated: 2024*  
*Project: Merindol Manor 3D Immersive Experience*  
*Status: Ready for Implementation*
