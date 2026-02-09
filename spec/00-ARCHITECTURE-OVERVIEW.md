# Merindol Manor - Technical Architecture Overview

## Executive Summary

This document outlines the complete technical architecture for the Merindol Manor luxury boutique hotel website redesign. The application will be built as a modern, performant Next.js 14+ application with a focus on user experience, admin management capabilities, and seamless booking integration.

## Technology Stack

### Core Framework
- **Next.js 14+** with App Router
- **TypeScript** for type safety
- **React 18+** for UI components

### Styling & UI
- **TailwindCSS** for utility-first styling
- **Radix UI** or **Shadcn/ui** for accessible component primitives
- **Lucide React** for icons
- **Framer Motion** for animations (optional)

### Backend & Database
- **Neon Postgres** - Serverless PostgreSQL database
- **Drizzle ORM** - Type-safe database queries and migrations
- **Better Auth** - Authentication for admin/staff area
- **Server Actions** - For form submissions and mutations

### External Services
- **Nightsbridge** - Third-party booking system (existing integration)
- **Resend** or **SendGrid** - Email service for contact forms
- **Uploadthing** or **Cloudinary** - Image upload management

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking
- **Zod** - Runtime validation

## System Architecture

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     Client Layer (Next.js)                   │
├─────────────────────────────────────────────────────────────┤
│  Public Pages              │  Admin Area (Protected)         │
│  - Homepage                │  - Dashboard                    │
│  - Rooms                   │  - Booking Management           │
│  - Activities              │  - Room Management              │
│  - Vince's Favourites      │  - Content Management           │
│  - Gallery                 │  - Testimonial Management       │
│  - About                   │                                 │
│  - Location                │                                 │
│  - Contact                 │                                 │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Server Actions & API                      │
├─────────────────────────────────────────────────────────────┤
│  - Form Submissions        │  - Authentication (Better Auth) │
│  - Data Mutations          │  - Database Queries             │
│  - Email Sending           │  - Image Upload                 │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Data Layer (Drizzle ORM)                  │
├─────────────────────────────────────────────────────────────┤
│                    Neon Postgres Database                    │
│  - Rooms & Images          │  - Bookings                     │
│  - Activities              │  - Favourites                   │
│  - Testimonials            │  - Users (Admin)                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    External Services                         │
├─────────────────────────────────────────────────────────────┤
│  - Nightsbridge (Booking)  │  - Email Service                │
│  - Image CDN               │                                 │
└─────────────────────────────────────────────────────────────┘
```

## Database Schema Overview

### Core Tables

1. **rooms** - Accommodation listings
2. **room_images** - Image gallery for rooms
3. **bookings** - Reservation management
4. **activities** - Tours and experiences
5. **favourites** - Vince's recommended locations
6. **testimonials** - Guest reviews
7. **users** - Admin/staff accounts (Better Auth)

### Relationships

```
rooms (1) ──────< (N) room_images
  │
  │
  └────────< (N) bookings
