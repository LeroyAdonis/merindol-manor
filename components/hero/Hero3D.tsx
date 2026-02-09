'use client';

import { Suspense, lazy, useState, useEffect } from 'react';
import { useGPUTier } from '../3d/hooks/useGPUTier';
import { LoadingScreen } from '../ui/LoadingScreen';

/**
 * Lazy load the 3D controller to reduce initial bundle size
 * - Splits heavy Three.js dependencies into separate chunk
 * - Only loads when component mounts on client
 * - Improves Core Web Vitals (FCP, LCP)
 */
const HeroController = lazy(() => 
  import('../3d/hero/HeroController').then(m => ({ default: m.HeroController }))
);

/**
 * Hero3D - Public-facing hero component
 * - Handles SSR/CSR transitions gracefully
 * - Shows loading state while 3D assets initialize
 * - Provides static fallback for low-end devices
 * - Lazy loads 3D content for performance
 */
export function Hero3D() {
  const [isClient, setIsClient] = useState(false);
  const { tier } = useGPUTier();
  
  // Ensure we're on client before rendering 3D content
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  // Server-side and initial render: show loading state
  if (!isClient) {
    return <HeroLoading />;
  }
  
  // Low-end devices: show static fallback (better UX than stuttering 3D)
  if (tier === 'low') {
    return <HeroStatic />;
  }
  
  // Client-side with adequate GPU: load 3D experience
  return (
    <>
      <LoadingScreen enabled={true} />
      <Suspense fallback={<HeroLoading />}>
        <HeroController />
      </Suspense>
    </>
  );
}

/**
 * Loading State Component
 * - Elegant shimmer effect for luxury brand feel
 * - Prevents layout shift with fixed height
 * - Matches hero dimensions for smooth transition
 */
function HeroLoading() {
  return (
    <section className="relative h-screen bg-manor-stone-900 overflow-hidden">
      {/* Gradient background matching final state */}
      <div className="absolute inset-0 bg-gradient-to-b from-manor-brass/10 via-transparent to-manor-stone-900" />
      
      {/* Shimmer effect for loading indication */}
      <div className="absolute inset-0 animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer" />
      </div>
      
      {/* Centered loading content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          {/* Spinning loader */}
          <div className="w-16 h-16 border-2 border-manor-brass/30 border-t-manor-brass rounded-full animate-spin mx-auto mb-6" />
          <p className="text-manor-stone-400 text-sm tracking-widest uppercase">Loading experience...</p>
        </div>
      </div>
    </section>
  );
}

/**
 * Static Fallback Hero
 * - For low-end devices and reduced motion users
 * - No 3D rendering, pure CSS implementation
 * - Maintains brand aesthetic and messaging
 * - Includes call-to-action for better conversion
 */
function HeroStatic() {
  return (
    <section className="relative h-screen bg-gradient-to-b from-manor-stone-800 to-manor-stone-900 overflow-hidden">
      {/* Background gradient with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-manor-olive-900/30 via-manor-stone-900 to-manor-brass-900/20" />
      
      {/* Gradient overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-manor-stone-900 via-manor-stone-900/50 to-transparent" />
      
      {/* Content */}
      <div className="relative h-full flex items-center justify-center">
        <div className="text-center px-4">
          <p className="text-manor-brass text-sm tracking-[0.3em] uppercase mb-4 animate-fade-in">Welcome to</p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Merindol Manor
          </h1>
          <p className="font-serif text-lg md:text-xl text-manor-stone-300 max-w-xl mx-auto mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            A 19th century Cape Dutch estate where heritage meets hospitality
          </p>
          <a 
            href="#rooms" 
            className="inline-block px-8 py-4 bg-manor-brass text-manor-stone-900 font-medium tracking-wide hover:bg-manor-brass/90 transition-colors animate-fade-in"
            style={{ animationDelay: '0.3s' }}
          >
            Explore Our Rooms
          </a>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-sm tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
