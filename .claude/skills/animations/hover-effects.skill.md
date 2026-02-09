# Skill: Hover Effects & Micro-interactions

## Purpose
Create polished hover effects and micro-interactions using Framer Motion for enhanced UX on Merindol Manor luxury guest house website.

## Target Agent
Frontend Designer Agent

## Priority
P2 - MEDIUM (Polish feature)

## Required Capabilities
- Button hover effects with heritage boutique aesthetic
- Card hover animations (rooms, amenities, experiences)
- Link hover states
- Icon animations
- Image scale effects
- Magnetic button effect (optional)
- Subtle, refined animations

## Deliverables
- Reusable hover variants
- Hover effect components
- Button component with hover states
- Card hover animations

## Implementation Steps

1. **Button Hover Effects**
```tsx
const buttonVariants = {
  hover: {
    scale: 1.02,
    boxShadow: '0 10px 30px rgba(107, 123, 60, 0.2)', // Olive shadow
    transition: { duration: 0.2, ease: 'easeOut' }
  },
  tap: {
    scale: 0.98,
    transition: { duration: 0.1 }
  }
};
```

2. **Card Hover Effects**
```tsx
const cardVariants = {
  hover: {
    y: -8,
    boxShadow: '0 20px 40px rgba(107, 123, 60, 0.15)', // Subtle olive shadow
    transition: { duration: 0.3, ease: 'easeOut' }
  }
};
```

3. **Link Hover with Arrow**
```tsx
const linkVariants = {
  hover: {
    x: 4,
    color: '#A8574C', // Terracotta
    transition: { duration: 0.2 }
  }
};

// Arrow icon rotates
const arrowVariants = {
  hover: {
    rotate: -45,
    transition: { duration: 0.2 }
  }
};
```

4. **Icon Hover Effects**
```tsx
const iconVariants = {
  hover: {
    scale: 1.1,
    rotate: 5,
    transition: { type: 'spring', stiffness: 300, damping: 20 }
  }
};
```

5. **Image Hover Scale** (for room photos, gallery)
```tsx
const imageVariants = {
  hover: {
    scale: 1.08,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};
```

6. **Magnetic Button Effect** (for primary CTAs)
```tsx
'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';

export const MagneticButton = ({ children }: { children: React.ReactNode }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set(clientX - centerX);
    y.set(clientY - centerY);
  };

  const springConfig = { damping: 25, stiffness: 200 }; // Refined spring
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  return (
    <motion.button
      style={{ x: xSpring, y: ySpring }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="bg-olive text-cream"
    >
      {children}
    </motion.button>
  );
};
```

## Success Metrics
- Hover effects feel smooth (60fps)
- No jank or stuttering
- Effects respect prefers-reduced-motion
- Consistent timing across all hovers
- Accessible focus states remain visible
- Feels refined and luxurious
- Not over-the-top or distracting

## Effort Estimate
6-8 hours

## Dependencies
- Framer Motion 12.26+

## Design System Notes

**Colors for Hover States:**
- Primary buttons (Olive): Keep `bg-olive`, add `shadow-lg shadow-olive/20`
- Secondary buttons (Terracotta): Add `shadow-lg shadow-terracotta/20`
- Ghost buttons: `bg-olive/10` on hover
- Links: `text-olive` transitioning to `text-terracotta`
- Cards: Add `shadow-olive/15`
- Images: Subtle scale (1.05 - 1.08)

**Timing:**
- Fast interactions (buttons, links): 0.15s - 0.2s
- Medium interactions (cards, images): 0.3s
- Slow/deliberate (large sections): 0.4s - 0.5s

**Easing:**
- Standard refined: `easeOut`
- Smooth: `easeInOut`
- Spring (for icons): `stiffness: 300, damping: 20`

**Transforms:**
- Small elements (buttons, icons): `scale: 1.02 - 1.05`
- Medium elements (cards): `y: -8 to -12`
- Large elements (sections): `y: -4 to -6`
- Images: `scale: 1.05 - 1.08`
- Links/arrows: `x: 4 - 8`

## Example Patterns

### 1. Button Variants

