# 3D Interactive Card Components

## Overview

Premium Awwwards-level 3D interactive card components for Merindol Manor, featuring mouse-follow tilt effects, parallax depth layers, spring animations, and full mobile support.

## Components

### 1. Card3D (Base Component)
**Location:** `components/ui/Card3D.tsx`

The foundational reusable 3D tilt card component with configurable effects.

#### Features
- ✅ Mouse-follow tilt effect (configurable intensity)
- ✅ Touch support for mobile devices
- ✅ Smooth spring animations with Framer Motion
- ✅ Optional shine/glare effect on hover
- ✅ GPU-accelerated transforms (60fps+)
- ✅ Respects `prefers-reduced-motion`
- ✅ TypeScript strict mode compliant

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | required | Card content with depth layers |
| `className` | `string` | `''` | Additional CSS classes |
| `intensity` | `number` | `0.5` | Tilt intensity (0-1, higher = more dramatic) |
| `glare` | `boolean` | `true` | Enable shine/glare overlay effect |
| `scale` | `number` | `1.02` | Hover scale multiplier for lift effect |
| `maxRotation` | `number` | `15` | Maximum rotation angle in degrees |

#### Usage Example

```tsx
import Card3D, { Card3DLayer } from '@/components/ui/Card3D';

<Card3D intensity={0.7} glare={true} scale={1.03} maxRotation={12}>
  <div className="card-luxury">
    <Card3DLayer depth={0}>
      {/* Background layer - moves less */}
      <Image src="/image.jpg" alt="Background" />
    </Card3DLayer>
    
    <Card3DLayer depth={1}>
      {/* Content layer - default movement */}
      <h2>Title</h2>
      <p>Description</p>
    </Card3DLayer>
    
    <Card3DLayer depth={2}>
      {/* Foreground layer - moves more, "pops out" */}
      <button>CTA Button</button>
    </Card3DLayer>
  </div>
</Card3D>
```

#### Depth Layers

Use `Card3DLayer` component to create parallax depth:

- **depth={0}**: Background layer (20px back, subtle movement)
- **depth={1}**: Content layer (0px, default position)
- **depth={2}**: Foreground layer (40px forward, more movement)
- **depth={3}**: Floating elements (60px forward, most movement)

---

### 2. RoomCard3D
**Location:** `components/sections/RoomCard3D.tsx`

Luxury 3D room cards with elevated shadows and parallax layers.

#### Layer Structure
- **Background (depth 0)**: Room image with scale-on-hover
- **Middle (depth 1)**: Room details, description, amenities
- **Foreground (depth 2)**: CTA buttons that "pop out"

#### Features
- Brass accent line animations
- Size badge with depth
- Staggered viewport animations
- Optimized image loading with Next.js Image
- Hover shadow elevation

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `room` | `Room` | required | Room data from MERINDOL_MANOR_DATA_STRUCTURES |
| `index` | `number` | `0` | Index for staggered animations |

#### Usage

```tsx
import RoomCard3D from '@/components/sections/RoomCard3D';
import { rooms } from '@/MERINDOL_MANOR_DATA_STRUCTURES';

{rooms.map((room, index) => (
  <RoomCard3D key={room.id} room={room} index={index} />
))}
```

---

### 3. ActivityCard3D
**Location:** `components/sections/ActivityCard3D.tsx`

Interactive activity cards with floating category icons and particle effects.

#### Layer Structure
- **Background (depth 0)**: Activity image with particle effects
- **Middle (depth 1)**: Title, description, hover CTA
- **Foreground (depth 2)**: Category badge
- **Floating (depth 3)**: Category icon that hovers above

#### Features
- Floating icon with rotation animation
- Subtle particle/glow effects on hover
- Category-based icon mapping
- Hover indicator with animated arrow

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `activity` | `Activity` | required | Activity data from MERINDOL_MANOR_DATA_STRUCTURES |
| `index` | `number` | `0` | Index for staggered animations |

#### Category Icons

The component automatically maps categories to emojis:
- `Cape Town`: 🏙️
- `Wildlife`: 🦁
- `Adventure`: ⚡
- `Cultural`: 🎨
- `Wine`: 🍷
- Default: ✨

#### Usage

```tsx
import ActivityCard3D from '@/components/sections/ActivityCard3D';
import { activities } from '@/MERINDOL_MANOR_DATA_STRUCTURES';

{activities.map((activity, index) => (
  <ActivityCard3D key={activity.id} activity={activity} index={index} />
))}
```

---

### 4. TestimonialCard3D
**Location:** `components/sections/TestimonialCard3D.tsx`

