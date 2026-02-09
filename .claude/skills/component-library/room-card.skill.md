# Skill: Room Card Component

## Purpose
Create reusable room card components for displaying Merindol Manor's accommodations with heritage boutique styling, hover animations, and consistent layout.

## Target Agent
Frontend Designer Agent, Coder Agent

## Priority
P0 - CRITICAL (Core component)

## Required Capabilities
- Room card with image, details, and pricing
- Hover animations with Framer Motion
- Responsive grid layout for room listings
- Link to individual room pages
- Amenity badges/icons
- Pricing display
- Accessibility

## Deliverables
- `src/components/ui/RoomCard.tsx`
- Props interface definition
- Responsive grid wrapper component
- Animation variants
- Room data structure example

## Implementation Steps

1. **Define Props Interface**
```tsx
interface RoomCardProps {
  name: string;
  description: string;
  image: string;
  price: string;
  capacity: string;
  size: string;
  amenities: string[];
  slug: string;
}
```

2. **Create Card Structure**
```tsx
<motion.article className="room-card group" whileHover={{ y: -8 }}>
  <div className="image-container overflow-hidden rounded-t-lg">
    <Image src={image} alt={name} className="transition-transform duration-500" />
  </div>
  <div className="p-6 bg-stone rounded-b-lg">
    <h3 className="font-crimson text-2xl font-bold text-charcoal">{name}</h3>
    <p className="text-charcoal/80 mt-2">{description}</p>
    <div className="amenities flex gap-2 mt-4">{amenities}</div>
    <div className="flex justify-between items-center mt-4">
      <span className="text-olive font-semibold">{price}/night</span>
      <Link href={`/rooms/${slug}`}>View Details</Link>
    </div>
  </div>
</motion.article>
```

3. **Add Hover Animations**
- Card lifts up: `whileHover={{ y: -8 }}`
- Image zooms: `whileHover={{ scale: 1.05 }}`
- Shadow increases
- "View Details" link animates in

4. **Create Grid Wrapper**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {rooms.map((room) => (
    <RoomCard key={room.slug} {...room} />
  ))}
</div>
```

5. **Apply Design System**
- Stone background for card content
- Manor Olive for pricing and CTAs
- Crimson Pro for room names
- Inter for descriptions
- Generous padding and spacing
- Elegant border radius

6. **Add Accessibility**
- Semantic article elements
- Proper heading hierarchy
- Alt text for images
- ARIA labels for amenities
- Keyboard navigation
- Link describes destination

## Success Metrics
- Cards display consistently across breakpoints
- Hover animations are smooth (60fps)
- Fully accessible with keyboard
- Responsive grid works on mobile (1 column)
- Images load optimized (Next.js Image)
- Pricing is clear and prominent
- Room details are scannable

## Effort Estimate
8-10 hours

## Dependencies
- Next.js Image component
- Framer Motion
- Lucide React icons (for amenities)
- Link component (Next.js)

## Design System Notes

**Colors:**
- Card background: `bg-stone` (#E8E0D5)
- Image background: Subtle gradient or solid
- Room name: `text-charcoal` (#2C2C2C)
- Description: `text-charcoal/80` (with opacity)
- Price: `text-olive` (#6B7B3C) - semibold
- Link/CTA: `text-olive` hover to `text-terracotta`
- Amenity badges: `bg-cream text-charcoal`

**Typography:**
- Room name: Crimson Pro, 2xl, bold (700)
- Description: Inter, base, regular (400)
- Price: Inter, lg, semibold (600)
- Capacity/size: Inter, sm, medium (500)
- Link: Inter, sm, medium (500)

**Spacing:**
- Card padding: `p-6`
- Gap between cards: `gap-8` (grid), `gap-2` (amenities)
- Margin top for elements: `mt-2`, `mt-4`
- Border radius: `rounded-lg` (8px)

**Shadows:**
- Default: `shadow-sm`
- Hover: `shadow-lg` with terracotta tint

**Animations:**
- Card hover lift: `y: -8` (8px up)
- Image zoom: `scale: 1.05` (5% larger)
- Duration: `0.3s` ease-out
- Link hover: `translateX: 4px` (arrow moves)

## Example Usage

```tsx
import { RoomCard } from '@/components/ui/RoomCard';
import { Bed, Bath, Maximize, Users } from 'lucide-react';

