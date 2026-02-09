# 🧪 WAVE 3 - Manual Testing Script

**Project:** Merindol Manor Interactive Components  
**Purpose:** Verify all 3 critical bug fixes work correctly  
**Estimated Time:** 15 minutes  
**Prerequisites:** Development server running on `http://localhost:3000`

---

## 🎯 Testing Goals

1. ✅ Verify magnetic link underlines appear in production
2. ✅ Verify magnetic button animations are smooth (60fps)
3. ✅ Verify no console warnings from event listeners
4. ✅ Confirm no regressions in existing functionality

---

## 🚀 Setup Instructions

### Start Development Server:
```bash
cd C:\Users\leroy\Documents\Scratchpad\merindol-manor
npm run dev
```

**Expected Output:**
```
▲ Next.js 16.1.4
- Local:         http://localhost:3000
✓ Starting...
✓ Ready in 2.5s
```

### Open Browser:
- Navigate to: `http://localhost:3000/interactive-demo`
- Open Chrome DevTools (F12)
- Go to Console tab (check for errors/warnings)
- Go to Performance tab (for FPS monitoring)

---

## 🔴 TEST 1: Dynamic Tailwind Class Fix (Issue #1)

**File Fixed:** `components/ui/MagneticLink.tsx`  
**Bug:** Dynamic class `bg-${underlineColor}` wouldn't compile in production  
**Fix:** Replaced with inline styles using RGB colors

### Test Steps:

1. **Navigate to Interactive Demo Page:**
   - URL: `http://localhost:3000/interactive-demo`
   - Page should load without errors

2. **Locate Magnetic Links Section:**
   - Scroll to section with text links (if present)
   - Look for inline text links with hover effects

3. **Test Link Hover - Manor Brass (Default):**
   - Hover over first magnetic link
   - **Expected:** Gold/brass colored underline appears
   - **Color:** RGB(180, 154, 103) - #B49A67
   - **Animation:** Smooth slide-in from left (scaleX)
   - **Duration:** 0.3 seconds

4. **Test Link Hover - Manor Green:**
   - Hover over link with `underlineColor="manor-green-500"`
   - **Expected:** Sage green underline appears
   - **Color:** RGB(94, 124, 102) - #5E7C66

5. **Test Link Hover - Manor Cream:**
   - Hover over link with `underlineColor="manor-cream-500"`
   - **Expected:** Cream/beige underline appears
   - **Color:** RGB(242, 237, 230) - #F2EDE6

6. **Test Animation Performance:**
   - Hover on/off repeatedly (5 times)
   - **Expected:** Smooth animation, no flicker
   - **Check:** No layout shift or reflow

### ✅ Pass Criteria:
- [ ] Underlines appear on hover
- [ ] Colors match expected RGB values
- [ ] Animation is smooth (no stutter)
- [ ] Underline scales from left to right
- [ ] No console errors

### ❌ Fail Indicators:
- Underline is invisible
- Wrong color appears
- Animation is jumpy/stuttering
- Console errors about Tailwind classes

---

## 🔴 TEST 2: Motion Value Usage Fix (Issue #2)

**File Fixed:** `components/ui/MagneticButton.tsx`  
**Bug:** Used `x.get()` in animate prop (anti-pattern)  
**Fix:** Created reactive subscription with `.on('change')` and separate text motion values

### Test Steps:

1. **Navigate to Magnetic Buttons Section:**
   - Should see 3 buttons: Primary, Secondary, Outline
   - Buttons should have labels

2. **Test Primary Button - Basic Magnetic Effect:**
   - Hover over "Primary Button"
   - Move mouse slowly around button
   - **Expected:** Button follows cursor with smooth attraction
   - **Distance:** Should attract within ~100px radius
   - **Movement:** Max ~20px in any direction

3. **Test Text Parallax Effect:**
   - While hovering, observe button text
   - **Expected:** Text moves OPPOSITE to button direction
   - **Speed:** Text moves at 50% speed of button
   - **Example:** If button moves right, text moves left

4. **Test Spring Physics:**
   - Move cursor quickly away from button
   - **Expected:** Button smoothly returns to center
   - **Animation:** Should feel organic (spring physics)
   - **No:** Instant snapping or linear movement

