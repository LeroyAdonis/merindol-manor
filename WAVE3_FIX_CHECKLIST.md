# WAVE 3 - Fix Checklist for Developer

**Priority:** HIGH  
**Estimated Time:** 60 minutes  
**Target:** Production deployment readiness

---

## 🔴 CRITICAL - Must Fix (30 minutes)

### ☐ Fix #1: Dynamic Tailwind Class (10 min)
**File:** `components/ui/MagneticLink.tsx`  
**Line:** 108  
**Issue:** Dynamic class `bg-${underlineColor}` will be purged in production

**Current Code:**
```typescript
<motion.span
  className={`absolute bottom-0 left-0 h-[2px] bg-${underlineColor}`}
```

**Fixed Code:**
```typescript
<motion.span
  className="absolute bottom-0 left-0 h-[2px]"
  style={{
    backgroundColor: underlineColor.startsWith('#') 
      ? underlineColor 
      : `rgb(var(--color-${underlineColor}) / 1)`,
  }}
```

**Test:** Verify underline colors work on hover

---

### ☐ Fix #2: Motion Value Usage (15 min)
**File:** `components/ui/MagneticButton.tsx`  
**Lines:** 154-156, 186-188  
**Issue:** Using `x.get()` in animate prop (anti-pattern)

**Current Code (appears twice):**
```typescript
<motion.span
  className="relative z-10 block"
  animate={{
    x: -x.get() * 0.5,
    y: -y.get() * 0.5,
  }}
  transition={{ stiffness: 200, damping: 20, type: 'spring' }}
>
```

**Fixed Code:**
```typescript
// Add at component top level (after line 52):
const textX = useTransform(x, (value) => -value * 0.5);
const textY = useTransform(y, (value) => -value * 0.5);

// Replace both instances with:
<motion.span
  className="relative z-10 block"
  style={{
    x: textX,
    y: textY,
  }}
>
```

**Import Required:** Make sure `useTransform` is imported:
```typescript
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
```

**Test:** Verify text parallax effect still works

---

### ☐ Fix #3: Passive Event Listeners (5 min)
**File:** `components/ui/CustomCursor.tsx`  
**Lines:** 88-90  
**Issue:** Event listeners not marked as passive (blocks scrolling)

**Current Code:**
```typescript
window.addEventListener('mousemove', handleMouseMove);
document.addEventListener('mouseleave', handleMouseLeave);
document.addEventListener('mouseenter', handleMouseEnter);
```

**Fixed Code:**
```typescript
window.addEventListener('mousemove', handleMouseMove, { passive: true });
document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
document.addEventListener('mouseenter', handleMouseEnter, { passive: true });
```

**Also Update Cleanup (lines 93-95):**
```typescript
window.removeEventListener('mousemove', handleMouseMove, { passive: true });
document.removeEventListener('mouseleave', handleMouseLeave, { passive: true });
document.removeEventListener('mouseenter', handleMouseEnter, { passive: true });
```

**Note:** The `{ passive: true }` option must match in both add and remove calls.

**Test:** Verify smooth scrolling with cursor active

---

## 🟡 RECOMMENDED - Accessibility (30 minutes)

### ☐ Fix #4: Keyboard Navigation (20 min)
**Files:** `MagneticButton.tsx`, `MagneticLink.tsx`, `Card3D.tsx`  
**Issue:** No keyboard support (WCAG Level A violation)

**Add to MagneticButton.tsx:**
```typescript
// Add handlers after line 93:
const handleFocus = () => {
  setIsHovered(true);
};

const handleBlur = () => {
  setIsHovered(false);
  x.set(0);
  y.set(0);
};

// Add to commonProps (line 132):
const commonProps = {
  className: buttonClasses,
  style: motionStyles,
  onMouseMove: handleMouseMove,
  onMouseLeave: handleMouseLeave,
  onMouseEnter: handleMouseEnter,
  onFocus: handleFocus,    // ADD THIS
  onBlur: handleBlur,       // ADD THIS
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
  transition: { duration: 0.2 },
};
```

