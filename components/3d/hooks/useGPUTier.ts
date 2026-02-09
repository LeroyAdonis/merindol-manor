'use client';

import { useState, useEffect } from 'react';

export type GPUTier = 'high' | 'medium' | 'low';

/**
 * Detects GPU capabilities and device performance for quality scaling
 * - Checks WebGL renderer information
 * - Considers device memory if available
 * - Automatically downgrades mobile devices
 * - Returns appropriate DPR (device pixel ratio) settings
 */
export function useGPUTier() {
  const [tier, setTier] = useState<GPUTier>('medium');
  
  useEffect(() => {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    
    if (!gl) {
      setTier('low');
      return;
    }
    
    const debugInfo = (gl as WebGLRenderingContext).getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = (gl as WebGLRenderingContext).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      const isHighEnd = /nvidia|radeon|geforce|rtx|gtx/i.test(renderer);
      const isLowEnd = /intel|mesa|swiftshader|llvmpipe/i.test(renderer);
      
      if (isHighEnd) setTier('high');
      else if (isLowEnd) setTier('low');
      else setTier('medium');
    }
    
    // Check device memory if available
    if ('deviceMemory' in navigator) {
      const memory = (navigator as any).deviceMemory;
      if (memory <= 2) setTier('low');
      else if (memory >= 8) setTier('high');
    }
    
    // Mobile detection - conservative approach for battery/performance
    if (/iPhone|iPad|Android/i.test(navigator.userAgent)) {
      setTier(prev => prev === 'high' ? 'medium' : 'low');
    }
  }, []);
  
  // DPR settings: [min, max] for adaptive pixel ratio
  const dpr: [number, number] = tier === 'high' ? [1, 2] : tier === 'medium' ? [1, 1.5] : [1, 1];
  
  return { tier, dpr };
}
