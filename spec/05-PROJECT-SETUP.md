# Project Setup & Installation Guide

## Overview

Complete step-by-step guide to initialize the Merindol Manor Next.js project from scratch.

---

## 1. Initialize Next.js Project

```bash
# Create Next.js app with TypeScript and TailwindCSS
npx create-next-app@latest merindol-manor --typescript --tailwind --app --src-dir=false --import-alias="@/*"

cd merindol-manor
```

---

## 2. Install Core Dependencies

```bash
# Database & ORM
npm install drizzle-orm @neondatabase/serverless
npm install -D drizzle-kit

# Authentication
npm install better-auth

# Validation
npm install zod drizzle-zod

# UI Components (Shadcn/ui dependencies)
npm install class-variance-authority clsx tailwind-merge
npm install lucide-react

# Date handling
npm install date-fns

# Email
npm install resend

# Forms
npm install react-hook-form @hookform/resolvers
```

---

## 3. Install Shadcn/ui

```bash
# Initialize shadcn/ui
npx shadcn-ui@latest init

# Install required components
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add form
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add table
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add select
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add skeleton
```

---

## 4. Project Structure Setup

```bash
# Create directory structure
mkdir -p lib/db/schema lib/db/queries lib/db/migrations
mkdir -p lib/auth lib/actions lib/validations lib/utils
mkdir -p components/ui components/layout components/sections components/forms
mkdir -p app/admin app/api/auth
mkdir -p scripts
mkdir -p types
mkdir -p public/images/rooms public/images/activities public/images/gallery
```

---

## 5. Environment Variables

Create `.env.local`:

```env
# Database
DATABASE_URL="postgresql://user:password@host/database?sslmode=require"

# Better Auth
BETTER_AUTH_SECRET="your-secret-key-minimum-32-characters-long"
BETTER_AUTH_URL="http://localhost:3000"

# Email Service (Resend)
RESEND_API_KEY="re_xxxxxxxxxxxxx"
RESEND_FROM_EMAIL="info@merindolmanor.com"

# External Services
NEXT_PUBLIC_NIGHTSBRIDGE_URL="https://book.nightsbridge.com/22916"

# Site Config
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Create `.env.example`:

```env
DATABASE_URL="postgresql://user:password@host/database?sslmode=require"
BETTER_AUTH_SECRET=""
BETTER_AUTH_URL="http://localhost:3000"
RESEND_API_KEY=""
RESEND_FROM_EMAIL="info@merindolmanor.com"
NEXT_PUBLIC_NIGHTSBRIDGE_URL="https://book.nightsbridge.com/22916"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

---

## 6. Configuration Files

### **drizzle.config.ts**

```typescript
import type { Config } from 'drizzle-kit';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

export default {
  schema: './lib/db/schema/*.ts',
  out: './lib/db/migrations',
  driver: 'pg',
  dbCredentials: {
    connectionString: process.env.DATABASE_URL!,
  },
  verbose: true,
  strict: true,
} satisfies Config;
```

### **next.config.js**

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'merindolmanor.com',
      },
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
};

module.exports = nextConfig;
```

### **tsconfig.json** (verify paths)

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### **tailwind.config.ts**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
```

---

## 7. Update package.json Scripts

Add these scripts to `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "db:generate": "drizzle-kit generate:pg",
    "db:push": "drizzle-kit push:pg",
    "db:studio": "drizzle-kit studio",
    "db:seed": "tsx scripts/seed.ts",
    "create-admin": "tsx scripts/create-admin.ts"
  }
}
```

---

## 8. Git Setup

Create `.gitignore`:

```
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local
.env

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

# drizzle
/lib/db/migrations/*
```

---

## 9. Database Setup

```bash
# Generate migration files
npm run db:generate

# Push to database
npm run db:push

# Seed database
npm run db:seed

# Create admin user
npm run create-admin admin@merindolmanor.com YourSecurePassword123
```

---

## 10. Verify Installation

```bash
# Start development server
npm run dev

# Open browser
# http://localhost:3000
```

---

## 11. Neon Database Setup

1. **Sign up at Neon**: https://neon.tech
2. **Create new project**: "merindol-manor"
3. **Copy connection string**: 
   - Go to Project Settings > Connection Details
   - Copy the connection string
   - Add to `.env.local` as `DATABASE_URL`

Example connection string:
```
postgresql://user:password@ep-cool-name-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
```

---

## 12. Vercel Deployment Setup

1. **Push to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/merindol-manor.git
git push -u origin main
```

2. **Connect to Vercel**:
   - Go to https://vercel.com
   - Import your GitHub repository
   - Add environment variables from `.env.local`
   - Deploy

3. **Environment Variables on Vercel**:
   - Add all variables from `.env.local`
   - Update `BETTER_AUTH_URL` to your production domain
   - Update `NEXT_PUBLIC_SITE_URL` to your production domain

---

## 13. Development Workflow

```bash
# Start dev server
npm run dev

# In separate terminal, open Drizzle Studio
npm run db:studio

# Make schema changes
# Edit files in lib/db/schema/

# Generate migration
npm run db:generate

# Apply migration
npm run db:push
```

---

## Next Steps

1. ✅ Project initialized
2. ✅ Dependencies installed
3. ✅ Database configured
4. ✅ Authentication setup
5. 🔄 Implement UI components (see spec/06-COMPONENT-LIBRARY.md)
6. 🔄 Build public pages (see spec/07-PUBLIC-PAGES.md)
7. 🔄 Build admin dashboard (see spec/08-ADMIN-DASHBOARD.md)

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Implementation
