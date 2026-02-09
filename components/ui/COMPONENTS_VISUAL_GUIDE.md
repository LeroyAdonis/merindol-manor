# Interactive Components Visual Guide

## 🎨 Component Hierarchy

```
app/layout.tsx
│
└─── CursorProvider (Context)
     │
     ├─── CustomCursor (Global UI)
     │    ├── Cursor Dot (8px, fast)
     │    └── Cursor Circle (40px, lagged)
     │
     └─── App Content
          ├── Header
          ├── Main
          │    ├── MagneticButton (Interactive)
          │    │    ├── Button/Link Element
          │    │    ├── Text Span (Parallax)
          │    │    └── Shine Effect (Hover)
          │    │
          │    ├── MagneticLink (Interactive)
          │    │    ├── Link Element
          │    │    ├── Text Content
          │    │    └── Animated Underline
          │    │
          │    └── Card3D (Interactive)
          │         └── Content with depth layers
          │
          └── Footer
```

---

## 🎯 Component Interactions Flow

```
User Moves Cursor
       │
       ├─→ CustomCursor updates position
       │   ├── Dot follows closely (stiffness: 500)
       │   └── Circle lags behind (stiffness: 150)
       │
       └─→ Cursor enters MagneticButton radius (100px)
           │
           ├─→ Calculate distance & strength
           ├─→ Apply magnetic force to button
           ├─→ Button moves toward cursor (spring)
           └─→ Text moves opposite (parallax)

User Hovers Interactive Element
       │
       ├─→ Element calls setCursorVariant('hover')
       ├─→ Context updates global state
       ├─→ CustomCursor reads new variant
       └─→ Cursor circle scales up & changes color
```

---

## 🎭 MagneticButton States

```
┌─────────────────────────────────────┐
│         DEFAULT STATE               │
│  ┌───────────────────────────┐     │
│  │   Button Text             │     │
│  └───────────────────────────┘     │
│  Position: (0, 0) - Centered       │
└─────────────────────────────────────┘

         ↓ Cursor within 100px

┌─────────────────────────────────────┐
│       MAGNETIC ATTRACTION           │
│       ╱                             │
│      ╱  ┌───────────────────┐      │
│     ○   │ Button Text       │      │
│  Cursor └───────────────────┘      │
│         ↖                           │
│    Button moves toward cursor       │
│    Text moves opposite direction    │
└─────────────────────────────────────┘

         ↓ Cursor hovers

┌─────────────────────────────────────┐
│          HOVER STATE                │
│  ┌───────────────────────────┐     │
│  │ ✨ Button Text ✨        │     │
│  └───────────────────────────┘     │
│  - Scale: 1.05                     │
│  - Shine effect sweeps across      │
└─────────────────────────────────────┘

         ↓ Click

┌─────────────────────────────────────┐
│          CLICK STATE                │
│  ┌─────────────────────────┐       │
│  │   Button Text           │       │
│  └─────────────────────────┘       │
│  Scale: 0.95 (pressed effect)      │
└─────────────────────────────────────┘

         ↓ Cursor leaves

┌─────────────────────────────────────┐
│      RETURN TO CENTER               │
│  ┌───────────────────────────┐     │
│  │   Button Text             │     │
│  └───────────────────────────┘     │
│  Smooth spring animation back      │
└─────────────────────────────────────┘
```

---

## 🖱️ CustomCursor Variants

```
DEFAULT                 HOVER                   CLICK
┌─────────┐            ┌───────────┐          ┌──────┐
│         │            │           │          │      │
│    ●    │            │     ●     │          │  ●   │
│  ○   ○  │  ────→     │  ○     ○  │  ────→   │ ○ ○  │
│    ○    │            │     ○     │          │  ○   │
│         │            │           │          │      │
└─────────┘            └───────────┘          └──────┘
Circle: 40px           Circle: 60px           Circle: 32px
Dot: 8px              Dot: 8px               Dot: 8px


DRAG                    VIEW                   HIDDEN
┌──────────┐           ┌─────────────┐        
│          │           │             │        
│    ●     │           │      ●      │        (Cursor hidden)
│ ○      ○ │           │  ○  View ○  │        
│    ○     │           │      ○      │        
│          │           │             │        
└──────────┘           └─────────────┘        
Circle: 48px           Circle: 80px
Green tint            With text label
```

---

## 📐 Magnetic Field Visualization

```
MagneticButton with 100px radius:

              Magnetic Field Boundary
                      (100px)
        ╭─────────────────────────────╮
       ╱                               ╲
      ╱     Strength gradient           ╲
     │      (stronger near center)       │
     │                                   │
     │         ┌─────────────┐          │
     │         │   BUTTON    │          │
     │         │   CENTER    │          │
     │         └─────────────┘          │
     │              ●                   │
     │       No Movement Zone          │
      ╲                               ╱
       ╲                             ╱
        ╰─────────────────────────────╯

Distance Calculations:
├─ 0-50px:   Strong attraction (80-100% strength)
├─ 50-75px:  Medium attraction (50-80% strength)
├─ 75-100px: Weak attraction (0-50% strength)
└─ 100px+:   No attraction (0% strength)

Movement Cap: 20px maximum
```

---

## 🎨 Color & Style Mapping