const rooms = [
  {
    name: 'The Olive Grove Suite',
    description: 'A spacious suite overlooking the olive groves with a private terrace and Provençal decor.',
    image: '/images/rooms/olive-grove.jpg',
    price: '€280',
    capacity: '2 guests',
    size: '45 m²',
    amenities: ['King Bed', 'Private Terrace', 'Garden View'],
    slug: 'olive-grove-suite'
  },
  {
    name: 'Vineyard Retreat',
    description: 'Elegant room with vineyard views, featuring rustic beams and modern amenities.',
    image: '/images/rooms/vineyard.jpg',
    price: '€220',
    capacity: '2 guests',
    size: '35 m²',
    amenities: ['Queen Bed', 'Vineyard View', 'Jacuzzi'],
    slug: 'vineyard-retreat'
  },
  {
    name: 'The Lavender Room',
    description: 'Cozy and charming room inspired by Provence\'s lavender fields.',
    image: '/images/rooms/lavender.jpg',
    price: '€180',
    capacity: '2 guests',
    size: '28 m²',
    amenities: ['Double Bed', 'Garden Access', 'Fireplace'],
    slug: 'lavender-room'
  }
];

export const RoomsSection = () => {
  return (
    <section className="py-20 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <h2 className="font-crimson text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Our Rooms & Suites
          </h2>
          <p className="text-charcoal/80 max-w-2xl mx-auto text-lg">
            Each room is uniquely designed to provide comfort and luxury
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <RoomCard key={room.slug} {...room} />
          ))}
        </div>
      </div>
    </section>
  );
};
```

## Animation Variants

```tsx
const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  hover: {
    y: -8,
    transition: { duration: 0.3, ease: 'easeOut' }
  }
};

const imageVariants = {
  hover: {
    scale: 1.05,
    transition: { duration: 0.5, ease: 'easeOut' }
  }
};

const linkVariants = {
  hover: { x: 4 }
};
```

## Complete Component Example

```tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Bed, Bath, Maximize, Users } from 'lucide-react';

interface RoomCardProps {
  name: string;
  description: string;
  image: string;
  price: string;
  capacity: string;
  size: string;
  amenities: string[];
  slug: string;
}

export const RoomCard = ({
  name,
  description,
  image,
  price,
  capacity,
  size,
  amenities,
  slug
}: RoomCardProps) => {
  return (
    <motion.article
      className="group bg-stone rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 right-4 bg-cream/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-olive font-semibold text-sm">{price}/night</span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-crimson text-2xl font-bold text-charcoal mb-2">
          {name}
        </h3>

        <p className="text-charcoal/80 text-sm mb-4 line-clamp-2">
          {description}
        </p>

        <div className="flex items-center gap-4 text-sm text-charcoal/70 mb-4">
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            {capacity}
          </span>
          <span className="flex items-center gap-1">
            <Maximize className="w-4 h-4" />
            {size}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="bg-cream text-charcoal text-xs px-3 py-1 rounded-full"
            >
              {amenity}
            </span>
          ))}
          {amenities.length > 3 && (
            <span className="bg-cream text-charcoal text-xs px-3 py-1 rounded-full">
              +{amenities.length - 3} more
            </span>
          )}
        </div>

        <Link
          href={`/rooms/${slug}`}
          className="inline-flex items-center gap-2 text-olive font-medium group/link hover:text-terracotta transition-colors"
        >
          View Details
          <motion.span
            className="transition-transform"
            whileHover={{ x: 4 }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.span>
        </Link>
      </div>
    </motion.article>
  );
};
```

## Accessibility Features

- Semantic `<article>` element
- Heading hierarchy maintained
- Descriptive alt text for images
- Pricing visible in overview
- Amenities as readable badges
- Clear link text with icon
- Keyboard accessible hover states via focus
- Sufficient color contrast (WCAG AA)