5. **Test All 3 Button Variants:**
   - **Primary (Gold):** Test magnetic + parallax
   - **Secondary (Dark):** Test magnetic + parallax
   - **Outline (Border):** Test magnetic + parallax

6. **Performance Test (60fps Check):**
   - Open Chrome DevTools
   - Go to Performance tab → Click Record
   - Hover over button and move mouse for 3 seconds
   - Stop recording
   - **Expected:** Green bars at 60fps, no red/yellow dips
   - **Frame Time:** Should stay under 16ms

7. **Test Mouse Leave:**
   - Hover button → Move mouse far away
   - **Expected:** Button returns to center position
   - **Animation:** Smooth spring return (not instant)

### ✅ Pass Criteria:
- [ ] Button follows cursor smoothly
- [ ] Text moves opposite direction
- [ ] Magnetic attraction within ~100px
- [ ] Smooth 60fps animations (no stutter)
- [ ] Returns to center on mouse leave
- [ ] No console errors
- [ ] Performance tab shows consistent 60fps

### ❌ Fail Indicators:
- Button doesn't move or stutters
- Text doesn't move or jumps
- Animations feel laggy (below 60fps)
- Button doesn't return to center
- Console errors about motion values

---

## 🟡 TEST 3: Passive Event Listeners Fix (Issue #3)

**File Fixed:** `components/ui/CustomCursor.tsx`  
**Bug:** Event listeners missing `{ passive: true }` flag  
**Fix:** Added passive flag to all mouse event listeners

### Test Steps:

1. **Check Console for Warnings (Before Fix Would Show):**
   - Open Chrome DevTools → Console tab
   - Refresh page
   - **Expected:** NO warnings about non-passive listeners
   - **Previously Would See:** "Added non-passive event listener to a scroll-blocking event..."

2. **Test Custom Cursor Appearance:**
   - Move mouse over page
   - **Expected:** See custom cursor (dot + circle)
   - **Dot:** Small (8px), follows closely
   - **Circle:** Larger (40px), has lag effect

3. **Test Cursor Lag Effect:**
   - Move mouse quickly across page
   - **Expected:** 
     - Dot follows closely
     - Circle lags behind (smooth spring)
     - Creates nice "tail" effect

4. **Test Scrolling Performance:**
   - Scroll page up and down
   - While scrolling, move mouse
   - **Expected:** Smooth scrolling, no blocking
   - **No:** Stuttering or delayed scroll

5. **Test Cursor State Changes:**
   - **Default State:** Small circle
   - **Hover Button:** Circle scales up (1.5x)
   - **Hover Link:** Circle changes to hover state
   - **All:** Should be smooth transitions

6. **Test on Different Browser (Optional):**
   - Try Firefox or Edge
   - Check console for warnings
   - Test scroll performance

### ✅ Pass Criteria:
- [ ] No console warnings about passive listeners
- [ ] Custom cursor appears and follows mouse
- [ ] Smooth scrolling while moving cursor
- [ ] Cursor state changes work correctly
- [ ] No performance degradation

### ❌ Fail Indicators:
- Console warnings: "non-passive event listener"
- Scroll feels janky or blocked
- Cursor stutters or lags
- Page feels unresponsive

---

## 🔄 REGRESSION TESTING

**Purpose:** Ensure fixes didn't break existing functionality

### Test All Interactive Elements:

1. **Magnetic Buttons:**
   - [ ] All 3 variants work (Primary, Secondary, Outline)
   - [ ] Click handlers fire correctly
   - [ ] Hover states work
   - [ ] Scale animations on hover/click work

2. **Magnetic Links:**
   - [ ] Links navigate correctly
   - [ ] Magnetic effect works
   - [ ] Underlines appear
   - [ ] Cursor changes on hover

3. **Custom Cursor:**
   - [ ] Shows on desktop
   - [ ] Hides on touch devices (mobile)
   - [ ] All variant states work:
     - Default
     - Hover
     - Click
     - Drag
     - View
     - Hidden

4. **3D Cards (Demo Page):**
   - [ ] 3D tilt effect works
   - [ ] Glare effect follows mouse
   - [ ] Returns to flat on mouse leave
   - [ ] No performance issues

5. **Navigation:**
   - [ ] All routes load correctly
   - [ ] No 404 errors
   - [ ] Page transitions smooth

