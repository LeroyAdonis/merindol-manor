'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * GSAP configuration and setup
 * - Registers ScrollTrigger plugin
 * - Defines luxury easing curves
 * - Provides default animation configurations
 */

// Register plugins (only in browser environment)
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Luxury easing curves for premium feel
 * - luxuryEase: Smooth, sophisticated transitions
 * - revealEase: Balanced reveal animations
 * - smoothEase: Ultra-smooth, gradual easing
 */
export const luxuryEase = 'power3.out';
export const revealEase = 'power2.inOut';
export const smoothEase = 'power4.out';

/**
 * Default animation configuration
 */
export const defaultConfig = {
  duration: 0.8,
  ease: luxuryEase,
};

/**
 * Scroll animation defaults
 */
export const scrollConfig = {
  start: 'top bottom',
  end: 'bottom top',
  scrub: 1,
  markers: false, // Set to true for debugging
};

export { gsap, ScrollTrigger };
