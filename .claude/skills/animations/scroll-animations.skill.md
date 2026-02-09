# Skill: Scroll Animations

## Purpose
Implement scroll-triggered animations using Framer Motion for engaging page reveals on Merindol Manor luxury guest house website.

## Target Agent
Frontend Designer Agent, Coder Agent

## Priority
P2 - MEDIUM (Polish feature)

## Required Capabilities
- Scroll-triggered animations with refined easing
- Intersection Observer integration
- Performance optimization (60fps)
- Progressive reveals for luxury feel
- Parallax effects for hero sections
- Staggered animations for grids

## Deliverables
- useInView hook for scroll detection
- Reusable ScrollReveal component
- Scroll variants for different animation types
- Animated section components
- Parallax components (optional)

## Implementation Steps

1. **Create useInView Hook**
```tsx
'use client';

import { useEffect, useRef, useState } from 'react';

export const useInView = (threshold = 0.1, rootMargin = '0px') => {
  const ref = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect(); // Trigger once for elegance
        }
      },
      { threshold, rootMargin }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isInView] as const;
};
```

2. **Create ScrollReveal Component**
```tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  className?: string;
}

export const ScrollReveal = ({
  children,
  delay = 0,
  direction = 'up',
  className = ''
}: ScrollRevealProps) => {
  const [ref, isInView] = useInView(0.15, '-50px');

  const variants = {
    up: { y: 60, opacity: 0 },
    down: { y: -60, opacity: 0 },
    left: { x: -60, opacity: 0 },
    right: { x: 60, opacity: 0 },
    fade: { opacity: 0 }
  };

  return (
    <motion.div
      ref={ref}
      initial={variants[direction]}
      animate={isInView ? { x: 0, y: 0, opacity: 1 } : variants[direction]}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.4, 0, 0.2, 1] // Refined cubic-bezier
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
```

3. **Create Staggered Grid Animation**
```tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

interface StaggeredGridProps {
  children: React.ReactNode[];
  className?: string;
  staggerDelay?: number;
}

export const StaggeredGrid = ({
  children,
  className = '',
  staggerDelay = 0.1
}: StaggeredGridProps) => {
  const [ref, isInView] = useInView(0.1);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'show' : 'hidden'}
      className={className}
    >
      {children.map((child, i) => (
        <motion.div key={i} variants={itemVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};
```

4. **Add Parallax Effect** (for hero images)
```tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface ParallaxSectionProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

export const ParallaxSection = ({
  children,
  speed = 0.5,
  className = ''
}: ParallaxSectionProps) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, speed * -200]);

  return (
    <section ref={ref} className={className}>
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </section>
  );
};
```

5. **Create ScaleIn Component** (for images, cards)
```tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

export const ScaleIn = ({ children }: { children: React.ReactNode }) => {
  const [ref, isInView] = useInView(0.15);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
};
```

## Success Metrics
- Animations trigger smoothly on scroll
- No performance issues (60fps maintained)
- Works on mobile devices
- Respects prefers-reduced-motion
- Elements animate from appropriate directions
- Feels refined and luxurious
- No "janky" or stuttering animations

## Effort Estimate
8-10 hours

## Dependencies
- Framer Motion 12.26+
- Intersection Observer API (built-in)

## Design System Notes

**Animation Directions:**
- Section headers: Fade up (refined)
- Room cards: Stagger from bottom (elegant)
- Gallery images: Scale in (sophisticated)
- Testimonials: Fade up with delay
- Feature lists: Stagger left-to-right
- Stats/numbers: Count up animation

**Timing:**
- Fast elements (buttons, badges): 0.5s
- Medium elements (cards, images): 0.7s
- Slow elements (sections, headers): 0.8s
- Stagger delay: 0.1s - 0.15s between items

**Easing:**
- Standard refined: `[0.4, 0, 0.2, 1]` (custom cubic-bezier)
- Smooth: `'easeInOut'`
- Never use bouncy or spring animations for scroll (feels cheap)

**Thresholds:**
- Standard reveal: 0.15 (15% visible)
- Early reveal: 0.2 (20% visible)
- Late reveal: 0.1 (10% visible)
- Root margin: -50px (triggers slightly before viewport edge)

## Example Usage

### 1. Basic Scroll Reveal

```tsx
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const ExperiencesSection = () => {
  return (
    <section className="py-20 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal direction="up">
          <h2 className="font-crimson text-4xl md:text-5xl font-bold text-charcoal mb-12">
            Authentic <span className="text-olive">Provençal</span> Experiences
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <p className="text-charcoal/80 text-lg max-w-3xl">
            Immerse yourself in the rich culture and traditions of Provence
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};
```

### 2. Staggered Room Cards