Elegant testimonial cards with floating quote marks and guest photos with depth.

#### Layer Structure
- **Background**: Subtle gradient with decorative pattern
- **Middle (depth 1)**: Quote content
- **Foreground (depth 2)**: Star rating and guest info
- **Floating (depth 3)**: Decorative quote marks, verification badge

#### Features
- Animated floating quote marks with glow effect
- Star rating with staggered reveal animation
- Guest photo with hover scale and glow ring
- Verification badge
- Brass accent colors

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `testimonial` | `Testimonial` | required | Testimonial data object |
| `index` | `number` | `0` | Index for staggered animations |

#### Testimonial Data Structure

```typescript
{
  guestName: string;
  guestLocation?: string;
  guestPhoto?: string; // Optional avatar image URL
  content: string;
  rating: number; // 1-5 stars
  stayDate?: string; // e.g., "October 2024"
}
```

#### Usage

```tsx
import TestimonialCard3D from '@/components/sections/TestimonialCard3D';

const testimonials = [
  {
    guestName: 'Sarah Johnson',
    guestLocation: 'London, UK',
    guestPhoto: 'https://...',
    content: 'Amazing stay!',
    rating: 5,
    stayDate: 'October 2024',
  },
];

{testimonials.map((testimonial, index) => (
  <TestimonialCard3D
    key={index}
    testimonial={testimonial}
    index={index}
  />
))}
```

---

## Demo Page

Visit `/demo-3d-cards` to see all components in action with live examples and implementation guides.

---

## Performance Optimization

### GPU Acceleration
All animations use CSS `transform` properties (not `top`/`left`) for GPU acceleration:
- `transform: translateZ()` for depth
- `transform: rotateX() rotateY()` for tilt
- `will-change: transform` for optimization

### Spring Physics
Framer Motion spring animations provide organic, natural movement:
```tsx
const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
```

### Reduced Motion
All components respect user preferences:
```css
@media (prefers-reduced-motion: reduce) {
  /* Animations are automatically reduced/disabled */
}
```

### Image Optimization
Using Next.js Image component with optimized sizes:
```tsx
sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
```

---

## Browser Support

- ✅ Chrome/Edge (latest 2 versions)
- ✅ Firefox (latest 2 versions)
- ✅ Safari (latest 2 versions)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ⚠️ Requires JavaScript enabled
- ⚠️ CSS `transform-style: preserve-3d` support required

---

## Accessibility

- Semantic HTML structure
- ARIA labels on decorative elements
- Keyboard navigation support
- Focus indicators preserved
- Respects `prefers-reduced-motion`
- Color contrast meets WCAG AA standards

---

## Customization

### Adjusting Tilt Intensity

```tsx
// Subtle effect for elegant cards
<Card3D intensity={0.3} maxRotation={8}>

// Dramatic effect for hero cards
<Card3D intensity={0.8} maxRotation={20}>
```

### Custom Depth Layers

```tsx
<Card3DLayer depth={0} className="your-class">
  {/* Custom translateZ = (0 - 1) * 20 = -20px */}
</Card3DLayer>

<Card3DLayer depth={4} className="your-class">
  {/* Custom translateZ = (4 - 1) * 20 = 60px */}
</Card3DLayer>
```

### Disabling Effects

```tsx
// Disable glare effect
<Card3D glare={false}>

// Disable hover scale
<Card3D scale={1}>

// Reduce tilt to minimal
<Card3D intensity={0.1} maxRotation={3}>
```

---

## Troubleshooting

### Cards not tilting
- Ensure Framer Motion is installed: `npm install framer-motion`
- Check browser supports `transform-style: preserve-3d`
- Verify no parent elements have `overflow: hidden`

### Performance issues
- Reduce `intensity` and `maxRotation` values
- Disable `glare` effect if not needed
- Check for other expensive animations on page

### Depth layers not visible
- Ensure parent has `perspective` CSS property
- Check `Card3DLayer` components are direct children
- Verify no conflicting z-index values

---

## Future Enhancements

Potential improvements for future iterations:
- [ ] VR/XR support for immersive experiences
- [ ] Custom parallax multipliers per layer
- [ ] Gyroscope support for mobile tilt
- [ ] More sophisticated particle systems
- [ ] WebGL-powered effects

---

## Credits

Built with:
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [TypeScript](https://www.typescriptlang.org/) - Type safety

---

## Support

For issues or questions:
1. Check the demo page at `/demo-3d-cards`
2. Review this documentation
3. Inspect browser console for errors
4. Verify all dependencies are installed

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**License:** Proprietary - Merindol Manor Project