```

## Project Structure

```
merindol-manor/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (header/footer)
│   ├── page.tsx                  # Homepage
│   ├── (public)/                 # Public pages group
│   │   ├── rooms/
│   │   │   ├── page.tsx          # Room listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # Room detail
│   │   ├── activities/
│   │   │   └── page.tsx
│   │   ├── vinces-favourites/
│   │   │   └── page.tsx
│   │   ├── gallery/
│   │   │   └── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── location/
│   │   │   └── page.tsx
│   │   └── contact/
│   │       └── page.tsx
│   ├── booking/
│   │   └── page.tsx              # Booking inquiry form
│   ├── admin/                    # Protected admin area
│   │   ├── layout.tsx            # Admin layout
│   │   ├── page.tsx              # Dashboard
│   │   ├── bookings/
│   │   │   ├── page.tsx          # Booking list
│   │   │   └── [id]/
│   │   │       └── page.tsx      # Booking detail
│   │   ├── rooms/
│   │   │   ├── page.tsx          # Room management
│   │   │   ├── new/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── activities/
│   │   │   └── page.tsx
│   │   ├── favourites/
│   │   │   └── page.tsx
│   │   └── testimonials/
│   │       └── page.tsx
│   ├── api/                      # API routes
│   │   ├── auth/[...all]/        # Better Auth routes
│   │   │   └── route.ts
│   │   └── webhooks/
│   │       └── booking/
│   │           └── route.ts
│   └── globals.css               # Global styles
│
├── components/                   # React components
│   ├── ui/                       # Reusable primitives (shadcn)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── form.tsx
│   │   ├── table.tsx
│   │   ├── badge.tsx
│   │   └── ...
│   ├── layout/                   # Layout components
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── navigation.tsx
│   │   ├── mobile-nav.tsx
│   │   └── admin-sidebar.tsx
│   ├── sections/                 # Page sections
│   │   ├── hero.tsx
│   │   ├── room-card.tsx
│   │   ├── room-gallery.tsx
│   │   ├── activity-card.tsx
│   │   ├── favourite-card.tsx
│   │   ├── testimonial-slider.tsx
│   │   ├── booking-widget.tsx
│   │   └── contact-info.tsx
│   └── forms/                    # Form components
│       ├── booking-form.tsx
│       ├── contact-form.tsx
│       ├── room-form.tsx
│       └── testimonial-form.tsx
│
├── lib/                          # Utilities and configs
│   ├── db/                       # Database layer
│   │   ├── index.ts              # Drizzle client
│   │   ├── schema/               # Drizzle schemas
│   │   │   ├── rooms.ts
│   │   │   ├── bookings.ts
│   │   │   ├── activities.ts
│   │   │   ├── favourites.ts
│   │   │   ├── testimonials.ts
│   │   │   └── index.ts
│   │   ├── queries/              # Database queries
│   │   │   ├── rooms.ts
│   │   │   ├── bookings.ts
│   │   │   ├── activities.ts
│   │   │   └── testimonials.ts
│   │   └── migrations/           # SQL migrations
│   ├── auth/                     # Better Auth config
│   │   └── index.ts
│   ├── actions/                  # Server actions
│   │   ├── bookings.ts
│   │   ├── contact.ts
│   │   └── admin.ts
│   ├── validations/              # Zod schemas
│   │   ├── booking.ts
│   │   ├── contact.ts
│   │   └── room.ts
│   ├── utils/                    # Utility functions
│   │   ├── cn.ts                 # Class name merger
│   │   ├── date.ts               # Date formatting
│   │   ├── format.ts             # Number/currency format
│   │   └── email.ts              # Email utilities
│   └── constants.ts              # App constants
│
├── public/                       # Static assets
│   ├── images/
│   │   ├── rooms/
│   │   ├── activities/
│   │   ├── gallery/
│   │   └── logo.png
│   └── fonts/
│
├── scripts/                      # Utility scripts
│   ├── seed.ts                   # Database seeding
│   └── migrate.ts                # Run migrations
│
├── types/                        # TypeScript types
│   ├── index.ts
│   └── database.ts
│
├── drizzle.config.ts             # Drizzle configuration
├── next.config.js                # Next.js config
├── tailwind.config.ts            # Tailwind config
├── tsconfig.json                 # TypeScript config
├── .env.local                    # Environment variables
├── .env.example                  # Example env file
├── package.json
└── README.md
```

## Key Features & Requirements

### Public Website Features
1. **Homepage**
   - Hero section with slideshow
   - Featured rooms preview
   - Testimonials
   - CTA for booking

2. **Rooms & Accommodation**
   - Room listing with filters
   - Individual room detail pages
   - Image galleries
   - Booking inquiry CTA
   - Amenities list

3. **Activities**
   - Activity cards with categories
   - External booking links
   - Filtering by category

4. **Vince's Favourites**
   - Two categories: in-valley / further-away
   - Contact information
   - Location details

5. **Gallery**
   - Property image showcase
   - Lightbox functionality

6. **Contact**
   - Contact form
   - Location map
   - Contact details

### Admin Features
1. **Dashboard**
   - Upcoming bookings overview
   - Recent inquiries
   - Quick stats

2. **Booking Management**
   - View all bookings
   - Update booking status
   - Add manual bookings
   - Filter and search

3. **Room Management**
   - CRUD operations for rooms
   - Image upload and management
   - Availability settings

4. **Content Management**
   - Activities CRUD
   - Favourites CRUD
   - Testimonials approval

## Performance Considerations

### Optimization Strategies
- **Image Optimization**: Use Next.js `<Image>` component with proper sizing
- **Static Generation**: Pre-render public pages at build time
- **Incremental Static Regeneration**: Revalidate content periodically
- **Code Splitting**: Automatic route-based code splitting
- **Lazy Loading**: Load images and components on demand
- **Edge Functions**: Deploy on Vercel Edge for global performance

### Caching Strategy
- **Static Pages**: Cached at CDN level
- **Dynamic Pages**: ISR with 60s revalidation
- **Database Queries**: React Server Component caching
- **API Routes**: Conditional caching based on authentication

## Security Considerations

### Authentication
- Better Auth with session-based authentication
- Secure HTTP-only cookies
- CSRF protection
- Rate limiting on auth endpoints

### Data Protection
- Input validation with Zod
- SQL injection prevention via Drizzle ORM
- XSS prevention via React's built-in escaping
- Environment variable protection

### Admin Access
- Role-based access control
- Protected routes with middleware
- Audit logging for sensitive actions

## Deployment Strategy

### Hosting
- **Platform**: Vercel (recommended for Next.js)
- **Database**: Neon Postgres (serverless)
- **CDN**: Vercel Edge Network
- **Images**: Vercel Image Optimization or Cloudinary

### Environment Variables
```env
# Database
DATABASE_URL=postgresql://...