**Add to MagneticLink.tsx:**
```typescript
// Add to motion.a props (around line 98):
onFocus={handleMouseEnter}
onBlur={handleMouseLeave}
```

**Add to Card3D.tsx:**
```typescript
// Add to motion.div props (around line 119):
onFocus={() => setIsHovered(true)}
onBlur={handleLeave}
tabIndex={0}  // Make focusable
```

**Test:** Tab through elements, verify effects trigger on focus

---

### ☐ Fix #5: Focus Indicators (10 min)
**Files:** `MagneticButton.tsx`, `MagneticLink.tsx`  
**Issue:** No visible focus ring (WCAG Level AA violation)

**MagneticButton.tsx - Update baseStyles (line 114):**
```typescript
const baseStyles = 'relative inline-block font-sans font-medium rounded-lg transition-colors duration-300 cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manor-brass-500 focus-visible:ring-offset-2';
```

**MagneticLink.tsx - Update className (line 93):**
```typescript
className={cn(
  'relative inline-block cursor-pointer',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manor-brass-500 focus-visible:ring-offset-1',
  className
)}
```

**Card3D.tsx - Update className (line 112):**
```typescript
className={cn(
  'relative',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-manor-brass-500 focus-visible:ring-offset-2',
  className
)}
```

**Test:** Tab to elements, verify visible focus ring appears

---

## ✅ Testing Checklist

After applying fixes, test the following:

### Desktop Testing:
- [ ] Open `/interactive-demo` page
- [ ] Hover magnetic buttons - verify magnetic attraction works
- [ ] Hover magnetic links - verify underlines appear (Fix #1)
- [ ] Hover buttons - verify text parallax works (Fix #2)
- [ ] Scroll page with cursor visible - verify smooth scrolling (Fix #3)
- [ ] Tab through all interactive elements - verify focus effects (Fix #4)
- [ ] Verify visible focus rings on keyboard navigation (Fix #5)

### Mobile Testing:
- [ ] Open on mobile device
- [ ] Verify custom cursor is hidden
- [ ] Verify touch interactions work
- [ ] Verify smooth scrolling (Fix #3)

### Browser Testing:
- [ ] Chrome/Edge (primary)
- [ ] Firefox
- [ ] Safari

### Accessibility Testing:
- [ ] Use keyboard only (no mouse)
- [ ] Enable screen reader (test announcements)
- [ ] Check with browser DevTools Lighthouse

---

## 🚀 Deployment Steps

### Pre-Deployment:
1. [ ] Apply all critical fixes (#1-3)
2. [ ] Apply accessibility fixes (#4-5)
3. [ ] Run `npm run build` - verify no errors
4. [ ] Test in development mode
5. [ ] Test production build locally (`npm run start`)

### Staging:
6. [ ] Deploy to staging environment
7. [ ] Complete testing checklist above
8. [ ] Check browser console for errors
9. [ ] Verify no visual regressions

### Production:
10. [ ] Deploy to production
11. [ ] Smoke test critical paths
12. [ ] Monitor for errors in first 24 hours

---

## 📝 Notes

- All fixes are low-risk and straightforward
- No breaking changes to component APIs
- Existing usage patterns remain unchanged
- Documentation does not need updates

---

## 🆘 If You Get Stuck

**Issue:** Fix #1 - Unsure about color format
**Solution:** Use inline style with current color value as-is:
```typescript
style={{ backgroundColor: underlineColor }}
```

**Issue:** Fix #2 - useTransform not working
**Solution:** Ensure import is correct and textX/textY are declared before JSX

**Issue:** Fix #3 - removeEventListener not working
**Solution:** Options must match exactly between add and remove

**Issue:** Fix #4/5 - Focus not working
**Solution:** Ensure tabIndex={0} is set on non-button elements

---

## ✅ Done!

Once all fixes are applied and tested:
- [ ] Mark this checklist as complete
- [ ] Update WAVE3_TASK2_HANDOFF.md with "FIXES APPLIED" status
- [ ] Proceed to production deployment

**Questions?** Refer to `WAVE3_DETAILED_ISSUES.md` for detailed explanations.

