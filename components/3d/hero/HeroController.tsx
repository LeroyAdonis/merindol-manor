'use client';

import { useRef, useState, useEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { HeroScene } from './HeroScene';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

/**
 * Hero Scroll Controller
 * - Manages scroll-driven animation for the 5-scene cinematic hero
 * - Uses GSAP ScrollTrigger for smooth progress tracking
 * - Integrates Lenis smooth scroll for luxury feel
 * - Provides accessibility fallback for reduced motion preference
 * - Height: 500vh to create extended scroll experience
 */
export function HeroController() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();
  
  // Initialize smooth scroll (Lenis)
  useSmoothScroll();
  
  useEffect(() => {
    if (!containerRef.current || reducedMotion) return;
    
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);
    
    // Create scroll trigger that tracks progress through hero
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1, // Smooth scrubbing with 1 second delay
      onUpdate: (self) => {
        setProgress(self.progress);
      },
    });
    
    return () => trigger.kill();
  }, [reducedMotion]);
  
  // Fallback for reduced motion preference
  if (reducedMotion) {
    return <HeroFallback />;
  }
  
  return (
    <div ref={containerRef} className="relative" style={{ height: '500vh' }}>
      {/* Fixed 3D scene - stays in viewport while user scrolls */}
      <div className="sticky top-0 h-screen w-full z-0">
        <HeroScene progress={progress} />
      </div>
      
      {/* Scroll indicator - fades out after initial scroll */}
      <ScrollIndicator progress={progress} />
      
      {/* Scene markers for debugging - visible in development */}
      {process.env.NODE_ENV === 'development' && <SceneMarkers />}
    </div>
  );
}

/**
 * Scroll Indicator Component
 * - Animated mouse/scroll prompt
 * - Fades out once user starts scrolling
 */
function ScrollIndicator({ progress }: { progress: number }) {
  if (progress > 0.1) return null;
  
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 text-white/60 pointer-events-none">
      <span className="text-sm tracking-widest uppercase">Scroll to explore</span>
      <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
        <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
      </div>
    </div>
  );
}

/**
 * Scene Markers for Development
 * - Visual indicators showing the 5 scroll scenes
 * - Helps developers understand scroll progress mapping
 * - Only rendered in development mode
 */
function SceneMarkers() {
  const scenes = [
    { name: 'Aerial Discovery', position: '0%' },
    { name: 'Vineyard Approach', position: '20%' },
    { name: 'Manor Entrance', position: '40%' },
    { name: 'Interior Reveal', position: '60%' },
    { name: 'Call to Action', position: '80%' },
  ];
  
  return (
    <div className="fixed left-4 top-0 h-screen pointer-events-none z-50">
      <div className="relative h-full">
        {scenes.map((scene, i) => (
          <div 
            key={i}
            className="absolute left-0 text-white/30 text-xs font-mono bg-black/50 px-2 py-1 rounded backdrop-blur-sm"
            style={{ top: scene.position }}
          >
            Scene {i + 1}: {scene.name}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Fallback Hero for Reduced Motion Preference
 * - Static hero with no animations
 * - Maintains visual hierarchy and branding
 * - Fully accessible alternative
 */
function HeroFallback() {
  return (
    <section className="relative h-screen bg-gradient-to-b from-manor-stone-900 to-manor-stone-800 overflow-hidden">
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-manor-stone-900 via-transparent to-manor-brass/5" />
      
      {/* Content centered */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4">
          <p className="text-manor-brass text-sm tracking-[0.3em] uppercase mb-4">Welcome to</p>
          <h1 className="font-display text-6xl md:text-8xl mb-4">Merindol Manor</h1>
          <p className="font-serif text-xl md:text-2xl text-white/70 max-w-2xl mx-auto">
            Where Heritage Meets Hospitality
          </p>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-sm tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
