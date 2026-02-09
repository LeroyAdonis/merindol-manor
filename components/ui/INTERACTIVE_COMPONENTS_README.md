# Interactive Components - Awwwards Level

This directory contains premium interactive components for Merindol Manor, featuring Awwwards-level interactions including magnetic buttons, custom cursor, and 3D tilt cards.

## 🎯 Components Overview

### 1. MagneticButton
Interactive button with magnetic attraction effect.

**Features:**
- Cursor within 100px radius attracts button
- Smooth spring animation following cursor
- Text moves opposite direction (parallax effect)
- Multiple variants (primary, secondary, outline)
- Multiple sizes (sm, md, lg)
- Returns to center on mouse leave
- Can be used as button or link
- Respects `prefers-reduced-motion`

**Usage:**
```tsx
import MagneticButton from '@/components/ui/MagneticButton';

// As button
<MagneticButton 
  variant="primary" 
  size="lg"
  onClick={() => console.log('clicked')}
>
  Book Now
</MagneticButton>

// As link
<MagneticButton 
  variant="secondary" 
  size="md"
  href="/rooms"
>
  View Rooms
</MagneticButton>

// Disable magnetic effect
<MagneticButton magnetic={false}>
  Standard Button
</MagneticButton>
```

**Props:**
- `children`: React.ReactNode - Button content
- `className?`: string - Additional CSS classes
- `variant?`: 'primary' | 'secondary' | 'outline' - Visual style
- `size?`: 'sm' | 'md' | 'lg' - Button size
- `href?`: string - If provided, renders as link
- `onClick?`: () => void - Click handler
- `magnetic?`: boolean - Enable/disable magnetic effect (default: true)

**Variants:**
- **Primary**: `bg-manor-brass-500 text-white` - Call-to-action buttons
- **Secondary**: `bg-manor-stone-800 text-white` - Secondary actions
- **Outline**: `border-2 border-manor-brass-500 text-manor-brass-500` - Tertiary actions

---

### 2. CustomCursor
Custom cursor that replaces the default system cursor.

**Features:**
- Small dot (8px) + larger circle (40px)
- Circle scales up on interactive elements
- Changes color/style on different contexts
- Smooth lag behind actual cursor position
- Automatically hides on touch devices
- Shows text labels on certain elements
- Respects `prefers-reduced-motion`
- GPU-accelerated with `transform` and `will-change`

**Usage:**
```tsx
// Add once in layout.tsx
import { CursorProvider } from '@/components/providers/CursorProvider';
import CustomCursor from '@/components/ui/CustomCursor';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <CursorProvider>
          <CustomCursor />
          {children}
        </CursorProvider>
      </body>
    </html>
  );
}
```

**Cursor Variants:**
- `default` - Normal cursor (dot + circle)
- `hover` - Scales up on interactive elements
- `click` - Shrinks on click
- `drag` - Changes to drag style
- `view` - Large with "View" text
- `hidden` - Hides cursor completely

---

### 3. CursorProvider & useCursor Hook
Context provider and hook for managing cursor state globally.

**Usage:**
```tsx
import { useCursor } from '@/hooks/useCursor';

function MyComponent() {
  const { setCursorVariant, setCursorText, resetCursor } = useCursor();

  return (
    <div
      onMouseEnter={() => {
        setCursorVariant('hover');
        setCursorText('Click me');
      }}
      onMouseLeave={() => resetCursor()}
    >
      Interactive element
    </div>
  );
}
```

**Hook Returns:**
- `variant`: Current cursor variant
- `text`: Current cursor text label
- `setCursorVariant(variant)`: Change cursor style
- `setCursorText(text)`: Set cursor label text
- `resetCursor()`: Reset to default state

---

### 4. MagneticLink
Text link with magnetic effect and animated underline.

**Features:**
- Subtle magnetic pull on hover
- Animated underline that slides in
- Works in navigation and body text
- Changes cursor state automatically
- Smooth spring animations
- Respects `prefers-reduced-motion`

**Usage:**
```tsx
import MagneticLink from '@/components/ui/MagneticLink';

// In body text
<p>
  Visit our{' '}
  <MagneticLink href="/rooms" cursorText="Explore">
    luxury rooms
  </MagneticLink>
  {' '}today.
</p>

// As navigation link
<MagneticLink 
  href="/about" 
  cursorText="Learn More"
  className="text-manor-brass-600"
>
  About Us
</MagneticLink>

// Disable magnetic effect
<MagneticLink href="/contact" magnetic={false}>
  Contact
</MagneticLink>
```

**Props:**
- `children`: React.ReactNode - Link text
- `href`: string - Link destination (required)
- `className?`: string - Additional CSS classes
- `magnetic?`: boolean - Enable/disable magnetic effect (default: true)
- `underlineColor?`: string - Tailwind color for underline (default: 'manor-brass-500')
- `cursorText?`: string - Text to show in cursor on hover

