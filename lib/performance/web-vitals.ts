export type WebVitalName = 'LCP' | 'FID' | 'CLS' | 'TTFB';

// Minimal local typings to avoid relying on TS DOM lib versions.
// These are compatible with the PerformanceObserver entry shapes we use.
interface LargestContentfulPaintLike extends PerformanceEntry {
  startTime: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  element?: any;
}

interface PerformanceEventTimingLike extends PerformanceEntry {
  processingStart: number;
  startTime: number;
  name: string;
}

interface LayoutShiftLike extends PerformanceEntry {
  value: number;
  hadRecentInput: boolean;
}

export interface WebVitalMetric {
  name: WebVitalName;
  value: number;
  /**
   * Optional additional info. Kept generic to allow plugging into analytics
   * providers (GA, PostHog, Segment, etc.) later.
   */
  detail?: unknown;
}

export type WebVitalsReporter = (metric: WebVitalMetric) => void;

function devLog(metric: WebVitalMetric) {
  if (process.env.NODE_ENV !== 'development') return;

  // eslint-disable-next-line no-console
  console.log('[web-vitals]', metric.name, metric.value, metric.detail ?? '');
}

/**
 * initWebVitals
 * Lightweight Web Vitals instrumentation without adding a dependency.
 * Uses native PerformanceObserver where available.
 */
export function initWebVitals(reporter: WebVitalsReporter = devLog) {
  if (typeof window === 'undefined') return;

  const report = (metric: WebVitalMetric) => {
    try {
      reporter(metric);
    } catch {
      // Never allow telemetry to break UX.
    }
  };

  // TTFB from NavigationTiming.
  try {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (nav) {
      report({ name: 'TTFB', value: nav.responseStart, detail: { type: nav.type } });
    }
  } catch {
    // ignore
  }

  // LCP
  try {
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const last = entries[entries.length - 1] as LargestContentfulPaintLike | undefined;
      if (!last) return;
      report({ name: 'LCP', value: last.startTime, detail: { element: (last as any).element?.tagName } });
    });
    lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true } as PerformanceObserverInit);

    // Stop observing after user interaction for better accuracy.
    const stop = () => {
      try {
        lcpObserver.disconnect();
      } catch {
        // ignore
      }
      window.removeEventListener('pointerdown', stop);
      window.removeEventListener('keydown', stop);
    };
    window.addEventListener('pointerdown', stop, { once: true, passive: true });
    window.addEventListener('keydown', stop, { once: true });
  } catch {
    // ignore
  }

  // FID (via `first-input`).
  try {
    const fidObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as unknown as PerformanceEventTimingLike[]) {
        // processingStart - startTime approximates input delay.
        const value = Math.max(0, entry.processingStart - entry.startTime);
        report({ name: 'FID', value, detail: { type: entry.name } });
      }
    });
    fidObserver.observe({ type: 'first-input', buffered: true } as PerformanceObserverInit);
  } catch {
    // ignore
  }

  // CLS
  try {
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as unknown as LayoutShiftLike[]) {
        if (entry.hadRecentInput) continue;
        clsValue += entry.value;
      }
      report({ name: 'CLS', value: clsValue });
    });
    clsObserver.observe({ type: 'layout-shift', buffered: true } as PerformanceObserverInit);
  } catch {
    // ignore
  }
}
