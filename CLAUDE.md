# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## AI Agent Workflow Guidelines

**IMPORTANT**: Before starting any work, review the [AI_WORKFLOW.md](./AI_WORKFLOW.md) file which contains:

- Operating principles (correctness over cleverness, smallest change that works)
- Planning and verification requirements
- Subagent strategy for parallelization
- Task management and templates
- Communication guidelines
- Error handling and recovery patterns

**Key non-negotiable principles**:
- Never mark a task complete without verification (tests/lint/build/manual repro)
- Use plan mode for non-trivial tasks (3+ steps, multi-file changes)
- Document lessons learned in `tasks/lessons.md` after mistakes

## Project Overview

Merindol Manor is a luxury boutique guest house website built with Next.js 16 (App Router), TypeScript, and TailwindCSS. The site showcases accommodations, activities, and local recommendations in Riebeek West, South Africa.

## Development Commands

```bash
# Core development
npm run dev          # Start development server (Next.js with Turbopack)
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint

# Database operations
npm run db:generate  # Generate Drizzle migrations
npm run db:migrate   # Run migrations
npm run db:push      # Push schema directly to database (no migration file)
npm run db:studio    # Open Drizzle Studio (DB GUI)
npm run db:seed      # Seed database with initial data
```

## Architecture

### App Router Structure
- `/app/` - Flat route structure with pages at root level
  - `page.tsx` - Homepage with hero and accommodation preview
  - `accommodation/` - Rooms listing and dynamic `[slug]` detail pages
  - `activities/` - Activities listing page
  - `vinces-favourites/` - Local recommendations
  - `contact/` - Contact form page
  - `privacy/`, `terms/` - Legal pages
- `/app/admin/` - Protected admin dashboard with Better Auth
- `/app/api/` - API routes (auth, form submissions)
- `/app/demo-3d-cards/`, `/app/interactive-demo/` - Development demo pages

### Component Organization
- `components/layout/` - Header, Footer, Navigation (global layout components)
- `components/sections/` - Reusable page sections (Hero, Cards, Content sections)
- `components/hero/` - Hero-specific components
- `components/forms/` - Contact and booking form components
- `components/3d/` - Three.js components (hero animations)
- `components/animations/` - GSAP, Framer Motion, Lenis scroll components
- `components/ui/` - Reusable UI primitives (buttons, cards, forms)
- `components/providers/` - React providers (CursorProvider, etc.)
- `components/performance/` - Performance monitoring utilities

### Database Layer
- `lib/db/schema/` - Drizzle ORM schema definitions
- `lib/db/queries/` - Database query functions
- `lib/db/index.ts` - Database connection with graceful degradation pattern
- `lib/auth.ts` - Better Auth configuration (conditional initialization)
- `lib/actions/` - Server actions for form handling

### Animation & 3D Architecture
- `lib/gsap/` - GSAP configuration and animation utilities
  - `gsap-config.ts` - Core GSAP setup with custom easing functions
  - `scroll-animations.ts` - Reusable scroll-based animation presets
- Three.js components use React Three Fiber + Drei
- Lenis for smooth scrolling
- All 3D/motion libraries are webpack-split for performance

### Content Management
Content is managed in two ways:

1. **Static Content** (`MERINDOL_MANOR_DATA_STRUCTURES.ts`):
   - All type definitions (Room, Activity, Favourite, ContactInfo, NavigationItem)
   - Navigation menu
   - Room data (5 rooms: Chenin, Grenache, Syrah, Viognier, Manor House)
   - Activities (12 activities)
   - Vince's Favourites (14 recommendations)
   - Contact information

2. **Dynamic Content** (Database):
   - Bookings, testimonials, contact submissions
   - Future: admin-manageable content

### Graceful Degradation Pattern
The app is designed to run without `DATABASE_URL` set:
- `isDatabaseConfigured()` checks for valid database URL
- Database connection returns null if not configured
- Auth initialized conditionally (null if no DB)
- Public pages work normally using static data from `MERINDOL_MANOR_DATA_STRUCTURES.ts`
- Auth API returns 503 with helpful message
- Admin features unavailable

## Brand Design System

