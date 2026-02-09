# Skill: Navigation Component

## Purpose
Create fixed navigation header with blur effect, mobile menu, and smooth scroll behavior for Merindol Manor luxury guest house website.

## Target Agent
Coder Agent, Frontend Designer Agent

## Priority
P0 - CRITICAL (Core component)

## Required Capabilities
- Fixed positioning with blur effect
- Mobile responsive menu (hamburger)
- Smooth scroll to sections
- Active section highlighting
- Navigation links to Rooms, Activities, Gallery, Contact
- Logo integration
- Next.js App Router navigation

## Deliverables
- `src/components/layout/Navbar.tsx`
- Mobile menu component
- Active state tracking with Intersection Observer
- Smooth scroll handlers for single-page navigation
- Next.js Link integration for multi-page navigation

## Implementation Steps

1. **Setup Fixed Navigation**
```tsx
<nav className="fixed top-0 left-0 right-0 z-50 nav-blur">
  <div className="max-w-7xl mx-auto px-6 py-4">
    {/* Navigation content */}
  </div>
</nav>
```

2. **Add Blur Effect**
```css
.nav-blur {
  backdrop-filter: blur(12px);
  background-color: rgba(253, 248, 243, 0.85); /* Cream with opacity */
  border-bottom: 1px solid rgba(232, 224, 213, 0.5);
}
```

3. **Create Desktop Navigation**
- Merindol Manor logo on left
- Navigation links centered: Home, Rooms & Suites, Experiences, Gallery, Contact
- "Book Your Stay" CTA button on right (Wine Terracotta)

4. **Create Mobile Menu**
- Hamburger button (Charcoal icon)
- Full-screen overlay menu with Cream background
- Animated menu items with stagger
- Close button
- Merindol Manor logo at top

5. **Add Active State**
- Track current section with Intersection Observer
- Highlight active link with Manor Olive color
- Underline or pill indicator
- Support both single-page scroll and Next.js routing

6. **Implement Smooth Scroll**
```tsx
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
```

## Success Metrics
- Navigation stays fixed at top on scroll
- Blur effect works smoothly over content
- Mobile menu opens/closes with elegant animation
- Active section highlights correctly
- Smooth scroll works for all links
- Fully accessible (keyboard navigation, ARIA labels, focus visible)
- Logo links back to home
- "Book Your Stay" button stands out

## Effort Estimate
10-14 hours

## Dependencies
- Merindol Manor logo component (SVG or image)
- Button component (primary variant with Wine Terracotta)
- Framer Motion (mobile menu animations)
- React state for menu open/close
- Next.js Link component for navigation
- Lucide React icons (Menu, X)

## Design System Notes

**Colors:**
- Background: `bg-cream/85` with blur (`rgba(253, 248, 243, 0.85)`)
- Border: `border-stone/50` on scroll
- Links: `text-charcoal hover:text-olive`
- Active link: `text-olive` with underline
- CTA button: `bg-terracotta text-cream`
- Mobile menu background: `bg-cream`
- Mobile menu links: `text-charcoal`

**Typography:**
- Logo: Crimson Pro bold
- Links: Inter medium (500)
- Active link: Inter semibold (600)
- CTA button: Inter semibold (600)

**Spacing:**
- Container: `px-6 py-4`
- Link gap: `space-x-8`
- Mobile menu padding: `pt-24 pb-12`

**States:**
- Scrolled: Add border bottom and increase opacity
- Hover: Links transition to Manor Olive
- Active: Manor Olive with elegant underline
- Mobile menu open: Fixed full-screen overlay
- CTA button hover: Darker terracotta with shadow

**Transitions:**
- Color change: `duration-300 ease-out`
- Mobile menu: Spring animation (damping: 25, stiffness: 200)
- Stagger delay: 0.1s per menu item

## Example Code Pattern

```tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import Button from './Button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Rooms & Suites', href: '/rooms' },
  { name: 'Experiences', href: '/experiences' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' }
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'nav-blur' : 'bg-cream'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <Logo />
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-base font-medium transition-colors ${
                    pathname === link.href
                      ? 'text-olive font-semibold'
                      : 'text-charcoal hover:text-olive'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="hidden md:block">
              <Button variant="primary" className="bg-terracotta hover:bg-terracotta/90">
                Book Your Stay
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-charcoal p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-cream md:hidden"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="pt-24 px-6 pb-12 flex flex-col space-y-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-2xl font-semibold ${
                      pathname === link.href ? 'text-olive' : 'text-charcoal'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
              >
                <Button variant="primary" className="w-full bg-terracotta">
                  Book Your Stay
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
```

## Accessibility Checklist

- [ ] Navigation landmarks (`<nav>`)
- [ ] Mobile menu button has `aria-label` and `aria-expanded`
- [ ] `aria-current="page"` on active link
- [ ] Keyboard navigation works (Tab through links, Enter to activate)
- [ ] Focus visible states (2px solid outline in Manor Olive)
- [ ] Skip to content link (optional but recommended)
- [ ] Sufficient color contrast (Charcoal on Cream meets WCAG AA)
- [ ] Mobile menu traps focus when open
