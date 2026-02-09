# Public Pages Implementation Specification

## Overview

Complete implementation guide for all public-facing pages of the Merindol Manor website.

---

## 1. Root Layout

**app/layout.tsx:**

```typescript
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Merindol Manor - Luxury Boutique Hotel in Riebeek West",
  description: "Experience luxury accommodation in Riebeek West, Western Cape. Four-poster beds, mountain views, and personalized service at Merindol Manor.",
  keywords: ["boutique hotel", "luxury accommodation", "Riebeek West", "Western Cape", "South Africa"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

---

## 2. Homepage

**app/page.tsx:**

```typescript
import { Hero } from "@/components/sections/hero";
import { RoomCard } from "@/components/sections/room-card";
import { TestimonialSlider } from "@/components/sections/testimonial-slider";
import { Button } from "@/components/ui/button";
import { getAllRooms } from "@/lib/db/queries/rooms";
import { getFeaturedTestimonials } from "@/lib/db/queries/testimonials";
import Link from "next/link";

export default async function HomePage() {
  const rooms = await getAllRooms();
  const testimonials = await getFeaturedTestimonials();
  
  // Show first 3 rooms on homepage
  const featuredRooms = rooms.slice(0, 3);

  return (
    <>
      <Hero />

      {/* Rooms Preview Section */}
      <section className="container py-16">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold">Our Rooms</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Experience luxury and comfort in our beautifully appointed rooms, 
            each with its own unique character and charm.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/rooms">View All Rooms</Link>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-50 py-16">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-4xl font-bold">About Merindol Manor</h2>
            <p className="mb-4 text-lg text-muted-foreground">
              Nestled in the heart of Riebeek West, Merindol Manor offers 
              a tranquil escape with stunning mountain views, manicured gardens, 
              and luxurious accommodations.
            </p>
            <p className="mb-8 text-lg text-muted-foreground">
              Whether you're seeking a romantic getaway, a family retreat, 
              or a base to explore the beautiful Swartland wine region, 
              Merindol Manor provides the perfect setting.
            </p>
            <Button asChild variant="outline" size="lg">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="container py-16">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold">What Our Guests Say</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Don't just take our word for it - hear from our satisfied guests.
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <TestimonialSlider testimonials={testimonials} />
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-primary py-16 text-white">
        <div className="container text-center">
          <h2 className="mb-4 text-4xl font-bold">Ready to Book Your Stay?</h2>
          <p className="mb-8 text-xl">
            Experience the luxury and tranquility of Merindol Manor
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link href="https://book.nightsbridge.com/22916" target="_blank">
              Book Now
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
```

---

## 3. Rooms Listing

**app/rooms/page.tsx:**

```typescript
import { RoomCard } from "@/components/sections/room-card";
import { getAllRooms } from "@/lib/db/queries/rooms";

export const metadata = {
  title: "Rooms & Accommodation - Merindol Manor",
  description: "Browse our selection of luxury rooms, from intimate en-suite bedrooms to the full Manor House rental.",
};

export default async function RoomsPage() {
  const rooms = await getAllRooms();

  return (
    <div className="container py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-5xl font-bold">Rooms & Accommodation</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Choose from our collection of beautifully appointed rooms, 
          each offering unique views and luxurious amenities.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
}
```

---

## 4. Room Detail Page

**app/rooms/[slug]/page.tsx:**

```typescript
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getRoomBySlug } from "@/lib/db/queries/rooms";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Wifi, Coffee, Tv } from "lucide-react";
import { formatCurrency } from "@/lib/utils/format";

interface RoomPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: RoomPageProps) {
  const room = await getRoomBySlug(params.slug);
  
  if (!room) {
    return {
      title: "Room Not Found",
    };
  }

  return {
    title: `${room.name} - Merindol Manor`,
    description: room.shortDescription,
  };
}

