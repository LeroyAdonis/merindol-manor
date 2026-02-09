# Animation Components

A comprehensive collection of production-ready, Awwwards-level animation components for Merindol Manor. Built with Framer Motion, optimized for 60fps performance, and fully accessible.

## Features

✅ **Smooth 60fps animations** with GPU-accelerated transforms  
✅ **Accessibility-first** with automatic reduced motion support  
✅ **Performance-optimized** using Intersection Observer  
✅ **TypeScript strict mode** compliant  
✅ **Luxury easing curve** `[0.16, 1, 0.3, 1]` for high-end feel  
✅ **Zero layout shift** during animations  

---

## Components

### 1. ScrollReveal

Reusable scroll-triggered reveal animation with multiple direction options.

**Props:**
- `direction` - Animation direction: `'up' | 'down' | 'left' | 'right' | 'none'` (default: `'up'`)
- `delay` - Animation delay in seconds (default: `0`)
- `duration` - Animation duration in seconds (default: `1`)
- `once` - Animate only once (default: `true`)
- `threshold` - Intersection threshold 0-1 (default: `0.2`)
- `className` - Additional CSS classes
- `children` - React node to animate

**Example:**
```tsx
<ScrollReveal direction="up" delay={0.2}>
  <h1>Animated Heading</h1>
</ScrollReveal>
```

---

### 2. TextReveal

Character or word-by-word text reveal with staggered animation. Perfect for luxury headings.

**Props:**
- `mode` - Split text by: `'words' | 'chars'` (default: `'words'`)
- `as` - HTML element: `'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'` (default: `'p'`)
- `delay` - Initial delay in seconds (default: `0`)
- `duration` - Duration per item in seconds (default: `0.8`)
- `staggerDelay` - Delay between items in seconds (default: `0.03`)
- `once` - Animate only once (default: `true`)
- `className` - Additional CSS classes
- `children` - Text string to animate

**Example:**
```tsx
<TextReveal 
  as="h1" 
  mode="words"
  className="text-6xl font-display"
>
  Discover Merindol Manor
</TextReveal>
```

---

### 3. ParallaxSection

Creates parallax scrolling effect where content moves at different speeds.

**Props:**
- `speed` - Parallax multiplier: `0.5` = slower, `1.5` = faster (default: `0.5`)
- `direction` - Movement direction: `'up' | 'down'` (default: `'up'`)
- `className` - Additional CSS classes
- `children` - React node to animate

**Example:**
```tsx
<ParallaxSection speed={0.5}>
  <div className="bg-cover" style={{ backgroundImage: 'url(...)' }}>
    Content moves slower than scroll
  </div>
</ParallaxSection>
```

---

### 4. StaggerContainer

Container that automatically staggers animations of its children.

**Props:**
- `staggerDelay` - Delay between each child in seconds (default: `0.1`)
- `initialDelay` - Delay before first child in seconds (default: `0`)
- `direction` - Animation direction: `'up' | 'down' | 'left' | 'right' | 'none'` (default: `'up'`)
- `once` - Animate only once (default: `true`)
- `className` - Additional CSS classes
- `children` - React nodes to animate

**Example:**
```tsx
<StaggerContainer staggerDelay={0.15} className="grid grid-cols-3 gap-8">
  <Card />
  <Card />
  <Card />
</StaggerContainer>
```

---

### 5. ImageReveal

Image reveal with curtain/wipe effect on scroll. Includes scale animation.

**Props:**
- `src` - Image source URL (required)
- `alt` - Image alt text (required)
- `direction` - Curtain reveal direction: `'left' | 'right' | 'top' | 'bottom'` (default: `'left'`)
- `delay` - Animation delay in seconds (default: `0`)
- `duration` - Animation duration in seconds (default: `1.2`)
- `once` - Animate only once (default: `true`)
- `fill` - Use Next.js fill mode (default: `false`)
- `width` - Image width (if not using fill)
- `height` - Image height (if not using fill)
- `priority` - Load image with priority (default: `false`)
- `sizes` - Responsive image sizes
- `quality` - Image quality 1-100 (default: `85`)
- `className` - Image CSS classes
- `containerClassName` - Container CSS classes