```tsx
'use client';

import { motion } from 'framer-motion';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Button = ({
  variant = 'primary',
  children,
  className = '',
  onClick
}: ButtonProps) => {
  const variants = {
    primary: {
      hover: {
        scale: 1.02,
        boxShadow: '0 10px 30px rgba(107, 123, 60, 0.2)'
      }
    },
    secondary: {
      hover: {
        scale: 1.02,
        boxShadow: '0 10px 30px rgba(168, 87, 76, 0.2)'
      }
    },
    ghost: {
      hover: {
        scale: 1.02,
        backgroundColor: 'rgba(107, 123, 60, 0.1)',
        boxShadow: '0 4px 12px rgba(107, 123, 60, 0.1)'
      }
    }
  };

  const baseClasses = {
    primary: 'bg-olive text-cream',
    secondary: 'bg-terracotta text-cream',
    ghost: 'bg-transparent text-charcoal border-2 border-charcoal/20'
  };

  return (
    <motion.button
      className={`${baseClasses[variant]} px-6 py-3 rounded-lg font-semibold ${className}`}
      variants={variants[variant]}
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};
```

### 2. Room Card with Hover

```tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface RoomCardProps {
  name: string;
  image: string;
  price: string;
  slug: string;
}

const RoomCard = ({ name, image, price, slug }: RoomCardProps) => {
  return (
    <motion.div
      className="bg-stone rounded-lg overflow-hidden shadow-sm group"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className="relative h-64 overflow-hidden">
        <motion.div
          className="relative h-full"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
        >
          <Image src={image} alt={name} fill className="object-cover" />
        </motion.div>
      </div>

      <div className="p-6">
        <h3 className="font-crimson text-xl font-bold text-charcoal mb-2">
          {name}
        </h3>
        <div className="flex justify-between items-center">
          <span className="text-olive font-semibold">{price}/night</span>
          <Link
            href={`/rooms/${slug}`}
            className="inline-flex items-center gap-2 text-charcoal hover:text-terracotta transition-colors group/link"
          >
            <span>View</span>
            <motion.span
              whileHover={{ x: 4, rotate: -45 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
```

### 3. Animated Link with Underline

```tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface AnimatedLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export const AnimatedLink = ({ href, children, className = '' }: AnimatedLinkProps) => {
  return (
    <Link href={href} className={`relative inline-block ${className}`}>
      <motion.span
        className="block"
        whileHover={{ x: 4 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.span>
      <motion.span
        className="absolute bottom-0 left-0 h-0.5 bg-olive"
        initial={{ width: 0 }}
        whileHover={{ width: '100%' }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
    </Link>
  );
};
```

### 4. Amenity Icon Hover

```tsx
'use client';

import { motion } from 'framer-motion';

interface AmenityIconProps {
  icon: string;
  label: string;
}

export const AmenityIcon = ({ icon, label }: AmenityIconProps) => {
  return (
    <motion.div
      className="flex flex-col items-center gap-3 p-6 rounded-lg bg-stone/50"
      whileHover={{
        scale: 1.05,
        boxShadow: '0 10px 30px rgba(107, 123, 60, 0.1)'
      }}
      transition={{ duration: 0.3 }}
    >
      <motion.span
        className="text-5xl"
        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.5 }}
      >
        {icon}
      </motion.span>
      <span className="text-charcoal font-medium text-sm">{label}</span>
    </motion.div>
  );
};
```

### 5. Gallery Image Hover

```tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

export const GalleryImage = ({ src, alt }: { src: string; alt: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative aspect-square overflow-hidden rounded-lg cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        animate={{ scale: isHovered ? 1.08 : 1 }}
        transition={{ duration: 0.5 }}
      >
        <Image src={src} alt={alt} fill className="object-cover" />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-olive/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <span className="bg-cream text-charcoal px-4 py-2 rounded-full text-sm font-medium">
          View
        </span>
      </motion.div>
    </motion.div>
  );
};
```

### 6. Testimonial Card Hover