export default async function RoomPage({ params }: RoomPageProps) {
  const room = await getRoomBySlug(params.slug);

  if (!room) {
    notFound();
  }

  return (
    <div className="container py-16">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2 text-5xl font-bold">{room.name}</h1>
        <div className="flex items-center gap-4">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            Sleeps {room.maxGuests}
          </Badge>
          <span className="text-muted-foreground">{room.size}</span>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="mb-12 grid gap-4 md:grid-cols-2">
        {room.images.slice(0, 4).map((image, index) => (
          <div
            key={image.id}
            className={`relative overflow-hidden rounded-lg ${
              index === 0 ? "md:col-span-2" : ""
            }`}
            style={{ aspectRatio: index === 0 ? "16/9" : "4/3" }}
          >
            <Image
              src={image.url}
              alt={image.altText || room.name}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="grid gap-12 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="mb-8">
            <h2 className="mb-4 text-3xl font-bold">About This Room</h2>
            <p className="whitespace-pre-line text-lg text-muted-foreground">
              {room.longDescription}
            </p>
          </div>

          {/* Features */}
          {room.features && room.features.length > 0 && (
            <div className="mb-8">
              <h3 className="mb-4 text-2xl font-bold">Features</h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {room.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1 text-primary">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Amenities */}
          {room.amenities && room.amenities.length > 0 && (
            <div>
              <h3 className="mb-4 text-2xl font-bold">Amenities</h3>
              <div className="flex flex-wrap gap-2">
                {room.amenities.map((amenity, index) => (
                  <Badge key={index} variant="outline">
                    {amenity}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Booking Card */}
        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              {room.baseNightlyRate && (
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground">From</p>
                  <p className="text-3xl font-bold">
                    {formatCurrency(room.baseNightlyRate)}
                  </p>
                  <p className="text-sm text-muted-foreground">per night</p>
                </div>
              )}

              <Button asChild className="w-full" size="lg">
                <Link href="https://book.nightsbridge.com/22916" target="_blank">
                  Book Now
                </Link>
              </Button>

              <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                <p>✓ Free cancellation</p>
                <p>✓ No booking fees</p>
                <p>✓ Instant confirmation</p>
              </div>

              <div className="mt-6 border-t pt-6">
                <h4 className="mb-3 font-semibold">Need help?</h4>
                <p className="mb-2 text-sm text-muted-foreground">
                  Contact us for more information
                </p>
                <a
                  href="tel:+27817630798"
                  className="text-sm font-medium text-primary hover:underline"
                >
                  +27 81 763 0798
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
```

---

## 5. Activities Page

**app/activities/page.tsx:**

```typescript
import { ActivityCard } from "@/components/sections/activity-card";
import { getAllActivities } from "@/lib/db/queries/activities";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "Activities & Experiences - Merindol Manor",
  description: "Explore the best activities and experiences in the Western Cape, from wine tours to wildlife safaris.",
};

export default async function ActivitiesPage() {
  const activities = await getAllActivities();

  // Group by category
  const groupedActivities = activities.reduce((acc, activity) => {
    const category = activity.category || "Other";
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(activity);
    return acc;
  }, {} as Record<string, typeof activities>);

  return (
    <div className="container py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-5xl font-bold">Activities & Experiences</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Discover the best that the Western Cape has to offer, 
          from wine tours to wildlife encounters and cultural experiences.
        </p>
      </div>

      {Object.entries(groupedActivities).map(([category, items]) => (
        <div key={category} className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <h2 className="text-3xl font-bold">{category}</h2>
            <Badge variant="secondary">{items.length}</Badge>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {items.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
```

---

## 6. Vince's Favourites Page

**app/vinces-favourites/page.tsx:**

```typescript
import { FavouriteCard } from "@/components/sections/favourite-card";
import { getFavouritesByCategory } from "@/lib/db/queries/favourites";

export const metadata = {
  title: "Vince's Favourites - Merindol Manor",
  description: "Discover Vince's personally curated selection of the best restaurants, wine farms, and experiences in the Riebeek Valley.",
};

export default async function VincesFavouritesPage() {
  const inValley = await getFavouritesByCategory("in-valley");
  const furtherAway = await getFavouritesByCategory("further-away");

  return (
    <div className="container py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-5xl font-bold">Vince's Favourites</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Our host Vince shares his personal recommendations for the best 
          restaurants, wine farms, and hidden gems in and around the valley.
        </p>
      </div>

      {/* In the Valley */}
      <section className="mb-16">
        <h2 className="mb-8 text-4xl font-bold">In the Valley</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {inValley.map((favourite) => (
            <FavouriteCard key={favourite.id} favourite={favourite} />
          ))}
        </div>
      </section>

      {/* A Little Bit Further */}
      <section>
        <h2 className="mb-8 text-4xl font-bold">A Little Bit Further</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {furtherAway.map((favourite) => (
            <FavouriteCard key={favourite.id} favourite={favourite} />
          ))}
        </div>
      </section>
    </div>
  );
}
```

---

## 7. Contact Page

**app/contact/page.tsx:**

```typescript
import { ContactForm } from "@/components/forms/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata = {
  title: "Contact Us - Merindol Manor",
  description: "Get in touch with Merindol Manor for bookings, inquiries, or more information about our luxury accommodation.",
};

export default function ContactPage() {
  return (
    <div className="container py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-5xl font-bold">Contact Us</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Have questions? We'd love to hear from you. Send us a message 
          and we'll respond as soon as possible.
        </p>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Contact Form */}
        <div>
          <Card>
            <CardContent className="p-6">
              <ContactForm />
            </CardContent>
          </Card>
        </div>

        {/* Contact Information */}
        <div className="space-y-6">
          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <MapPin className="mt-1 h-6 w-6 text-primary" />
              <div>
                <h3 className="mb-2 font-semibold">Address</h3>
                <p className="text-muted-foreground">
                  40 Church Street<br />
                  Riebeek West<br />
                  Western Cape<br />
                  South Africa
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  <em>Main entrance and parking on Merindal Street</em>
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <Phone className="mt-1 h-6 w-6 text-primary" />
              <div>
                <h3 className="mb-2 font-semibold">Phone</h3>
                <a
                  href="tel:+27817630798"
                  className="text-muted-foreground hover:text-primary"
                >
                  +27 81 763 0798
                </a>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-4 p-6">
              <Mail className="mt-1 h-6 w-6 text-primary" />
              <div>
                <h3 className="mb-2 font-semibold">Email</h3>
                <a
                  href="mailto:info@merindolmanor.com"
                  className="text-muted-foreground hover:text-primary"
                >
                  info@merindolmanor.com
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Map placeholder */}
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3309.234567!2d18.8795!3d-33.3685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDIyJzA2LjYiUyAxOMKwNTInNDYuMiJF!5e0!3m2!1sen!2sza!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
```

---

## 8. Gallery Page

**app/gallery/page.tsx:**

```typescript
import Image from "next/image";

export const metadata = {
  title: "Gallery - Merindol Manor",
  description: "Browse our photo gallery showcasing the beauty of Merindol Manor.",
};

// This would typically come from the database
const galleryImages = [
  { id: 1, url: "/images/gallery/1.jpg", alt: "Manor exterior" },
  { id: 2, url: "/images/gallery/2.jpg", alt: "Swimming pool" },
  { id: 3, url: "/images/gallery/3.jpg", alt: "Gardens" },
  { id: 4, url: "/images/gallery/4.jpg", alt: "Room interior" },
  // Add more images
];

export default function GalleryPage() {
  return (
    <div className="container py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-5xl font-bold">Gallery</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Explore the beauty of Merindol Manor through our photo gallery.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image) => (
          <div
            key={image.id}
            className="relative aspect-square overflow-hidden rounded-lg"
          >
            <Image
              src={image.url}
              alt={image.alt}
              fill
              className="object-cover transition-transform hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

## 9. About Page

**app/about/page.tsx:**

```typescript
import Image from "next/image";

export const metadata = {
  title: "About Us - Merindol Manor",
  description: "Learn more about Merindol Manor and our commitment to providing exceptional hospitality.",
};

export default function AboutPage() {
  return (
    <div className="container py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-5xl font-bold">About Merindol Manor</h1>
      </div>

      <div className="mx-auto max-w-4xl space-y-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold">Our Story</h2>
            <p className="mb-4 text-muted-foreground">
              Nestled in the heart of the historic Riebeek West, Merindol Manor 
              offers a luxurious retreat in the beautiful Swartland wine region.
            </p>
            <p className="text-muted-foreground">
              Our beautifully restored manor house combines old-world charm with 
              modern amenities, providing the perfect base for exploring the 
              Western Cape's wine routes, natural beauty, and cultural attractions.
            </p>
          </div>

          <div className="relative aspect-square overflow-hidden rounded-lg">
            <Image
              src="/images/about/manor.jpg"
              alt="Merindol Manor"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2>Experience Luxury</h2>
          <p>
            Each of our rooms has been thoughtfully designed to provide maximum 
            comfort while maintaining the property's historic character. From 
            four-poster canopy beds to copper bathtubs, every detail has been 
            carefully considered.
          </p>

          <h2>Location</h2>
          <p>
            Riebeek West is a charming village in the Swartland, just an hour's 
            drive from Cape Town. The area is renowned for its wine farms, olive 
            groves, and stunning mountain views.
          </p>
        </div>
      </div>
    </div>
  );
}
```

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Implementation
