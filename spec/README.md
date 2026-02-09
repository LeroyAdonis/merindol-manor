# Merindol Manor - Technical Architecture Documentation

## Overview

This directory contains the complete technical architecture and implementation specifications for the Merindol Manor luxury boutique hotel website redesign.

---

## Document Index

### 📋 Planning & Architecture

**[00-ARCHITECTURE-OVERVIEW.md](./00-ARCHITECTURE-OVERVIEW.md)**
- High-level system architecture
- Technology stack justification
- Project structure
- Performance and security considerations
- Deployment strategy

### 🗄️ Database & Schema

**[01-DATABASE-SCHEMA.md](./01-DATABASE-SCHEMA.md)**
- Complete database schema definitions
- Table relationships
- Indexes and constraints
- Type definitions

**[02-DRIZZLE-IMPLEMENTATION.md](./02-DRIZZLE-IMPLEMENTATION.md)**
- Drizzle ORM configuration
- Schema file implementations
- Database queries and helpers
- Migration setup

**[03-SEED-DATA.md](./03-SEED-DATA.md)**
- Database seed script
- Initial content data
- Sample testimonials and bookings

### 🔐 Authentication

**[04-BETTER-AUTH-SETUP.md](./04-BETTER-AUTH-SETUP.md)**
- Better Auth configuration
- Session management
- Protected routes
- Admin user creation

### 🛠️ Setup & Configuration

**[05-PROJECT-SETUP.md](./05-PROJECT-SETUP.md)**
- Step-by-step project initialization
- Dependency installation
- Environment configuration
- Development workflow

### 🎨 Components & UI

**[06-COMPONENT-LIBRARY.md](./06-COMPONENT-LIBRARY.md)**
- Layout components (Header, Footer, Navigation)
- Section components (Room Cards, Activity Cards, etc.)
- Admin components (Sidebar, Tables, etc.)
- Utility functions

### 📄 Public Pages

**[07-PUBLIC-PAGES.md](./07-PUBLIC-PAGES.md)**
- Homepage implementation
- Rooms listing and detail pages
- Activities page
- Vince's Favourites page
- Contact and gallery pages

### 📝 Forms & Actions

**[08-FORMS-AND-ACTIONS.md](./08-FORMS-AND-ACTIONS.md)**
- Contact form implementation
- Booking inquiry form
- Server actions for mutations
- Email templates and utilities
- Validation schemas

### 👨‍💼 Admin Dashboard

**[09-ADMIN-DASHBOARD.md](./09-ADMIN-DASHBOARD.md)**
- Admin dashboard overview
- Booking management
- Room management
- Activities, Favourites, Testimonials management

### 🚀 Implementation Plan

**[10-IMPLEMENTATION-WAVES.md](./10-IMPLEMENTATION-WAVES.md)**
- Phased implementation roadmap
- Wave-based development approach
- Parallelization opportunities
- Timeline and effort estimates
- Success criteria

---

## Quick Start Guide

### For Developers

1. **Read the Overview**: Start with `00-ARCHITECTURE-OVERVIEW.md` for the big picture
2. **Setup Environment**: Follow `05-PROJECT-SETUP.md` to initialize the project
3. **Database Setup**: Use `02-DRIZZLE-IMPLEMENTATION.md` and `03-SEED-DATA.md`
4. **Follow Implementation Waves**: Use `10-IMPLEMENTATION-WAVES.md` as your roadmap

### For Project Managers

1. **Review Architecture**: `00-ARCHITECTURE-OVERVIEW.md` for technical decisions
2. **Check Timeline**: `10-IMPLEMENTATION-WAVES.md` for project schedule
3. **Monitor Progress**: Use the wave checklist to track completion

### For Designers

1. **Component Library**: `06-COMPONENT-LIBRARY.md` shows all UI components
2. **Page Layouts**: `07-PUBLIC-PAGES.md` shows all public page structures
3. **Admin Interface**: `09-ADMIN-DASHBOARD.md` shows admin layouts

---

## Technology Stack Summary

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + Shadcn/ui
- **State Management**: React Server Components

### Backend
- **Database**: Neon Postgres (Serverless)
- **ORM**: Drizzle ORM
- **Authentication**: Better Auth
- **Email**: Resend

### Deployment
- **Platform**: Vercel
- **CDN**: Vercel Edge Network
- **Database**: Neon (Serverless)

---

## Key Features