```tsx
'use client';

import { motion } from 'framer-motion';

export const TestimonialCard = ({
  quote,
  author,
  location
}: {
  quote: string;
  author: string;
  location: string;
}) => {
  return (
    <motion.div
      className="bg-cream p-8 rounded-lg shadow-sm relative"
      whileHover={{
        y: -4,
        boxShadow: '0 20px 40px rgba(107, 123, 60, 0.1)'
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-6xl text-olive/20 absolute top-4 left-6 font-serif">"</div>
      <p className="text-charcoal/80 italic mb-6 relative z-10">{quote}</p>
      <div>
        <p className="font-semibold text-charcoal">{author}</p>
        <p className="text-sm text-charcoal/60">{location}</p>
      </div>
    </motion.div>
  );
};
```

### 7. Navigation Link Hover

```tsx
'use client';

import { motion, usePathname } from 'next/navigation';
import Link from 'next/link';

interface NavLinkProps {
  href: string;
  children: string;
}

export const NavLink = ({ href, children }: NavLinkProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} className="relative">
      <motion.span
        className={`block py-2 ${
          isActive ? 'text-olive font-semibold' : 'text-charcoal hover:text-olive'
        } transition-colors`}
        whileHover={{ x: 2 }}
      >
        {children}
      </motion.span>

      {isActive && (
        <motion.div
          layoutId="activeNav"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-olive"
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      )}
    </Link>
  );
};
```

## Accessibility Considerations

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

// Usage in components
const reducedMotion = useReducedMotion();

// Conditional animation
const hoverAnimation = reducedMotion
  ? {}
  : { whileHover: { scale: 1.02, boxShadow: '0 10px 30px rgba(107, 123, 60, 0.2)' } };

<motion.button {...hoverAnimation}>
  Book Your Stay
</motion.button>
```

## Focus States

```tsx
// Ensure focus states remain visible and are as polished as hover states
const focusStyles = "focus:outline-none focus:ring-2 focus:ring-olive/50 focus:ring-offset-2 focus:ring-offset-cream";

<motion.button
  className={focusStyles}
  whileHover={hoverAnimation}
  whileTap={tapAnimation}
>
  Book Now
</motion.button>
```

## Complete Example: Room Card with All Hover Effects

```tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bed, Bath, Users } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface RoomCardProps {
  name: string;
  description: string;
  image: string;
  price: string;
  capacity: string;
  size: string;
  slug: string;
}

export const RoomCard = ({
  name,
  description,
  image,
  price,
  capacity,
  size,
  slug
}: RoomCardProps) => {
  const reducedMotion = useReducedMotion();

  const cardHover = reducedMotion ? {} : {
    whileHover: { y: -8 },
    transition: { duration: 0.3 }
  };

  const imageHover = reducedMotion ? {} : {
    whileHover: { scale: 1.05 },
    transition: { duration: 0.5 }
  };

  const linkHover = reducedMotion ? {} : {
    whileHover: { x: 4 }
  };

  return (
    <motion.div
      className="bg-stone rounded-lg overflow-hidden shadow-sm group"
      {...cardHover}
    >
      <div className="relative h-64 overflow-hidden">
        <motion.div {...imageHover}>
          <Image src={image} alt={name} fill className="object-cover" />
        </motion.div>
        <div className="absolute top-4 right-4 bg-cream/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-olive font-semibold text-sm">{price}/night</span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-crimson text-2xl font-bold text-charcoal mb-2 group-hover:text-olive transition-colors">
          {name}
        </h3>
        <p className="text-charcoal/80 text-sm mb-4 line-clamp-2">{description}</p>

        <div className="flex items-center gap-4 text-sm text-charcoal/70 mb-6">
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            {capacity}
          </span>
          <span className="flex items-center gap-1">
            <Bath className="w-4 h-4" />
            En-suite
          </span>
        </div>

        <Link
          href={`/rooms/${slug}`}
          className="inline-flex items-center gap-2 text-olive font-semibold hover:text-terracotta transition-colors focus:outline-none focus:ring-2 focus:ring-olive/50 rounded"
        >
          <span>View Details</span>
          <motion.span {...linkHover}>
            <ArrowRight className="w-4 h-4" />
          </motion.span>
        </Link>
      </div>
    </motion.div>
  );
};
```