---

### 5. Card3D
3D tilt card with parallax layers (from Wave 3 Task 1).

**Features:**
- Mouse-follow tilt effect
- Configurable intensity
- Optional shine/glare effect
- Touch support for mobile
- Smooth spring animations
- GPU-accelerated

**Usage:**
```tsx
import Card3D from '@/components/ui/Card3D';

<Card3D intensity={0.7} glare>
  <div className="bg-white rounded-2xl p-8">
    <h3 data-depth="2">Foreground Text</h3>
    <p data-depth="1">Content</p>
    <div data-depth="0">Background Element</div>
  </div>
</Card3D>
```

---

## 🎨 Design System Integration

### Brand Colors Used
- **manor-brass-500** (#D4A574): Primary interactive color
- **manor-stone-800/900**: Secondary buttons, text
- **manor-olive-500**: Alternative accents
- **manor-stone-50**: Light backgrounds

### Animation Settings
- **Spring Physics**: `stiffness: 150, damping: 15`
- **Magnetic Radius**: 100px for buttons, 50px for links
- **Max Movement**: 20px for buttons, 5px for links
- **Cursor Lag**: Dot (fast), Circle (smooth lag)

### Performance Optimizations
- Uses `transform` only (GPU-accelerated)
- `will-change` for cursor elements
- Avoids layout thrashing
- Respects `prefers-reduced-motion`
- Hides custom cursor on touch devices

---

## 🚀 Demo Page

Visit `/interactive-demo` to see all components in action with:
- Live cursor variant examples
- All button variants and sizes
- Magnetic links in context
- 3D cards showcase
- Combined component examples

```bash
npm run dev
# Navigate to http://localhost:3000/interactive-demo
```

---

## 📱 Accessibility & UX

### Reduced Motion
All animations respect `prefers-reduced-motion` system preference:
```css
@media (prefers-reduced-motion: reduce) {
  /* Animations are disabled automatically */
}
```

### Touch Devices
- Custom cursor automatically hides on touch devices
- Magnetic effects are cursor-based only
- Touch interactions work normally

### Keyboard Navigation
- All buttons maintain keyboard accessibility
- Focus states are preserved
- Tab order is logical

### Screen Readers
- Semantic HTML maintained
- ARIA attributes preserved
- Text content fully accessible

---

## 🔧 Technical Implementation

### Dependencies
- **framer-motion**: ^12.29.0 - Animations and motion values
- **React**: ^19.2.3 - Component framework
- **TypeScript**: Full type safety

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS transforms required
- Pointer events required for magnetic effect

### Performance Targets
- **60 FPS** animations
- < 16ms frame time
- GPU acceleration enabled
- Minimal JavaScript overhead

---

## 🎯 Best Practices

### When to Use Magnetic Buttons
✅ **Do use for:**
- Primary call-to-action buttons
- Important navigation elements
- Hero section CTAs
- Feature highlights

❌ **Don't use for:**
- Form submit buttons in dense forms
- Inline text buttons
- Destructive actions (delete, remove)
- Small mobile viewports (< 768px)

### When to Use Magnetic Links
✅ **Do use for:**
- Navigation menus
- In-content featured links
- Footer links
- Call-out sections

❌ **Don't use for:**
- Body text inline links (use sparingly)
- External links (unless intentional)
- Very long link text

### Custom Cursor Considerations
- Ensure cursor contrast on all backgrounds
- Test on actual hardware (not just browser DevTools)
- Provide fallback for browsers without motion support
- Consider disabling on specific pages if needed

---

## 🐛 Troubleshooting

### Cursor not appearing
- Check if `CursorProvider` wraps your app
- Verify `CustomCursor` is rendered in layout
- Check browser console for errors
- Ensure device is not touch-only

### Magnetic effect not working
- Verify `magnetic={true}` prop (default)
- Check `prefers-reduced-motion` setting
- Ensure element has enough space (100px+ radius)
- Check for z-index conflicts

### Performance issues
- Reduce number of animated elements
- Use `magnetic={false}` for less important buttons
- Check for other heavy animations on page
- Profile with Chrome DevTools Performance tab

---

## 🔮 Future Enhancements

Potential additions for future waves:
- [ ] Magnetic effect for images
- [ ] Custom cursor trails
- [ ] Haptic feedback for touch devices
- [ ] Sound effects on interactions
- [ ] More cursor variants (loading, error, success)
- [ ] Magnetic navigation menu
- [ ] Scroll-based cursor changes
- [ ] Custom cursor for specific sections

---

## 📚 Related Documentation

- [Card3D README](./CARD3D_README.md) - 3D tilt card documentation
- [Wave 3 Task 1](./CARD3D_README.md) - 3D card implementation
- [Tailwind Config](../../tailwind.config.ts) - Brand colors and theme

---

**Built with ❤️ for Merindol Manor**
*Awwwards-level interactions for a luxury boutique hotel experience*
