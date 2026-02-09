# Merindol Manor - Luxury Boutique Guest House

A modern Next.js 16 website for Merindol Manor, a luxury boutique guest house in Riebeek West, Western Cape, South Africa.

## Features

- ✨ **Modern Stack**: Next.js 16 with Turbopack, App Router, TypeScript, TailwindCSS
- 🎨 **Elegant Design**: Heritage boutique aesthetic with custom brand colors
- 🏠 **Room Showcase**: Detailed room pages with galleries and amenities
- 🎯 **Activities & Favourites**: Curated local experiences and recommendations
- 📧 **Contact Forms**: Integrated booking inquiries and contact forms
- 🔐 **Admin Dashboard**: Protected admin area with Better Auth
- 💾 **Database**: Drizzle ORM with Neon Postgres
- 📱 **Responsive**: Mobile-first design with smooth transitions

## Tech Stack

- **Framework**: Next.js 16.1.4 (App Router with Turbopack)
- **Language**: TypeScript 5.9+ (strict mode)
- **React**: 19.2.3
- **Styling**: TailwindCSS 4.1.18
- **Database**: Neon Postgres
- **ORM**: Drizzle ORM 0.45.1
- **Authentication**: Better Auth 1.4.17
- **Validation**: Zod
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Neon Postgres database account

### Installation

1. **Clone the repository** (or you're already here!)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   - Copy `.env.example` to `.env.local`
   - Update the following variables:
     ```env
     DATABASE_URL=your-neon-postgres-url
     BETTER_AUTH_SECRET=your-secret-key
     BETTER_AUTH_URL=http://localhost:3000
     ```

4. **Set up the database**:
   ```bash
   # Generate migration files
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   
   # Seed the database with initial data
   npm run db:seed
   ```

5. **Run the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Development Without Database

The application is designed to run without a database connection for development purposes:
- The main website pages will work normally
- The auth API will return a 503 error with a helpful message
- Admin features will be unavailable until DATABASE_URL is configured

## Project Structure

```
├── app/                          # Next.js App Router pages
│   ├── (pages)/
│   │   ├── page.tsx             # Homepage
│   │   ├── accommodation/       # Rooms listing & details
│   │   ├── activities/          # Activities page
│   │   ├── vinces-favourites/   # Local recommendations
│   │   └── contact/             # Contact page
│   ├── admin/                   # Admin dashboard
│   │   ├── login/
│   │   └── dashboard/
│   ├── api/                     # API routes
│   │   └── auth/                # Better Auth endpoints
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── components/
│   ├── layout/                  # Header, Footer, Navigation
│   ├── sections/                # Reusable sections (Hero, Cards, etc.)
│   └── forms/                   # Contact & Booking forms
├── lib/
│   ├── db/                      # Database configuration
│   │   ├── schema/              # Drizzle schema definitions
│   │   └── queries/             # Database query functions
│   ├── actions/                 # Server actions
│   ├── auth.ts                  # Better Auth configuration
│   └── utils.ts                 # Utility functions
├── public/
│   └── images/                  # Static images
├── scripts/
│   └── seed.ts                  # Database seeding script
└── MERINDOL_MANOR_DATA_STRUCTURES.ts  # Content data
```

## Database Schema

The application uses the following main tables:

- **rooms**: Room information (name, size, description, etc.)
- **room_images**: Room image gallery
- **room_amenities**: Room amenities list
- **room_features**: Room features list
- **activities**: Activities and experiences
- **favourites**: Vince's local recommendations
- **bookings**: Booking inquiries
- **contact_submissions**: Contact form submissions
- **testimonials**: Guest testimonials

## Content Management

### Adding Images

Place images in the `public/images/` directory:
- `hero-*.jpg`: Hero section images
- `rooms/`: Room images
- `activities/`: Activity images

### Updating Content

Content is stored in two places:

1. **Static Content**: Edit `MERINDOL_MANOR_DATA_STRUCTURES.ts` for immediate updates
2. **Database Content**: Use the admin dashboard (once implemented) or update via database

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Drizzle Studio
- `npm run db:seed` - Seed database with initial data

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy!

### Environment Variables for Production

Make sure to set these in your hosting platform:

```env
DATABASE_URL=your-neon-postgres-url
BETTER_AUTH_SECRET=your-production-secret-key
BETTER_AUTH_URL=https://your-domain.com
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASSWORD=your-password
SMTP_FROM=noreply@merindolmanor.com
```

## Features Implementation Status

### ✅ Completed (Phase 1-3)
- [x] Next.js project setup with TypeScript & Tailwind
- [x] Database schema with Drizzle ORM
- [x] Custom Tailwind theme with brand colors
- [x] Root layout with Header & Footer
- [x] Homepage with hero and featured sections
- [x] Rooms listing page
- [x] Room detail pages (dynamic routes)
- [x] Activities page
- [x] Vince's Favourites page
- [x] Contact page with form
- [x] Reusable components (Hero, Cards, etc.)
- [x] Server actions for forms
- [x] Better Auth integration
- [x] Admin login page
- [x] Admin dashboard layout

### 🚧 To Be Implemented (Phase 4-5)
- [ ] Database connection & migration
- [ ] Seed data population
- [ ] Email notifications (SMTP)
- [ ] Image upload functionality
- [ ] Admin: Bookings management
- [ ] Admin: Content management
- [ ] Gallery page
- [ ] About page
- [ ] Testimonials management

## Design System

### Brand Colors
- **Manor Olive** (#5C6B4F): Primary buttons and accents
- **Wine Terracotta** (#C97A63): Secondary CTAs
- **Cream** (#FAF8F5): Background
- **Stone** (#E8E3DB): Section backgrounds
- **Charcoal** (#2A2823): Text color

### Typography
- **Headings**: Crimson Pro (serif)
- **Body**: Inter (sans-serif)

### Component Classes
- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary button style
- `.btn-tertiary` - Tertiary button style
- `.card` - Card with shadow
- `.container-custom` - Max-width container
- `.section-padding` - Vertical section spacing

## Contributing

This is a private project for Merindol Manor. For any issues or feature requests, please contact the development team.

## License

© 2024 Merindol Manor. All rights reserved.

## Troubleshooting

### Module Loading Errors

If you encounter module loading errors when running `npm run dev`:

1. **Clean and reinstall**:
   ```bash
   # Stop any running dev servers
   # Delete build artifacts and dependencies
   rm -rf node_modules .next package-lock.json
   
   # Fresh install
   npm install
   ```

2. **Check for port conflicts**:
   - If port 3000 is in use, Next.js will automatically use the next available port
   - Check the terminal output for the actual port being used

3. **Verify Node.js version**:
   ```bash
   node --version  # Should be 18.x or higher
   ```

### Database Connection Issues

If the database connection fails:
- Verify your `DATABASE_URL` in `.env.local`
- The app will still run but auth features will be disabled
- Check that your Neon Postgres instance is running

### Build Errors

If you get TypeScript errors:
```bash
npm run build  # Check for type errors
```

## Support

For technical support or questions about the website, please contact:
- Email: info@merindolmanor.com
- Phone: +27 81 763 0798

---

Built with ❤️ for Merindol Manor
