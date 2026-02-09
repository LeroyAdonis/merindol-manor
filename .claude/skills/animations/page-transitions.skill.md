# Skill: Page Transitions with Framer Motion

## Purpose
Implement smooth page transitions using Framer Motion and Next.js App Router for Merindol Manor luxury guest house website.

## Target Agent
Frontend Designer Agent, Coder Agent

## Priority
P1 - HIGH (UX feature)

## Required Capabilities
- Page enter/exit animations with heritage boutique aesthetic
- Template-based transitions for Next.js App Router
- Route-based transitions
- Smooth easing functions (refined, not bouncy)
- GPU-accelerated transforms
- Scroll position management

## Deliverables
- `src/app/template.tsx` (App Router transition template)
- Transition variants with Olive/Cream colors
- Scroll to top utility
- Different transition types (fade, slide, scale)

## Implementation Steps

1. **Setup Template in App Router**
```tsx
// app/template.tsx
'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}
```

2. **Create PageWrapper Component** (alternative approach)
```tsx
import { motion } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
};
```

3. **Add Scroll to Top on Route Change**
```tsx
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export const ScrollToTop = () => {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};
```

4. **Implement Different Transition Types**
- **Fade**: Default elegant fade
- **Slide**: For specific routes (Gallery to Image view)
- **Scale**: For modals/overlays (Room detail modal)
- **Stagger**: For content reveals within pages

5. **Add Layout Transitions** (for shared elements)
```tsx
'use client';

import { LayoutGroup, motion } from 'framer-motion';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <LayoutGroup>
          {children}
        </LayoutGroup>
      </body>
    </html>
  );
}
```

## Success Metrics
- Pages transition smoothly without jank
- No layout shift during transitions
- Scroll position resets correctly on route change
- Works on mobile devices (60fps)
- Respects prefers-reduced-motion
- Transitions feel refined and luxurious
- No "jarring" movements

## Effort Estimate
4-6 hours

## Dependencies
- Framer Motion 12.26+
- Next.js 16 App Router
- React 18+

## Design System Notes

**Transition Settings:**
- **Duration**: 0.4s - 0.6s (refined, not rushed)
- **Easing**: Custom cubic-bezier [0.4, 0, 0.2, 1] or 'easeInOut'
- **Properties**: `opacity`, `y` (vertical), `scale` (for modals)
- **No**: Rotations, x-axis movement (feels unnatural for pages)

**Color Considerations:**
- Use Cream (#FDF8F3) background for fade transitions
- Avoid harsh color changes during transitions
- Subtle Olive overlay (5% opacity) for depth

**Variants:**

```tsx
// Fade transition (default, elegant)
const fadeVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 }
};

// Slide transition (for gallery, room details)
const slideVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 }
};

// Scale transition (for modals, overlays)
const scaleVariants = {
  initial: { opacity: 0, scale: 0.97 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.03 }
};

// Elegant reveal (for luxury feel)
const revealVariants = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -10, scale: 0.99 }
};
```

**Accessibility:**
```tsx
'use client';

import { useEffect, useState } from 'react';

const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersReducedMotion;
};

// In components
const reducedMotion = useReducedMotion();
const transition = reducedMotion
  ? { duration: 0 }
  : { duration: 0.5, ease: [0.4, 0, 0.2, 1] };
```

## Example Usage

### 1. Using App Router Template (Recommended)

```tsx
// app/template.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      {children}
    </motion.div>
  );
}
```

### 2. Using LayoutGroup for Shared Elements

```tsx
// app/layout.tsx
'use client';

import { LayoutGroup } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/ui/ScrollToTop';

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-cream text-charcoal">
        <LayoutGroup>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </LayoutGroup>
      </body>
    </html>
  );
}
```

### 3. Page-Specific Transitions

```tsx
// app/rooms/page.tsx
'use client';

import { motion } from 'framer-motion';
import PageWrapper from '@/components/ui/PageWrapper';

export default function RoomsPage() {
  return (
    <PageWrapper>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <header className="py-20 px-6 text-center">
          <h1 className="font-crimson text-5xl font-bold text-charcoal mb-4">
            Rooms & Suites
          </h1>
          <p className="text-charcoal/80 text-lg max-w-2xl mx-auto">
            Discover our uniquely designed accommodations
          </p>
        </header>
      </motion.div>
    </PageWrapper>
  );
}
```

### 4. Scroll to Top Utility

```tsx
// components/ui/ScrollToTop.tsx
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export const ScrollToTop = () => {
  const pathname = usePathname();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [pathname]);

  return null;
};
```

### 5. Stagger Children Pattern

```tsx
// For revealing content in sequence
const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1
    }
  }
};

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 }
};

// Usage
<motion.div variants={containerVariants} initial="initial" animate="animate" exit="exit">
  {rooms.map(room => (
    <motion.div key={room.slug} variants={itemVariants}>
      <RoomCard {...room} />
    </motion.div>
  ))}
</motion.div>
```

### 6. Route-Specific Transitions

```tsx
// template.tsx with route detection
'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Determine transition type based on route
  const getTransition = () => {
    if (pathname.startsWith('/gallery')) {
      return {
        initial: { opacity: 0, scale: 0.97 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 1.03 }
      };
    }

    if (pathname.startsWith('/rooms/')) {
      return {
        initial: { opacity: 0, x: 30 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -30 }
      };
    }

    // Default transition
    return {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 }
    };
  };

  const variants = getTransition();

  return (
    <motion.div
      key={pathname}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

## Performance Optimization

```tsx
// Use layoutId for shared element transitions
<motion.div layoutId="room-image">
  <Image src={room.image} alt={room.name} />
</motion.div>

// Use will-change for animated properties
const animatedStyle = {
  willChange: 'transform, opacity'
};

// GPU acceleration
motion.div({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' }
})
```

## Complete Page Example

```tsx
// app/rooms/[slug]/page.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { rooms } from '@/lib/data';

export default function RoomPage({ params }: { params: { slug: string } }) {
  const room = rooms.find(r => r.slug === params.slug);

  if (!room) notFound();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="bg-cream min-h-screen"
    >
      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative h-[60vh] overflow-hidden"
      >
        <Image
          src={room.image}
          alt={room.name}
          fill
          className="object-cover"
        />
      </motion.div>

      {/* Room Details */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h1 className="font-crimson text-5xl font-bold text-charcoal mb-6">
            {room.name}
          </h1>
          <p className="text-charcoal/80 text-lg leading-relaxed">
            {room.description}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
```