# Better Auth
BETTER_AUTH_SECRET=...
BETTER_AUTH_URL=https://merindolmanor.com

# Email Service
RESEND_API_KEY=...

# Image Upload (optional)
UPLOADTHING_SECRET=...
UPLOADTHING_APP_ID=...

# External Services
NIGHTSBRIDGE_BOOKING_URL=https://book.nightsbridge.com/22916
```

### CI/CD Pipeline
1. **Development**: Local development with hot reload
2. **Staging**: Preview deployments on Vercel
3. **Production**: Main branch auto-deploy to production

## API Endpoints

### Public API
- `GET /api/rooms` - List all active rooms
- `GET /api/rooms/[slug]` - Get room by slug
- `POST /api/contact` - Submit contact form
- `POST /api/booking/inquiry` - Submit booking inquiry

### Admin API (Protected)
- `GET /api/admin/bookings` - List all bookings
- `POST /api/admin/bookings` - Create booking
- `PATCH /api/admin/bookings/[id]` - Update booking
- `DELETE /api/admin/bookings/[id]` - Delete booking
- Similar patterns for rooms, activities, favourites

### Webhooks
- `POST /api/webhooks/booking` - Nightsbridge webhook (if available)

## Testing Strategy

### Testing Layers
1. **Unit Tests**: Utility functions, validation schemas
2. **Integration Tests**: Server actions, database queries
3. **E2E Tests**: Critical user flows (Playwright)
4. **Visual Tests**: Component rendering (Storybook - optional)

### Testing Tools
- **Vitest** - Unit and integration tests
- **Playwright** - E2E testing (already in package.json)
- **React Testing Library** - Component tests

## Migration Path

### Phase 1: Foundation (Week 1)
- Project setup and configuration
- Database schema and migrations
- Seed data from existing content
- Core UI components

### Phase 2: Public Pages (Week 2-3)
- Homepage implementation
- Rooms section
- Activities and Favourites
- Contact form

### Phase 3: Admin Dashboard (Week 4)
- Authentication setup
- Admin layout
- Booking management
- Content management

### Phase 4: Testing & Launch (Week 5)
- E2E testing
- Performance optimization
- SEO implementation
- Production deployment

## Success Metrics

### Performance Targets
- **Lighthouse Score**: 90+ for all categories
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Core Web Vitals**: All "Good" ratings

### Business Metrics
- **Conversion Rate**: Track booking inquiries
- **Bounce Rate**: < 40%
- **Average Session Duration**: > 2 minutes
- **Mobile Traffic**: Optimized for 50%+ mobile users

## Next Steps

1. Review and approve architecture
2. Set up development environment
3. Initialize Next.js project with dependencies
4. Create database schema and run migrations
5. Implement core UI components
6. Begin public page development

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Review
