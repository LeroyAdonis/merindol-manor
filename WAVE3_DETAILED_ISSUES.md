# WAVE 3 - Detailed Issues and Fixes

## 🟠 MAJOR ISSUE #1: Non-Passive Event Listeners

### Location: `components/ui/CustomCursor.tsx:88-90`

### Current Code:
```typescript
window.addEventListener('mousemove', handleMouseMove);
document.addEventListener('mouseleave', handleMouseLeave);
document.addEventListener('mouseenter', handleMouseEnter);
```

### Problem:
Event listeners not marked as passive can block scrolling on mobile devices. The browser must wait for the event handler to complete before it can scroll.

### Impact:
- Scroll jank on mobile devices
- Poor scroll performance
- Lower Lighthouse performance scores
- Bad user experience on touch devices

### Fix:
```typescript
window.addEventListener('mousemove', handleMouseMove, { passive: true });
document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
document.addEventListener('mouseenter', handleMouseEnter, { passive: true });
```

### Why This Works:
Adding `{ passive: true }` tells the browser that the event handler will not call `preventDefault()`, allowing the browser to scroll immediately without waiting for the JavaScript to execute.

### Time to Fix: 5 minutes

---

## 🟠 MAJOR ISSUE #2: Motion Value Reads in Render Cycle

### Location: `components/ui/MagneticButton.tsx:154-156, 186-188`

### Current Code:
```typescript
<motion.span
  className="relative z-10 block"
  animate={{
    x: -x.get() * 0.5,  // ❌ Synchronous read during render
    y: -y.get() * 0.5,
  }}
  transition={{ stiffness: 200, damping: 20, type: 'spring' }}
>
  {children}
</motion.span>
```

### Problem:
- `x.get()` reads the motion value synchronously during the render phase
- This breaks React's declarative model
- Motion value changes won't trigger re-renders
- Creates potential animation sync issues
- Not idiomatic Framer Motion usage

### Impact:
- Text parallax effect may not work as expected
- Potential performance issues
- Animation smoothness degraded

### Fix (Recommended):
```typescript
// At component top level:
const textX = useTransform(x, (value) => -value * 0.5);
const textY = useTransform(y, (value) => -value * 0.5);

// In JSX:
<motion.span
  className="relative z-10 block"
  style={{
    x: textX,
    y: textY,
  }}
>
  {children}
</motion.span>
```

### Why This Works:
- `useTransform` creates a new motion value that automatically updates when `x` changes
- Using `style` instead of `animate` avoids unnecessary animation cycles
- Follows Framer Motion best practices
- Better performance (no re-renders)

### Alternative Fix:
```typescript
<motion.span
  className="relative z-10 block"
  style={{
    x: useTransform(x, v => -v * 0.5),
    y: useTransform(y, v => -v * 0.5),
  }}
>
  {children}
</motion.span>
```

### Files to Update:
- Line 151-160 (link variant)
- Line 183-192 (button variant)

### Time to Fix: 15 minutes

---

## 🟠 MAJOR ISSUE #3: Dynamic Tailwind Class Construction

### Location: `components/ui/MagneticLink.tsx:108`

### Current Code:
```typescript
<motion.span
  className={`absolute bottom-0 left-0 h-[2px] bg-${underlineColor}`}
  initial={{ width: '0%' }}
  animate={{
    width: isHovered ? '100%' : '0%',
  }}
  transition={{
    duration: 0.3,
    ease: [0.33, 1, 0.68, 1],
  }}
  style={{
    originX: 0,
  }}
/>
```

### Problem:
**CRITICAL:** Tailwind CSS purges unused classes at build time using static analysis. Dynamic class names like `bg-${underlineColor}` are NOT detected by the purger and will be removed from the production build.