```tsx
import { StaggeredGrid } from '@/components/ui/StaggeredGrid';
import { RoomCard } from '@/components/ui/RoomCard';

const rooms = [
  { name: 'Olive Grove Suite', slug: 'olive-grove', /* ... */ },
  { name: 'Vineyard Retreat', slug: 'vineyard', /* ... */ },
  { name: 'Lavender Room', slug: 'lavender', /* ... */ }
];

const RoomsGrid = () => {
  return (
    <section className="py-20 px-6 bg-stone/30">
      <div className="max-w-7xl mx-auto">
        <StaggeredGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <RoomCard key={room.slug} {...room} />
          ))}
        </StaggeredGrid>
      </div>
    </section>
  );
};
```

### 3. Directional Reveals

```tsx
// Text from left
<ScrollReveal direction="left">
  <p className="text-charcoal/80">
    Our family has welcomed guests to Merindol Manor for over three generations...
  </p>
</ScrollReveal>

// Text from right
<ScrollReveal direction="right">
  <p className="text-charcoal/80">
    Each room is uniquely designed with Provençal antiques and fabrics...
  </p>
</ScrollReveal>

// Fade only (for subtle backgrounds)
<ScrollReveal direction="fade">
  <div className="bg-olive/10 p-8 rounded-lg">
    <p className="text-charcoal italic">
      "A truly magical place..."
    </p>
  </div>
</ScrollReveal>

// With delay for sequential reveals
<ScrollReveal direction="up" delay={0}>
  <h3>Welcome</h3>
</ScrollReveal>
<ScrollReveal direction="up" delay={0.15}>
  <p>Paragraph one...</p>
</ScrollReveal>
<ScrollReveal direction="up" delay={0.3}>
  <p>Paragraph two...</p>
</ScrollReveal>
```

### 4. Parallax Hero Section

```tsx
import { ParallaxSection } from '@/components/ui/ParallaxSection';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <ParallaxSection speed={0.3} className="relative h-screen">
      <Image
        src="/images/hero.jpg"
        alt="Merindol Manor"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/20" />
    </ParallaxSection>
  );
};
```

### 5. Scale Reveal for Images

```tsx
import { ScaleIn } from '@/components/ui/ScaleIn';

const GallerySection = () => {
  const images = ['/images/1.jpg', '/images/2.jpg', '/images/3.jpg'];

  return (
    <section className="py-20 px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {images.map((src, i) => (
          <ScaleIn key={i}>
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover" />
            </div>
          </ScaleIn>
        ))}
      </div>
    </section>
  );
};
```

## Performance Optimization

```tsx
// Use transform and opacity only (GPU-accelerated)
motion.div({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7 }
})

// Add will-change for animated properties
const animatedStyle = {
  willChange: 'transform, opacity'
};

// Unobserve after trigger (already in useInView hook)
observer.disconnect(); // Trigger once

// Use CSS containment
.animated-element {
  contain: layout style paint;
}
```

## Reduced Motion Support

```tsx
'use client';

import { useEffect, useState } from 'react';

export const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersReducedMotion;
};

// In ScrollReveal component
const reducedMotion = useReducedMotion();

const transition = reducedMotion
  ? { duration: 0 }
  : { duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] };
```

## Complete Section Example

```tsx
'use client';

import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { StaggeredGrid } from '@/components/ui/StaggeredGrid';
import { ScaleIn } from '@/components/ui/ScaleIn';

const AmenitiesSection = () => {
  const amenities = [
    { icon: '🏊', title: 'Heated Pool', description: 'Outdoor pool with garden views' },
    { icon: '🍷', title: 'Wine Cellar', description: 'Provence wine tasting experiences' },
    { icon: '🌿', title: 'Gardens', description: 'Mediterranean gardens and olive groves' },
    { icon: '🧖', title: 'Spa', description: 'Massage and wellness treatments' },
    { icon: '🚴', title: 'Bike Rentals', description: 'Explore Provence on two wheels' },
    { icon: '🍽️', title: 'Local Cuisine', description: 'Farm-to-table Provençal dishes' }
  ];

  return (
    <section className="py-24 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <ScrollReveal direction="up">
          <header className="text-center mb-16">
            <h2 className="font-crimson text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Manor <span className="text-olive">Amenities</span>
            </h2>
            <p className="text-charcoal/80 text-lg max-w-2xl mx-auto">
              Everything you need for a perfect Provençal getaway
            </p>
          </header>
        </ScrollReveal>

        {/* Grid - staggered */}
        <StaggeredGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => (
            <ScaleIn key={index}>
              <div className="bg-stone rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-5xl mb-4">{amenity.icon}</div>
                <h3 className="font-crimson text-xl font-bold text-charcoal mb-2">
                  {amenity.title}
                </h3>
                <p className="text-charcoal/80">{amenity.description}</p>
              </div>
            </ScaleIn>
          ))}
        </StaggeredGrid>

        {/* CTA - delayed reveal */}
        <ScrollReveal direction="up" delay={0.5}>
          <div className="text-center mt-16">
            <button className="bg-olive text-cream px-8 py-4 rounded-lg font-semibold hover:bg-olive/90 transition-colors">
              Book Your Stay
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
```