**Example:**
```tsx
<ImageReveal
  src="/images/room.jpg"
  alt="Luxury Suite"
  direction="left"
  fill
  className="object-cover"
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

---

### 6. SectionDivider

Animated divider that draws on scroll with optional decorative elements.

**Props:**
- `color` - Color theme: `'brass' | 'stone' | 'white'` (default: `'brass'`)
- `withDecoration` - Add decorative brass elements (default: `false`)
- `delay` - Animation delay in seconds (default: `0`)
- `once` - Animate only once (default: `true`)
- `className` - Additional CSS classes

**Example:**
```tsx
<SectionDivider color="brass" withDecoration />
```

---

## Animation Timings (Luxury Feel)

For consistent, high-end feel across the site:

- **Duration:** 0.8-1.2s for reveals
- **Easing:** `[0.16, 1, 0.3, 1]` (custom luxury cubic-bezier)
- **Stagger:** 0.1-0.15s between items
- **Threshold:** 0.2 (trigger when 20% visible)
- **Delay:** 0-0.5s for sequential elements

---

## Accessibility

All components respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  /* Animations instantly complete */
}
```

When reduced motion is enabled:
- Duration becomes `0`
- Delays become `0`
- Elements appear instantly in final state
- No performance impact

---

## Performance Best Practices

### ✅ DO:
- Use `transform` and `opacity` for animations (GPU-accelerated)
- Set `once={true}` for most animations (default)
- Use `will-change-transform` for parallax elements
- Leverage Intersection Observer (built-in)
- Test on mobile devices

### ❌ DON'T:
- Animate `width`, `height`, `top`, `left` (causes reflow)
- Create animations longer than 1.5s
- Animate too many elements simultaneously
- Nest multiple animation components unnecessarily
- Use animations on initial page load (above the fold)

---

## Usage Examples

### Section Header with Full Animation Suite
```tsx
<div className="text-center mb-16">
  <ScrollReveal direction="up" delay={0.1}>
    <p className="text-sm uppercase tracking-wider text-brass">
      Luxury Accommodation
    </p>
  </ScrollReveal>
  
  <TextReveal 
    as="h2" 
    mode="words"
    className="text-6xl font-display"
    delay={0.2}
  >
    Our Elegant Suites
  </TextReveal>
  
  <SectionDivider color="brass" withDecoration delay={0.4} />
  
  <ScrollReveal direction="up" delay={0.5}>
    <p className="text-lg text-stone-700 max-w-3xl mx-auto">
      Experience unparalleled luxury in the heart of wine country.
    </p>
  </ScrollReveal>
</div>
```

### Image Grid with Staggered Reveals
```tsx
<StaggerContainer 
  staggerDelay={0.15} 
  className="grid grid-cols-3 gap-8"
>
  {images.map((image) => (
    <ImageReveal
      key={image.id}
      src={image.src}
      alt={image.alt}
      fill
      className="aspect-square object-cover rounded-lg"
    />
  ))}
</StaggerContainer>
```

### Parallax Hero Section
```tsx
<ParallaxSection speed={0.6} className="h-screen">
  <div 
    className="h-full bg-cover bg-center"
    style={{ backgroundImage: 'url(/hero.jpg)' }}
  >
    <div className="h-full flex items-center justify-center">
      <TextReveal as="h1" className="text-8xl text-white">
        Merindol Manor
      </TextReveal>
    </div>
  </div>
</ParallaxSection>
```

---

## TypeScript Support

All components are fully typed with strict mode compliance:

```tsx
import { ScrollReveal, TextReveal, StaggerContainer } from '@/components/animations';

// Full IntelliSense support
<ScrollReveal direction="up" /* autocomplete works here */>
  <div>Content</div>
</ScrollReveal>
```

---

## Browser Support

- **Modern browsers:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Intersection Observer:** 97%+ global support
- **Framer Motion:** Optimized for all evergreen browsers
- **Fallback:** Instant reveal on unsupported browsers

---

## Testing

Components have been tested for:
- ✅ Performance (60fps on mid-tier devices)
- ✅ Accessibility (WCAG 2.1 AA compliant)
- ✅ Reduced motion preferences
- ✅ Mobile responsiveness
- ✅ Browser compatibility
- ✅ TypeScript strict mode

---

## Credits

Built with:
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Next.js Image](https://nextjs.org/docs/api-reference/next/image) - Optimized images
- Custom luxury easing inspired by Apple and Awwwards sites

---

## Migration Guide

### From basic motion.div:
```tsx
// Before
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <h1>Title</h1>
</motion.div>

// After
<ScrollReveal direction="up" duration={0.8}>
  <h1>Title</h1>
</ScrollReveal>
```

### From manual stagger:
```tsx
// Before
<div>
  {items.map((item, index) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card item={item} />
    </motion.div>
  ))}
</div>

// After
<StaggerContainer staggerDelay={0.1}>
  {items.map((item) => (
    <Card key={item.id} item={item} />
  ))}
</StaggerContainer>
```

---

**Questions or issues?** Check the component source code or create an issue.
