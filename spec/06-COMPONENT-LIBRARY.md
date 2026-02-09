# Component Library Specification

## Overview

Reusable component library for Merindol Manor website. Built on top of Shadcn/ui with custom implementations.

---

## 1. Utility Functions

### **lib/utils/cn.ts**

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### **lib/utils/format.ts**

```typescript
export function formatCurrency(amount: number | string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    minimumFractionDigits: 0,
  }).format(num);
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-ZA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d);
}

export function formatDateShort(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-ZA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d);
}
```

---

## 2. Layout Components

### **components/layout/header.tsx**

```typescript
import Link from "next/link";
import Image from "next/image";
import { Navigation } from "./navigation";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/images/logo.png"
            alt="Merindol Manor"
            width={180}
            height={60}
            priority
            className="h-auto w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <Navigation className="hidden md:flex" />

        {/* Mobile Navigation */}
        <MobileNav className="md:hidden" />
      </div>
    </header>
  );
}
```

### **components/layout/navigation.tsx**

```typescript
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Activities", href: "/activities" },
  { label: "Vince's Favourites", href: "/vinces-favourites" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

interface NavigationProps {
  className?: string;
}

export function Navigation({ className }: NavigationProps) {
  const pathname = usePathname();

  return (
    <nav className={cn("flex items-center space-x-6", className)}>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "text-sm font-medium transition-colors hover:text-primary",
            pathname === item.href
              ? "text-primary"
              : "text-muted-foreground"
          )}
        >
          {item.label}
        </Link>
      ))}
      
      <Button asChild>
        <Link href="https://book.nightsbridge.com/22916" target="_blank" rel="noopener noreferrer">
          Book Now
        </Link>
      </Button>
    </nav>
  );
}
```

### **components/layout/mobile-nav.tsx**

```typescript
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Activities", href: "/activities" },
  { label: "Vince's Favourites", href: "/vinces-favourites" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

interface MobileNavProps {
  className?: string;
}

export function MobileNav({ className }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className={className}>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {open && (
        <div className="fixed inset-0 top-20 z-50 bg-white p-6">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "text-lg font-medium transition-colors",
                  pathname === item.href
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
            
            <Button asChild className="w-full">
              <Link href="https://book.nightsbridge.com/22916" target="_blank">
                Book Now
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </div>
  );
}
```

### **components/layout/footer.tsx**

```typescript
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact</h3>
            <address className="not-italic text-sm text-muted-foreground">
              <p>40 Church Street</p>
              <p>Riebeek West, Western Cape</p>
              <p>South Africa</p>
              <p className="mt-4">
                <a href="tel:+27817630798" className="hover:text-primary">
                  +27 81 763 0798
                </a>
              </p>
              <p>
                <a href="mailto:info@merindolmanor.com" className="hover:text-primary">
                  info@merindolmanor.com
                </a>
              </p>
            </address>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/rooms" className="hover:text-primary">
                  Accommodation
                </Link>
              </li>
              <li>
                <Link href="/activities" className="hover:text-primary">
                  Activities
                </Link>
              </li>
              <li>
                <Link href="/vinces-favourites" className="hover:text-primary">
                  Vince's Favourites
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/merindolmanor"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                <Instagram className="h-6 w-6" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/merindolmanor"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                <Facebook className="h-6 w-6" />
                <span className="sr-only">Facebook</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Merindol Manor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
```

---

## 3. Section Components

### **components/sections/room-card.tsx**

```typescript
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";
import type { RoomWithImages } from "@/lib/db/schema";
import { formatCurrency } from "@/lib/utils/format";

interface RoomCardProps {
  room: RoomWithImages;
}

export function RoomCard({ room }: RoomCardProps) {
  const mainImage = room.images[0]?.url || "/images/placeholder.jpg";

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={mainImage}
          alt={room.name}
          fill
          className="object-cover transition-transform hover:scale-105"
        />
      </div>
      
      <CardContent className="p-6">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-2xl font-semibold">{room.name}</h3>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            {room.maxGuests}
          </Badge>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">{room.size}</p>
        
        <p className="line-clamp-3 text-muted-foreground">
          {room.shortDescription}
        </p>
        
        {room.baseNightlyRate && (
          <p className="mt-4 text-lg font-semibold">
            From {formatCurrency(room.baseNightlyRate)} per night
          </p>
        )}
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full">
          <Link href={`/rooms/${room.slug}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
```

### **components/sections/activity-card.tsx**

```typescript
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Activity } from "@/lib/db/schema";

