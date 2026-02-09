'use client';

import { useEffect } from 'react';
import { initWebVitals } from '@/lib/performance/web-vitals';

/**
 * Client-only Web Vitals bootstrap.
 * Included once in `app/layout.tsx`.
 */
export function WebVitals() {
  useEffect(() => {
    initWebVitals();
  }, []);

  return null;
}