```
BUTTON VARIANTS:

Primary                 Secondary              Outline
┌─────────────────┐    ┌─────────────────┐   ┌─────────────────┐
│ manor-brass-500 │    │ manor-stone-800 │   │ ╔═════════════╗ │
│   text-white    │    │   text-white    │   │ ║ manor-brass ║ │
│   [Book Now]    │    │  [Learn More]   │   │ ║  [Contact]  ║ │
└─────────────────┘    └─────────────────┘   │ ╚═════════════╝ │
Hover: brass-600       Hover: stone-900      └─────────────────┘
Shadow: md → lg        Shadow: md → lg       Hover: brass-50 bg


CURSOR COLORS:

Default: rgba(255, 255, 255, 0.8)  - White
Hover:   rgba(201, 169, 110, 1)    - Brass
Click:   rgba(201, 169, 110, 1)    - Brass (darker)
Drag:    rgba(92, 107, 79, 1)      - Olive
View:    rgba(201, 169, 110, 1)    - Brass


LINK UNDERLINE:

State: Default          State: Hover
Text Link              Text Link
─────────             ═════════
Width: 0%             Width: 100%
                      Color: manor-brass-500
                      Height: 2px
```

---

## ⚡ Animation Timing

```
MAGNETIC BUTTON:
├─ Magnetic attraction:  Spring (stiffness: 150, damping: 15)
├─ Text parallax:        Spring (stiffness: 200, damping: 20)
├─ Hover scale:          0.2s ease
├─ Click scale:          0.2s ease
└─ Shine effect:         0.6s ease-in-out

MAGNETIC LINK:
├─ Magnetic attraction:  Spring (stiffness: 200, damping: 20)
├─ Underline slide:      0.3s cubic-bezier(0.33, 1, 0.68, 1)
└─ Cursor change:        Instant

CUSTOM CURSOR:
├─ Dot movement:         Spring (stiffness: 500, damping: 28)
├─ Circle movement:      Spring (stiffness: 150, damping: 15)
├─ Scale transition:     0.3s ease-out
└─ Text fade:            0.2s ease
```

---

## 🔄 State Management Flow

```
┌──────────────────────────────────────────────────┐
│              CursorProvider (Context)            │
│  ┌────────────────────────────────────────────┐ │
│  │  State:                                    │ │
│  │  - variant: 'default' | 'hover' | ...     │ │
│  │  - text: string                            │ │
│  └────────────────────────────────────────────┘ │
│                      │                           │
│  ┌───────────────────┼───────────────────────┐  │
│  │                   │                       │  │
│  ▼                   ▼                       ▼  │
│ setCursorVariant  setCursorText         resetCursor
│      │                │                       │
└──────┼────────────────┼───────────────────────┼──┘
       │                │                       │
       ▼                ▼                       ▼
┌──────────────────────────────────────────────────┐
│          Components (via useCursor hook)         │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────┐ │
│  │CustomCursor │  │MagneticLink │  │ Any Comp │ │
│  │  (reads)    │  │(writes/reads)│  │ (writes) │ │
│  └─────────────┘  └─────────────┘  └──────────┘ │
└──────────────────────────────────────────────────┘
```

---

## 📱 Responsive Behavior

```
DESKTOP (> 1024px)
├─ Full magnetic effect
├─ Custom cursor visible
├─ All animations active
└─ Cursor text labels shown

TABLET (768px - 1024px)
├─ Reduced magnetic effect
├─ Custom cursor visible
├─ All animations active
└─ Cursor text labels shown

MOBILE (< 768px)
├─ Magnetic effect disabled (optional)
├─ Custom cursor HIDDEN (touch device)
├─ Native cursor used
└─ Touch interactions work normally

TOUCH DETECTION:
if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
  // Hide custom cursor
  // Use native cursor
  // Magnetic effects still work with mouse
}
```

---

## 🎯 Usage Patterns

```
HERO SECTION:
<section className="hero">
  <h1>Luxury Awaits</h1>
  <p>Experience Merindol Manor</p>
  <MagneticButton variant="primary" size="lg" href="/rooms">
    Book Your Stay
  </MagneticButton>
</section>

NAVIGATION:
<nav>
  <MagneticLink href="/rooms" cursorText="Explore">
    Rooms
  </MagneticLink>
  <MagneticLink href="/dining" cursorText="View Menu">
    Dining
  </MagneticLink>
</nav>

INTERACTIVE CARD:
<Card3D intensity={0.7} glare>
  <div className="card-content">
    <h3>Luxury Suite</h3>
    <p>From R2,500/night</p>
    <MagneticButton variant="outline" href="/rooms/luxury-suite">
      View Details
    </MagneticButton>
  </div>
</Card3D>

CUSTOM CURSOR CONTROL:
<div
  onMouseEnter={() => setCursorVariant('view')}
  onMouseLeave={() => resetCursor()}
>
  <img src="gallery-image.jpg" alt="Manor" />
</div>
```

---

## 🔧 Customization Examples

```tsx
// Disable magnetic effect
<MagneticButton magnetic={false}>
  Standard Button
</MagneticButton>

// Custom underline color
<MagneticLink 
  href="/special" 
  underlineColor="manor-olive-600"
>
  Special Link
</MagneticLink>

// Custom cursor behavior
function CustomSection() {
  const { setCursorVariant, setCursorText } = useCursor();
  
  return (
    <section
      onMouseEnter={() => {
        setCursorVariant('view');
        setCursorText('Discover');
      }}
      onMouseLeave={() => resetCursor()}
    >
      {/* Content */}
    </section>
  );
}
```

---

**Visual Guide Complete** ✓

This guide helps understand component behavior, states, and interactions at a glance.