interface ActivityCardProps {
  activity: Activity;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={activity.imageUrl || "/images/placeholder.jpg"}
          alt={activity.name}
          fill
          className="object-cover transition-transform hover:scale-105"
        />
      </div>
      
      <CardContent className="p-6">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xl font-semibold">{activity.name}</h3>
          {activity.category && (
            <Badge variant="outline">{activity.category}</Badge>
          )}
        </div>
        
        <p className="text-sm text-muted-foreground">
          {activity.shortDescription}
        </p>
      </CardContent>
    </Card>
  );
}
```

### **components/sections/favourite-card.tsx**

```typescript
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone } from "lucide-react";
import type { Favourite } from "@/lib/db/schema";

interface FavouriteCardProps {
  favourite: Favourite;
}

export function FavouriteCard({ favourite }: FavouriteCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="p-6">
        <h3 className="mb-2 text-xl font-semibold">{favourite.title}</h3>
        
        {favourite.location && (
          <div className="mb-2 flex items-center text-sm text-muted-foreground">
            <MapPin className="mr-2 h-4 w-4" />
            {favourite.location}
          </div>
        )}
        
        {favourite.contact && (
          <div className="mb-3 flex items-center text-sm text-muted-foreground">
            <Phone className="mr-2 h-4 w-4" />
            {favourite.contact}
          </div>
        )}
        
        <p className="text-sm text-muted-foreground">
          {favourite.description}
        </p>
      </CardContent>
    </Card>
  );
}
```

### **components/sections/testimonial-slider.tsx**

```typescript
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Testimonial } from "@/lib/db/schema";
import { formatDate } from "@/lib/utils/format";

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

export function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [current, setCurrent] = useState(0);

  const prev = () => {
    setCurrent((curr) => (curr === 0 ? testimonials.length - 1 : curr - 1));
  };

  const next = () => {
    setCurrent((curr) => (curr === testimonials.length - 1 ? 0 : curr + 1));
  };

  if (testimonials.length === 0) {
    return null;
  }

  const testimonial = testimonials[current];

  return (
    <div className="relative">
      <Card>
        <CardContent className="p-8 text-center">
          <div className="mb-4 flex justify-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < testimonial.rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          
          <blockquote className="mb-4 text-lg italic">
            "{testimonial.excerpt}"
          </blockquote>
          
          <div className="text-sm text-muted-foreground">
            <p className="font-semibold">{testimonial.guestName}</p>
            <p>{testimonial.source}</p>
            <p>{formatDate(testimonial.reviewDate)}</p>
          </div>
        </CardContent>
      </Card>

      <div className="mt-4 flex justify-center gap-4">
        <Button variant="outline" size="icon" onClick={prev}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={next}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 w-2 rounded-full transition-colors ${
              index === current ? "bg-primary" : "bg-gray-300"
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
```

### **components/sections/hero.tsx**

```typescript
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative h-[80vh] min-h-[500px]">
      <Image
        src="/images/hero.jpg"
        alt="Merindol Manor"
        fill
        priority
        className="object-cover"
      />
      
      <div className="absolute inset-0 bg-black/40" />
      
      <div className="container relative flex h-full items-center">
        <div className="max-w-2xl text-white">
          <h1 className="mb-4 text-5xl font-bold md:text-6xl">
            Welcome to Merindol Manor
          </h1>
          <p className="mb-8 text-xl md:text-2xl">
            Luxury boutique accommodation in the heart of Riebeek Valley
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg">
              <Link href="/rooms">View Rooms</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="https://book.nightsbridge.com/22916" target="_blank">
                Book Now
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

## 4. Admin Components

### **components/layout/admin-sidebar.tsx**

```typescript
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Bed,
  Calendar,
  MapPin,
  Star,
  MessageSquare,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth/client";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: Home },
  { label: "Bookings", href: "/admin/bookings", icon: Calendar },
  { label: "Rooms", href: "/admin/rooms", icon: Bed },
  { label: "Activities", href: "/admin/activities", icon: MapPin },
  { label: "Favourites", href: "/admin/favourites", icon: Star },
  { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquare },
];

export function AdminSidebar() {
  const pathname = usePathname();

  async function handleSignOut() {
    await signOut();
    window.location.href = "/login";
  }

  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-gray-50">
      <div className="border-b p-6">
        <h2 className="text-xl font-bold">Admin Panel</h2>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-gray-100"
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-4">
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={handleSignOut}
        >
          <LogOut className="mr-3 h-5 w-5" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
}
```

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Implementation
