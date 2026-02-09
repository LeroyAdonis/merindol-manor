# Merindol Manor - Quick Start Guide

Get the Merindol Manor website up and running in minutes!

## Prerequisites

✅ Node.js 18+ installed
✅ npm installed
✅ Code editor (VS Code recommended)

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

If you encounter peer dependency issues:
```bash
npm install --legacy-peer-deps
```

### 2. Set Up Environment Variables

Copy the example environment file:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual values:
```env
# For development, you can start without a real database
DATABASE_URL=postgresql://user:password@localhost/merindol

# Generate a random secret for Better Auth
BETTER_AUTH_SECRET=your-random-secret-key-here
BETTER_AUTH_URL=http://localhost:3000
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser!

## What You'll See

The website is now running with **static content** from `MERINDOL_MANOR_DATA_STRUCTURES.ts`:

- ✅ Homepage with featured rooms and activities
- ✅ All 5 room listings (Chenin, Grenache, Syrah, Viognier, Manor House)
- ✅ 12 activities with descriptions
- ✅ 14 Vince's Favourites locations
- ✅ Contact form (logs to console for now)
- ✅ Admin login page at `/admin/login`

## Next Steps

### Option A: Start Without Database (Quick Demo)

The site works perfectly without a database connection! All content is served from the TypeScript data file.

**What works:**
- All public pages
- Navigation
- Forms (submit to console)
- Responsive design

**What needs database:**
- Saving form submissions
- Admin dashboard functionality
- User authentication

### Option B: Connect to Database (Full Features)

#### 1. Get a Neon Database (Free)

1. Visit [neon.tech](https://neon.tech)
2. Sign up for free account
3. Create a new project
4. Copy the connection string

#### 2. Update Environment Variables

Paste your Neon connection string in `.env.local`:
```env
DATABASE_URL=postgresql://user:password@ep-xxx.neon.tech/neondb?sslmode=require
```

#### 3. Set Up Database Schema

```bash
# Push schema to database
npm run db:push

# Seed with initial data
npm run db:seed
```

#### 4. Restart Development Server

```bash
npm run dev
```

Now you have full database functionality! 🎉

## Adding Your Own Content

### Add Images

1. Place images in `public/images/`:
   ```
   public/images/
   ├── hero-manor.jpg        # Homepage hero
   ├── hero-rooms.jpg        # Accommodation page hero
   ├── hero-activities.jpg   # Activities page hero
   ├── hero-favourites.jpg   # Favourites page hero
   ├── hero-contact.jpg      # Contact page hero
   ├── rooms/
   │   ├── chenin-1.jpg
   │   ├── chenin-2.jpg
   │   └── ...
   └── activities/
       ├── cape-peninsula.jpg
       └── ...
   ```

2. Images are already referenced in the data structures - just add them!

### Edit Content

All content is in `MERINDOL_MANOR_DATA_STRUCTURES.ts`:

- **Rooms**: Update descriptions, features, amenities
- **Activities**: Add/edit activities
- **Favourites**: Update Vince's recommendations
- **Contact Info**: Change phone, email, address

Changes are reflected immediately (hot reload).

## Troubleshooting

### Port 3000 Already in Use?

```bash
# Use a different port
npm run dev -- -p 3001
```

### Dependency Installation Issues?

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### TypeScript Errors?

```bash
# Generate Next.js types
npm run dev
# Let it run for a few seconds, then restart
```

### Missing Dependencies?

```bash
npm install @neondatabase/serverless better-auth drizzle-orm drizzle-kit clsx tailwind-merge lucide-react tsx zod@^3.24.1
```

## Testing the Admin Area

1. Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. **Note**: Authentication requires database connection
3. Without database, you can still see the login UI

## Building for Production

```bash
# Create production build
npm run build

# Test production build locally
npm run start
```

## Deployment to Vercel

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

Vercel automatically:
- Detects Next.js
- Installs dependencies
- Builds the project
- Deploys to CDN

## Project Structure Overview

```
merindol-manor/
├── app/                    # Next.js pages
│   ├── page.tsx           # Homepage
│   ├── accommodation/     # Rooms
│   ├── activities/        # Activities
│   ├── vinces-favourites/ # Favourites
│   ├── contact/           # Contact
│   └── admin/             # Admin area
├── components/            # React components
├── lib/                   # Utilities & database
├── public/images/         # Static images
└── MERINDOL_MANOR_DATA_STRUCTURES.ts  # Content
```

## Available Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database commands (requires DATABASE_URL)
npm run db:push      # Push schema to database
npm run db:generate  # Generate migrations
npm run db:studio    # Open Drizzle Studio
npm run db:seed      # Seed database
```

## Need Help?

- Check `README.md` for full documentation
- Review `IMPLEMENTATION_NOTES.md` for development details
- See `/spec` folder for detailed specifications
- All content is in `MERINDOL_MANOR_DATA_STRUCTURES.ts`

## What's Working Now

✅ **Fully Functional (No Database Required)**
- Homepage with hero and sections
- All accommodation pages
- Activities listing
- Vince's Favourites
- Contact page
- Responsive design
- Navigation
- Forms (console logging)

🔄 **Requires Database Connection**
- Form data persistence
- Admin authentication
- Booking management
- Content management via admin

---

**You're all set!** The website is ready to use. Add your images, customize the content, and deploy! 🚀
