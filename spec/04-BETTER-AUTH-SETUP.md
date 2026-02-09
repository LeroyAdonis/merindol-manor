# Better Auth Setup & Configuration

## Overview

This document outlines the Better Auth implementation for admin/staff authentication in Merindol Manor.

---

## 1. Installation

```bash
npm install better-auth
npm install @better-auth/client
```

---

## 2. Environment Variables

**.env.local:**
```env
# Better Auth
BETTER_AUTH_SECRET="your-secret-key-here-min-32-chars"
BETTER_AUTH_URL="http://localhost:3000"

# Production
# BETTER_AUTH_URL="https://merindolmanor.com"
```

---

## 3. Better Auth Configuration

**lib/auth/index.ts:**
```typescript
import { betterAuth } from "better-auth";
import { db } from "../db";
import { drizzleAdapter } from "better-auth/adapters/drizzle";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "staff",
        // Possible values: "admin", "staff"
      },
    },
  },
  trustedOrigins: [
    process.env.BETTER_AUTH_URL!,
  ],
});

export type Session = typeof auth.$Infer.Session;
```

---

## 4. API Route Handler

**app/api/auth/[...all]/route.ts:**
```typescript
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);
```

---

## 5. Client Setup

**lib/auth/client.ts:**
```typescript
import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
});

export const {
  signIn,
  signUp,
  signOut,
  useSession,
} = authClient;
```

---

## 6. Session Hook

**hooks/use-session.ts:**
```typescript
"use client";

import { useSession as useBetterSession } from "@/lib/auth/client";

export function useSession() {
  const { data: session, isPending, error } = useBetterSession();
  
  return {
    session,
    user: session?.user,
    isLoading: isPending,
    error,
    isAuthenticated: !!session?.user,
    isAdmin: session?.user?.role === "admin",
  };
}
```

---

## 7. Server Session Helper

**lib/auth/session.ts:**
```typescript
import { auth } from "./index";
import { headers } from "next/headers";

export async function getSession() {
  return await auth.api.getSession({
    headers: await headers(),
  });
}

export async function requireAuth() {
  const session = await getSession();
  
  if (!session) {
    throw new Error("Unauthorized");
  }
  
  return session;
}

export async function requireAdmin() {
  const session = await requireAuth();
  
  if (session.user.role !== "admin") {
    throw new Error("Forbidden: Admin access required");
  }
  
  return session;
}
```

---

## 8. Middleware for Protected Routes

**middleware.ts:**
```typescript
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "./lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Protect /admin routes
  if (pathname.startsWith("/admin")) {
    const session = await auth.api.getSession({
      headers: request.headers,
    });
    
    if (!session) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
```

---

## 9. Login Page

**app/login/page.tsx:**
```typescript
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signIn.email({
        email,
        password,
      });
      
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md space-y-8 p-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Admin Login</h2>
          <p className="mt-2 text-gray-600">
            Sign in to access the admin dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </div>
    </div>
  );
}
```

---

## 10. Initial Admin User Creation

**scripts/create-admin.ts:**
```typescript
import 'dotenv/config';
import { auth } from '../lib/auth';

async function createAdmin() {
  const email = process.argv[2];
  const password = process.argv[3];
  
  if (!email || !password) {
    console.error('Usage: npm run create-admin <email> <password>');
    process.exit(1);
  }
  
  try {
    const user = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name: "Admin",
      },
    });
    
    console.log('✅ Admin user created:', user.email);
  } catch (error) {
    console.error('❌ Error creating admin:', error);
  }
}

createAdmin();
```

**Add to package.json:**
```json
{
  "scripts": {
    "create-admin": "tsx scripts/create-admin.ts"
  }
}
```

---

## Usage

```bash
# Create admin user
npm run create-admin admin@merindolmanor.com your-secure-password

# Login at /login
# Access admin at /admin
```

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Implementation