### Console Checks:
- [ ] No React errors
- [ ] No TypeScript errors
- [ ] No Framer Motion warnings
- [ ] No Tailwind errors

---

## 📊 PERFORMANCE BENCHMARKS

### Expected Metrics:

**Animation Performance:**
- Frame Rate: 60fps (consistent)
- Frame Time: <16ms per frame
- No dropped frames during interactions

**Event Handling:**
- Mouse Move: <5ms processing time
- Scroll: No blocking, smooth 60fps
- Hover State Change: <100ms response

**Memory:**
- No memory leaks
- Stable memory usage during interactions
- Event listeners properly cleaned up

### How to Check:

1. **Chrome DevTools → Performance Tab:**
   ```
   1. Click Record button
   2. Interact with components for 10 seconds
   3. Stop recording
   4. Check:
      - FPS graph should be mostly green (60fps)
      - Frame time should stay under 16ms
      - No red (layout thrashing) or yellow (scripting) warnings
   ```

2. **Chrome DevTools → Memory Tab:**
   ```
   1. Take heap snapshot
   2. Interact with page for 1 minute
   3. Take another snapshot
   4. Compare:
      - Memory should be stable (no continuous growth)
      - Event listeners should be cleaned up
   ```

---

## 🚀 PRODUCTION BUILD TESTING

### Test Production Build:

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Production-Specific Tests:

1. **Verify Underlines Work:**
   - Navigate to `/interactive-demo`
   - Test all magnetic links
   - **Critical:** Underlines MUST appear (Issue #1 fix)
   - Colors should match exactly

2. **Check Build Output:**
   ```bash
   npm run build
   ```
   - [ ] No Tailwind purge errors
   - [ ] No TypeScript errors
   - [ ] All pages build successfully
   - [ ] Bundle size is reasonable

3. **Test in Production Mode:**
   - Open `http://localhost:3000/interactive-demo`
   - Run all tests from above
   - Everything should work identically to dev mode

---

## ✅ FINAL CHECKLIST

### Before Deployment:
- [ ] All Issue #1 tests pass (Underlines appear)
- [ ] All Issue #2 tests pass (Smooth 60fps animations)
- [ ] All Issue #3 tests pass (No console warnings)
- [ ] Regression tests pass (No broken features)
- [ ] Production build succeeds
- [ ] Production mode tested
- [ ] No console errors anywhere
- [ ] Performance metrics meet targets

### Documentation:
- [ ] Fix report completed
- [ ] Test results documented
- [ ] Any issues noted for follow-up
- [ ] Screenshots taken (optional)

---

## 📝 TEST RESULTS TEMPLATE

Copy and fill out after testing:

```markdown
# WAVE 3 Bug Fixes - Test Results

**Tester:** [Your Name]
**Date:** [Date]
**Environment:** Dev / Production
**Browser:** Chrome / Firefox / Safari / Edge
**OS:** Windows / Mac / Linux

## Issue #1 - Dynamic Tailwind Class
- [ ] PASS / [ ] FAIL
- Notes: 

## Issue #2 - Motion Value Usage
- [ ] PASS / [ ] FAIL
- FPS Achieved: 
- Notes:

## Issue #3 - Passive Listeners
- [ ] PASS / [ ] FAIL
- Console Warnings: Yes / No
- Notes:

## Regression Testing
- [ ] PASS / [ ] FAIL
- Broken Features: None / [List]

## Production Build
- [ ] PASS / [ ] FAIL
- Build Errors: None / [List]

## Overall Status
- [ ] ✅ APPROVED FOR PRODUCTION
- [ ] ❌ NEEDS MORE WORK

## Additional Notes:
[Any observations, bugs, or recommendations]
```

---

## 🎉 SUCCESS CRITERIA

**All tests pass when:**
1. ✅ Magnetic link underlines are visible and correct colors
2. ✅ Magnetic button animations run at smooth 60fps
3. ✅ No console warnings about event listeners
4. ✅ All existing features work correctly
5. ✅ Production build succeeds without errors
6. ✅ Performance metrics meet targets

**Deploy to production when:** All checkboxes above are checked ✅

---

**Good luck with testing! 🚀**

*If you encounter any issues, refer to `WAVE3_CRITICAL_FIXES_COMPLETED.md` for technical details.*