**Colors** (defined in TailwindCSS v4 `@theme` in globals.css):
- `--color-manor-olive` (#5C6B4F) - Primary CTAs
- `--color-manor-terra` (#C97A63) - Secondary CTAs
- `--color-manor-brass` (#D4A574) - Accent/gradient
- `--color-cream` (#FAF8F5) - Background
- `--color-stone` (#E8E3DB) - Section backgrounds
- `--color-charcoal` (#2A2823) - Text

**Typography** (all defined in globals.css):
- `--font-family-display`: 'Cormorant Garamond', serif - Large display headings
- `--font-family-serif`: 'Crimson Pro', serif - Editorial headings
- `--font-family-sans`: 'Inter', sans-serif - Body text

**Utility Classes** (all in globals.css `@layer components`):
- `.btn-primary`, `.btn-secondary`, `.btn-tertiary`, `.btn-brass` - Button styles
- `.card`, `.card-luxury` - Card styles with hover effects
- `.container-custom` - Max-width container (90rem) with responsive padding
- `.section-padding` - Vertical section spacing (5rem → 8rem → 10rem)
- `.divider-brass`, `.divider-brass-left` - Editorial dividers
- `.text-gradient-brass` - Gradient text effect
- `.heading-display`, `.heading-editorial` - Typography presets
- `.pullquote` - Styled blockquotes
- `.image-overlay-dark`, `.image-overlay-gradient` - Image overlays
- `.page-wipe`, `.loading-vignette`, `.loading-grain` - Loading effects
- `.noise-overlay` - Global noise texture overlay
- `.glow` - Brass glow effect

**Global CSS Effects**:
- Warm grade filter applied to body (subtle saturation, contrast, brightness boost)
- Custom keyframe animations: `shimmer`, `fade-in`, `noiseShift`, `glowPulse`

## Key Technologies

- **3D/Animation**: Three.js, React Three Fiber/Drei, GSAP, Framer Motion, Lenis (smooth scroll)
- **Database**: Neon Postgres with Drizzle ORM
- **Auth**: Better Auth (conditional initialization based on DATABASE_URL)
- **Validation**: Zod schemas in form components
- **Icons**: Lucide React

## Image Assets

Images are referenced in `MERINDOL_MANOR_DATA_STRUCTURES.ts` and served from `public/images/`:
- `hero-*.jpg` - Page hero images
- `rooms/` - Room gallery images
- `activities/` - Activity images

Current setup uses Unsplash placeholders as fallbacks.

## Environment Variables

```env
DATABASE_URL=              # Neon Postgres connection string
BETTER_AUTH_SECRET=        # Random secret for auth
BETTER_AUTH_URL=           # http://localhost:3000 (dev) or production URL
SMTP_HOST=                 # For email notifications (future)
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
SMTP_FROM=
```

## Performance Optimization

### Next.js Configuration (next.config.ts)
- **Turbopack**: Enabled for faster development builds
- **Package Import Optimization**: Three.js and animation libraries optimized
- **Image Optimization**:
  - AVIF/WebP formats enabled
  - Remote patterns configured for Unsplash
  - Custom device/image sizes
  - 60-second minimum cache TTL

### Webpack Code Splitting
Two separate chunks for heavy libraries:
- `three`: Three.js, React Three Fiber, Drei, Postprocessing
- `motion`: GSAP, Framer Motion, Lenis

This ensures these large libraries are loaded separately and don't block initial page load.

## Testing

### Playwright Configuration
- **Config**: `playwright.config.ts`
- **Test Pattern**: `tmp_rovodev_*.spec.ts` (files at root level)
- **Base URL**: `http://localhost:3001` (production build for testing)
- **Output**: `test-results/` directory
- **Reports**:
  - HTML report: `test-results/html-report/`
  - JSON: `test-results/results.json`
- **Features**:
  - Screenshots on failure
  - Video recording on failure
  - Trace retention on failure
  - Single worker (non-parallel)

## Development Workflow

### Running the App
```bash
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Production build
npm run start        # Start production server (for Playwright testing)
```

### Working Without Database
The app supports full development without database:
1. Don't set `DATABASE_URL` in `.env`
2. Static content from `MERINDOL_MANOR_DATA_STRUCTURES.ts` is used
3. Auth and admin features gracefully unavailable
4. Database code is protected with `isDatabaseConfigured()` checks

### Database Development
When ready to work with database:
1. Set `DATABASE_URL` and `BETTER_AUTH_SECRET` in `.env`
2. Run `npm run db:push` to sync schema (development)
3. Or `npm run db:generate && npm run db:migrate` for migrations
4. Run `npm run db:studio` for visual database GUI
5. Run `npm run db:seed` to populate initial data

## File Organization Patterns

### Utility Libraries
- `lib/utils/cn.ts` - `cn()` function for clsx + tailwind-merge (conditional className utilities)
- `lib/performance/` - Web vitals tracking utilities
- `scripts/seed.ts` - Database seeding script (run via `npm run db:seed`)

### Import Patterns
- Use `@/` prefix for imports from project root
- GSAP utilities imported from `@/lib/gsap`
- Static content imported from `MERINDOL_MANOR_DATA_STRUCTURES.ts`
- Types co-located with data structures in the same file
