'use client';

import { gsap, ScrollTrigger, luxuryEase, revealEase } from './gsap-config';

/**
 * Reusable scroll animation utilities
 */

/**
 * Fade in element on scroll
 */
export function fadeIn(
  element: HTMLElement | string,
  options: {
    delay?: number;
    duration?: number;
    y?: number;
    stagger?: number;
  } = {}
) {
  const { delay = 0, duration = 0.8, y = 30, stagger = 0 } = options;
  
  return gsap.from(element, {
    opacity: 0,
    y,
    duration,
    delay,
    stagger,
    ease: luxuryEase,
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });
}

/**
 * Scale reveal on scroll
 */
export function scaleReveal(
  element: HTMLElement | string,
  options: {
    delay?: number;
    duration?: number;
    scale?: number;
  } = {}
) {
  const { delay = 0, duration = 1, scale = 0.8 } = options;
  
  return gsap.from(element, {
    scale,
    opacity: 0,
    duration,
    delay,
    ease: revealEase,
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
  });
}

/**
 * Parallax effect on scroll
 */
export function parallax(
  element: HTMLElement | string,
  options: {
    yPercent?: number;
    speed?: number;
  } = {}
) {
  const { yPercent = -20, speed = 1 } = options;
  
  return gsap.to(element, {
    yPercent,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: speed,
    },
  });
}

/**
 * Stagger fade in for lists/grids
 */
export function staggerFadeIn(
  container: HTMLElement | string,
  childSelector: string,
  options: {
    delay?: number;
    stagger?: number;
    y?: number;
  } = {}
) {
  const { delay = 0, stagger = 0.1, y = 30 } = options;
  
  return gsap.from(`${container} ${childSelector}`, {
    opacity: 0,
    y,
    duration: 0.8,
    delay,
    stagger,
    ease: luxuryEase,
    scrollTrigger: {
      trigger: container,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    },
  });
}

/**
 * Pin section while scrolling
 */
export function pinSection(
  element: HTMLElement | string,
  options: {
    endTrigger?: string;
    pinSpacing?: boolean;
  } = {}
) {
  const { endTrigger, pinSpacing = true } = options;
  
  return ScrollTrigger.create({
    trigger: element,
    start: 'top top',
    end: endTrigger ? `${endTrigger} bottom` : 'bottom top',
    pin: true,
    pinSpacing,
  });
}

/**
 * Horizontal scroll section
 */
export function horizontalScroll(
  container: HTMLElement | string,
  options: {
    snap?: boolean;
  } = {}
) {
  const { snap = false } = options;
  
  const sections = gsap.utils.toArray(`${container} > *`);
  
  return gsap.to(sections, {
    xPercent: -100 * (sections.length - 1),
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 1,
      snap: snap ? 1 / (sections.length - 1) : undefined,
      end: () => `+=${(sections.length - 1) * window.innerWidth}`,
    },
  });
}