### Public Website
- ✅ Responsive design (mobile-first)
- ✅ Room listings with detailed pages
- ✅ Activities and experiences showcase
- ✅ Vince's curated recommendations
- ✅ Contact form with email notifications
- ✅ Booking inquiry system
- ✅ Photo gallery
- ✅ SEO optimized

### Admin Dashboard
- ✅ Secure authentication
- ✅ Booking management (view, update status)
- ✅ Room management (CRUD operations)
- ✅ Activities management
- ✅ Favourites management
- ✅ Testimonials management
- ✅ Dashboard with key metrics

---

## File Structure

```
merindol-manor/
├── app/                      # Next.js pages
│   ├── (public)/            # Public pages
│   ├── admin/               # Admin dashboard
│   └── api/                 # API routes
├── components/              # React components
│   ├── ui/                  # Shadcn components
│   ├── layout/              # Layout components
│   ├── sections/            # Content sections
│   └── forms/               # Form components
├── lib/                     # Utilities & config
│   ├── db/                  # Database layer
│   ├── auth/                # Authentication
│   ├── actions/             # Server actions
│   ├── validations/         # Zod schemas
│   └── utils/               # Helpers
├── scripts/                 # Utility scripts
├── spec/                    # THIS DIRECTORY
└── public/                  # Static assets
```

---

## Development Workflow

### 1. Setup Development Environment
```bash
npm install
npm run db:push
npm run db:seed
npm run create-admin admin@merindolmanor.com password
npm run dev
```

### 2. Development Process
- Create feature branch from `main`
- Implement according to specification
- Test locally
- Create pull request
- Deploy to staging (Vercel preview)
- Review and merge
- Auto-deploy to production

### 3. Database Changes
```bash
# Make changes to schema files
npm run db:generate  # Generate migration
npm run db:push      # Apply to database
npm run db:studio    # Open GUI to verify
```

---

## Performance Targets

- **Lighthouse Score**: 90+ (all categories)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Core Web Vitals**: All "Good" ratings

---

## Security Considerations

- ✅ Server-side validation on all forms
- ✅ SQL injection prevention (Drizzle ORM)
- ✅ XSS prevention (React escaping)
- ✅ CSRF protection (Better Auth)
- ✅ Secure session management
- ✅ Environment variable protection
- ✅ Rate limiting on auth endpoints
- ✅ Role-based access control

---

## Testing Strategy

### Test Layers
1. **Unit Tests**: Utility functions, validation schemas
2. **Integration Tests**: Server actions, database queries
3. **E2E Tests**: Critical user flows (Playwright)

### Test Coverage Goals
- Server actions: 80%+
- Utility functions: 90%+
- Critical paths: 100% E2E coverage

---

## Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database migrations ready
- [ ] Seed data prepared
- [ ] Performance optimized
- [ ] SEO implemented

### Deployment
- [ ] Deploy to Vercel
- [ ] Run migrations
- [ ] Seed production data
- [ ] Create admin user
- [ ] Test all functionality
- [ ] Monitor errors

### Post-Deployment
- [ ] Verify Lighthouse scores
- [ ] Test contact form emails
- [ ] Test booking inquiries
- [ ] Verify admin access
- [ ] Set up monitoring

---

## Support & Maintenance

### Common Tasks

**Add a new room:**
1. Admin Dashboard → Rooms → Add Room
2. Upload images
3. Set active status

**Update booking status:**
1. Admin Dashboard → Bookings
2. Find booking
3. Update status dropdown

**Add testimonial:**
1. Admin Dashboard → Testimonials → Add
2. Enter details
3. Set featured/active status

### Database Backups
- Neon provides automatic backups
- Daily snapshots retained for 7 days
- Monthly snapshots retained for 3 months

---

## Additional Resources

### External Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Better Auth](https://better-auth.com/)
- [Shadcn/ui](https://ui.shadcn.com/)
- [TailwindCSS](https://tailwindcss.com/)

### Project Links
- **Repository**: [GitHub URL]
- **Staging**: [Vercel Preview URL]
- **Production**: https://merindolmanor.com
- **Admin**: https://merindolmanor.com/admin

---

## Change Log

### Version 1.0 (Initial Release)
- Complete technical architecture
- Database schema design
- Full implementation specifications
- Wave-based roadmap

---

## Contact

For questions about this architecture:
- **Technical Lead**: [Name]
- **Project Manager**: [Name]
- **Client Contact**: info@merindolmanor.com

---

## License

This documentation is proprietary and confidential.

---

**Last Updated**: 2024  
**Document Status**: ✅ Ready for Implementation  
**Architecture Version**: 1.0