### Impact:
- **Visual regression in production**
- Underline color customization completely broken
- Only works in development (where Tailwind doesn't purge)
- Silent failure (no error messages)
- User reports: "Links look wrong in production"

### Fix Option 1 (Recommended): Inline Style
```typescript
<motion.span
  className="absolute bottom-0 left-0 h-[2px]"
  initial={{ width: '0%' }}
  animate={{
    width: isHovered ? '100%' : '0%',
  }}
  transition={{
    duration: 0.3,
    ease: [0.33, 1, 0.68, 1],
  }}
  style={{
    originX: 0,
    backgroundColor: underlineColor.includes('manor-') 
      ? `rgb(var(--color-${underlineColor}) / 1)` 
      : underlineColor,
  }}
/>
```

### Fix Option 2: Class Mapping
```typescript
// At component top level:
const underlineColorClasses: Record<string, string> = {
  'manor-brass-500': 'bg-manor-brass-500',
  'manor-brass-300': 'bg-manor-brass-300',
  'manor-olive-500': 'bg-manor-olive-500',
  'manor-olive-600': 'bg-manor-olive-600',
  'manor-terra-500': 'bg-manor-terra-500',
};

// In JSX:
<motion.span
  className={cn(
    'absolute bottom-0 left-0 h-[2px]',
    underlineColorClasses[underlineColor] || 'bg-manor-brass-500'
  )}
  // ... rest of props
/>
```

### Fix Option 3: Tailwind Safelist (Not Recommended)
```javascript
// tailwind.config.ts
module.exports = {
  safelist: [
    'bg-manor-brass-500',
    'bg-manor-brass-300',
    'bg-manor-olive-500',
    // ... all possible colors (increases bundle size)
  ],
}
```

### Recommended Approach:
**Use Fix Option 1** with CSS custom properties. This is most flexible and doesn't require maintaining a class mapping or bloating the CSS bundle.

### Time to Fix: 10 minutes

---

## 🟡 MINOR ISSUE #1: Missing Keyboard Navigation

### Locations: All interactive components

### Problem:
- MagneticButton, MagneticLink, Card3D have no keyboard event handlers
- Keyboard users cannot trigger magnetic effects
- Focus management not implemented

### Impact:
- Reduced accessibility
- Keyboard-only users miss interactive effects
- WCAG 2.1 Level A compliance issues

### Fix:
```typescript
// In MagneticButton:
const handleFocus = () => {
  setIsHovered(true);
};

const handleBlur = () => {
  setIsHovered(false);
  x.set(0);
  y.set(0);
};

// Add to button/link:
onFocus={handleFocus}
onBlur={handleBlur}
```

### Time to Fix: 20 minutes (all components)

---

## 🟡 MINOR ISSUE #2: Missing Focus Indicators

### Locations: MagneticButton, MagneticLink

### Problem:
No visible focus ring for keyboard navigation.

### Impact:
- WCAG 2.1 Level AA non-compliance
- Poor user experience for keyboard users
- Difficult to see which element is focused

### Fix:
```typescript
// Add to className:
className={cn(
  baseStyles,
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-manor-brass-500',
  // ... other classes
)}
```

### Time to Fix: 10 minutes

---

## 🟡 MINOR ISSUE #3: Context Provider Re-renders

### Location: `components/providers/CursorProvider.tsx:49-55`

### Current Code:
```typescript
const value: CursorContextValue = {
  variant,
  text,
  setCursorVariant,
  setCursorText,
  resetCursor,
};
```

### Problem:
Context value object is recreated on every render, causing all consumers to re-render even when values haven't changed.

### Impact:
- Minor performance overhead
- Unnecessary re-renders of consuming components
- Not critical but inefficient

### Fix:
```typescript
const value: CursorContextValue = useMemo(() => ({
  variant,
  text,
  setCursorVariant,
  setCursorText,
  resetCursor,
}), [variant, text, setCursorVariant, setCursorText, resetCursor]);
```

### Time to Fix: 2 minutes

---

## 🟡 MINOR ISSUE #4: Missing ARIA Labels

### Locations: Various

### Problem:
- Interactive elements lack descriptive ARIA labels
- Screen reader users don't get proper context

### Impact:
- Poor screen reader experience
- WCAG compliance issues

### Fix Examples:
```typescript
// MagneticButton with href:
<motion.a
  {...commonProps}
  href={href}
  aria-label={ariaLabel || children.toString()}
/>

// CustomCursor elements:
<motion.div
  role="presentation"
  aria-hidden="true"
  // ... cursor dot
/>
```

### Time to Fix: 15 minutes

---

## 🟡 MINOR ISSUE #5: No Error Boundaries

### Problem:
No error boundaries to catch animation/rendering errors.

### Impact:
- Entire app crashes if component throws
- Poor user experience on errors

### Fix:
Create `components/ui/InteractiveErrorBoundary.tsx`:
```typescript
'use client';

import { Component, ReactNode } from 'react';

export class InteractiveErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  { hasError: boolean }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <div>Interactive feature unavailable</div>;
    }
    return this.props.children;
  }
}
```

### Time to Fix: 20 minutes

---

## Summary of Required Fixes

### Must Fix Before Production (Major Issues):
1. ✅ **Passive event listeners** (5 min) - CustomCursor.tsx
2. ✅ **Motion value usage** (15 min) - MagneticButton.tsx
3. ✅ **Dynamic Tailwind class** (10 min) - MagneticLink.tsx

**Total Time: 30 minutes**

### Should Fix (Minor Issues - Optional):
4. Keyboard navigation (20 min)
5. Focus indicators (10 min)
6. Context memoization (2 min)
7. ARIA labels (15 min)
8. Error boundaries (20 min)

**Total Time: 67 minutes**

### Grand Total: ~1.5-2 hours for all fixes

