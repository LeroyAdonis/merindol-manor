# Merindol Manor Skills

This directory contains Claude Code skills for building the Merindol Manor luxury boutique guest house website.

## Design System

### Color Palette - Heritage Boutique

- **Manor Olive** (#6B7B3C): Primary accent - earthy, sophisticated
- **Wine Terracotta** (#A8574C): Secondary accent - warm, inviting
- **Cream** (#FDF8F3): Background - soft, welcoming
- **Stone** (#E8E0D5): Subtle backgrounds - natural, refined
- **Charcoal** (#2C2C2C): Text - soft contrast, elegant

### Typography

- **Headings**: Crimson Pro - elegant serif with heritage feel
  - Weights: 400 (regular), 600 (semibold), 700 (bold)
  - Use for: Page titles, section headings, room names
- **Body**: Inter - clean sans-serif for readability
  - Weights: 400 (regular), 500 (medium), 600 (semibold)
  - Use for: Body text, descriptions, navigation, forms

## Skills Structure

### Frontend Design (`frontend-design/`)
- **SKILL.md**: Core frontend design skill for heritage boutique aesthetic
  - Design thinking and aesthetic direction
  - Typography, color, and motion guidelines
  - Spatial composition and visual details
  - Anti-patterns to avoid

### Component Library (`component-library/`)
Reusable UI components for Merindol Manor:

- **navigation.skill.md**: Fixed navigation header
  - Blur effect, mobile menu
  - Next.js App Router integration
  - Active section highlighting

- **room-card.skill.md**: Room listing card
  - Image, details, pricing
  - Hover animations
  - Responsive grid layout

- **booking-form.skill.md**: Multi-step booking inquiry
  - Date picker, guest selection
  - Form validation
  - Success/error states

- **contact-form.skill.md**: Contact form
  - Multiple inquiry types
  - Email validation
  - Loading states

### Animations (`animations/`)
Polished motion and micro-interactions:

- **page-transitions.skill.md**: Route transitions
  - Next.js App Router template
  - Fade, slide, scale variants
  - Scroll position management

- **scroll-animations.skill.md**: Scroll-triggered reveals
  - Intersection Observer hooks
  - Staggered grid animations
  - Parallax effects

- **hover-effects.skill.md**: Interactive hover states
  - Button and card hovers
  - Link animations
  - Image scale effects

## Usage

These skills are automatically loaded by Claude Code. When you request frontend work, Claude will:

1. **Analyze the request** and select relevant skills
2. **Apply the design system** (colors, typography, spacing)
3. **Generate code** matching the heritage boutique aesthetic
4. **Follow best practices** for accessibility and performance

## Example Requests

- "Create a room card component with hover effects"
- "Build a booking form with date picker"
- "Add scroll animations to the experiences section"
- "Implement page transitions for Next.js App Router"
- "Design a contact form with validation"

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 4.1
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Principles

1. **Warmth & Welcome**: Every element feels inviting
2. **Heritage Elegance**: Respect traditional Provençal aesthetics
3. **Modern Refinement**: Clean, functional, fast
4. **Luxury Details**: Small touches that show care
5. **Storytelling**: Design conveys the manor's history and charm

## Color Tokens (CSS Variables)

```css
:root {
  --color-olive: #6B7B3C;
  --color-terracotta: #A8574C;
  --color-cream: #FDF8F3;
  --color-stone: #E8E0D5;
  --color-charcoal: #2C2C2C;

  --font-crimson: 'Crimson Pro', serif;
  --font-inter: 'Inter', sans-serif;
}
```

## TailwindCSS Customization

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        olive: '#6B7B3C',
        terracotta: '#A8574C',
        cream: '#FDF8F3',
        stone: '#E8E0D5',
        charcoal: '#2C2C2C'
      },
      fontFamily: {
        crimson: ['Crimson Pro', 'serif'],
        sans: ['Inter', 'sans-serif']
      }
    }
  }
}
```

## Accessibility

All components follow WCAG 2.1 AA standards:
- Sufficient color contrast (Charcoal on Cream)
- Keyboard navigation support
- ARIA labels and roles
- Focus visible states
- Reduced motion support

## Performance

- GPU-accelerated animations (transform, opacity)
- Image optimization with Next.js Image
- Code splitting and lazy loading
- Optimized bundle sizes

---

Built with care for Merindol Manor luxury boutique guest house.
