'use client';

import { PropsWithChildren, useEffect, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, cubicBezier, motion } from 'framer-motion';

export type PageTransitionVariant = 'fade' | 'wipe-left' | 'wipe-right';

export interface PageTransitionProps extends PropsWithChildren {
  variant?: PageTransitionVariant;
  /**
   * When enabled, stores scroll position per-route and restores it on revisit.
   * This helps keep a "cinematic" continuity when navigating away/back.
   */
  preserveScroll?: boolean;
  className?: string;
}

const SCROLL_KEY = 'mm:scrollY:';

function isBrowser() {
  return typeof window !== 'undefined';
}

/**
 * App Router friendly page transitions.
 * - Uses pathname as key so transitions run on navigation.
 * - Optional directional wipe overlay for editorial feel.
 * - Optional scroll position capture/restore.
 */
export function PageTransition({
  children,
  variant = 'fade',
  preserveScroll = true,
  className = '',
}: PageTransitionProps) {
  const pathname = usePathname();

  // Capture scroll for the current route before it changes.
  useEffect(() => {
    if (!preserveScroll || !isBrowser()) return;

    const handler = () => {
      // store during scroll and also on unload/visibility change
      window.sessionStorage.setItem(`${SCROLL_KEY}${pathname}`, String(window.scrollY || 0));
    };

    window.addEventListener('scroll', handler, { passive: true });
    window.addEventListener('beforeunload', handler);
    document.addEventListener('visibilitychange', handler);

    return () => {
      window.removeEventListener('scroll', handler);
      window.removeEventListener('beforeunload', handler);
      document.removeEventListener('visibilitychange', handler);
    };
  }, [pathname, preserveScroll]);

  // Restore scroll for this route when it mounts.
  useEffect(() => {
    if (!preserveScroll || !isBrowser()) return;

    const stored = window.sessionStorage.getItem(`${SCROLL_KEY}${pathname}`);
    if (!stored) return;

    const y = Number(stored);
    if (Number.isFinite(y) && y > 0) {
      // Defer until layout settles.
      window.requestAnimationFrame(() => {
        // Use immediate scroll restoration (avoid smooth which can feel "laggy" during transitions)
        window.scrollTo(0, y);
      });
    }
  }, [pathname, preserveScroll]);

  const motionProps = useMemo(() => {
    const easeOut = cubicBezier(0.22, 1, 0.36, 1);
    const easeIn = cubicBezier(0.22, 0.8, 0.2, 1);
    switch (variant) {
      case 'wipe-left':
        return {
          initial: { opacity: 0, scale: 0.995 },
          animate: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: easeOut } },
          exit: { opacity: 0, scale: 1.005, transition: { duration: 0.4, ease: easeIn } },
          overlayFrom: { x: '0%' },
          overlayTo: { x: '-120%' },
        };
      case 'wipe-right':
        return {
          initial: { opacity: 0, scale: 0.995 },
          animate: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: easeOut } },
          exit: { opacity: 0, scale: 1.005, transition: { duration: 0.4, ease: easeIn } },
          overlayFrom: { x: '0%' },
          overlayTo: { x: '120%' },
        };
      case 'fade':
      default:
        return {
          initial: { opacity: 0, scale: 0.997 },
          animate: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: easeOut } },
          exit: { opacity: 0, scale: 1.004, transition: { duration: 0.35, ease: easeIn } },
          overlayFrom: null,
          overlayTo: null,
        };
    }
  }, [variant]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        className={className}
        initial={motionProps.initial}
        animate={motionProps.animate}
        exit={motionProps.exit}
      >
        {(variant === 'wipe-left' || variant === 'wipe-right') && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-[999] page-wipe"
            initial={motionProps.overlayFrom ?? undefined}
            animate={motionProps.overlayTo ?? undefined}
            transition={{ duration: 0.7, ease: cubicBezier(0.2, 0.8, 0.2, 1) }}
          />
        )}

        {children}
      </motion.div>
    </AnimatePresence>
  );
}
