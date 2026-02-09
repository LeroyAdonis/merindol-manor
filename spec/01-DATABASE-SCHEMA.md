# Database Schema Specification

## Overview

This document defines the complete database schema for Merindol Manor using Drizzle ORM with Neon Postgres. All tables use UUIDs for primary keys and include timestamp fields for auditing.

## Schema Tables

### 1. rooms

Stores accommodation information for all room types.

```typescript
// lib/db/schema/rooms.ts
import { pgTable, uuid, varchar, text, integer, decimal, boolean, timestamp, jsonb, pgEnum } from 'drizzle-orm/pg-core';

export const bedTypeEnum = pgEnum('bed_type', ['queen', 'king', 'twin', 'double']);
export const viewTypeEnum = pgEnum('view_type', ['garden', 'pool', 'mountain', 'valley', 'olive-grove']);

export const rooms = pgTable('rooms', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: varchar('slug', { length: 100 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  shortDescription: text('short_description').notNull(),
  longDescription: text('long_description').notNull(),
  size: varchar('size', { length: 50 }), // e.g., "48m²" or "Sleeps 10"
  maxGuests: integer('max_guests').notNull().default(2),
  baseNightlyRate: decimal('base_nightly_rate', { precision: 10, scale: 2 }),
  bedType: bedTypeEnum('bed_type'),
  viewType: viewTypeEnum('view_type'),
  amenities: jsonb('amenities').$type<string[]>().notNull().default([]),
  features: jsonb('features').$type<string[]>().notNull().default([]),
  isActive: boolean('is_active').notNull().default(true),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

**Indexes:**
- `idx_rooms_slug` on `slug`
- `idx_rooms_is_active` on `isActive`
- `idx_rooms_sort_order` on `sortOrder`

---

### 2. room_images

Stores image gallery for each room.

```typescript
// lib/db/schema/room_images.ts
import { pgTable, uuid, varchar, integer, timestamp } from 'drizzle-orm/pg-core';
import { rooms } from './rooms';

export const roomImages = pgTable('room_images', {
  id: uuid('id').defaultRandom().primaryKey(),
  roomId: uuid('room_id').notNull().references(() => rooms.id, { onDelete: 'cascade' }),
  url: varchar('url', { length: 500 }).notNull(),
  altText: varchar('alt_text', { length: 255 }),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

**Indexes:**
- `idx_room_images_room_id` on `roomId`
- `idx_room_images_sort_order` on `sortOrder`

---

### 3. bookings

Manages reservation data and inquiries.

```typescript
// lib/db/schema/bookings.ts
import { pgTable, uuid, varchar, date, integer, decimal, text, timestamp, pgEnum } from 'drizzle-orm/pg-core';
import { rooms } from './rooms';

export const bookingStatusEnum = pgEnum('booking_status', [
  'inquiry',
  'pending',
  'confirmed',
  'checked-in',
  'checked-out',
  'cancelled',
  'no-show'
]);

export const bookingSourceEnum = pgEnum('booking_source', [
  'direct',
  'booking-com',
  'lekker-slaap',
  'airbnb',
  'nightsbridge',
  'email',
  'phone',
  'other'
]);

export const bookings = pgTable('bookings', {
  id: uuid('id').defaultRandom().primaryKey(),
  roomId: uuid('room_id').notNull().references(() => rooms.id),
  checkIn: date('check_in').notNull(),
  checkOut: date('check_out').notNull(),
  guestName: varchar('guest_name', { length: 255 }).notNull(),
  guestEmail: varchar('guest_email', { length: 255 }).notNull(),
  guestPhone: varchar('guest_phone', { length: 50 }),
  numGuests: integer('num_guests').notNull().default(2),
  numAdults: integer('num_adults').notNull().default(2),
  numChildren: integer('num_children').notNull().default(0),
  status: bookingStatusEnum('status').notNull().default('inquiry'),
  source: bookingSourceEnum('source').notNull().default('direct'),
  totalPrice: decimal('total_price', { precision: 10, scale: 2 }),
  notes: text('notes'),
  specialRequests: text('special_requests'),
  internalNotes: text('internal_notes'), // Admin-only notes
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

**Indexes:**
- `idx_bookings_room_id` on `roomId`
- `idx_bookings_check_in` on `checkIn`
- `idx_bookings_check_out` on `checkOut`
- `idx_bookings_status` on `status`
- `idx_bookings_guest_email` on `guestEmail`

---

### 4. activities

Stores tours, experiences, and activities.

```typescript
// lib/db/schema/activities.ts
import { pgTable, uuid, varchar, text, integer, boolean, timestamp } from 'drizzle-orm/pg-core';

export const activities = pgTable('activities', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: varchar('slug', { length: 100 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  shortDescription: text('short_description').notNull(),
  longDescription: text('long_description'),
  category: varchar('category', { length: 100 }), // e.g., 'Wildlife', 'Wine', 'Adventure'
  onProperty: boolean('on_property').notNull().default(false),
  externalUrl: varchar('external_url', { length: 500 }),
  imageUrl: varchar('image_url', { length: 500 }),
  sortOrder: integer('sort_order').notNull().default(0),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

**Indexes:**
- `idx_activities_slug` on `slug`
- `idx_activities_category` on `category`
- `idx_activities_is_active` on `isActive`
- `idx_activities_sort_order` on `sortOrder`

---

### 5. favourites

Vince's recommended locations and experiences.

```typescript
// lib/db/schema/favourites.ts
import { pgTable, uuid, varchar, text, integer, boolean, timestamp, pgEnum } from 'drizzle-orm/pg-core';

export const favouriteCategoryEnum = pgEnum('favourite_category', ['in-valley', 'further-away']);

export const favourites = pgTable('favourites', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: varchar('slug', { length: 100 }).notNull().unique(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description').notNull(),
  category: favouriteCategoryEnum('category').notNull(),
  contact: varchar('contact', { length: 100 }),
  location: varchar('location', { length: 255 }),
  externalUrl: varchar('external_url', { length: 500 }),
  sortOrder: integer('sort_order').notNull().default(0),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

**Indexes:**
- `idx_favourites_slug` on `slug`
- `idx_favourites_category` on `category`
- `idx_favourites_is_active` on `isActive`
- `idx_favourites_sort_order` on `sortOrder`

---

### 6. testimonials

Guest reviews and testimonials.

```typescript
// lib/db/schema/testimonials.ts
import { pgTable, uuid, varchar, text, integer, date, boolean, timestamp } from 'drizzle-orm/pg-core';

export const testimonials = pgTable('testimonials', {
  id: uuid('id').defaultRandom().primaryKey(),
  source: varchar('source', { length: 100 }).notNull(), // e.g., 'Tripadvisor', 'Booking.com', 'Google'
  guestName: varchar('guest_name', { length: 255 }).notNull(),
  rating: integer('rating').notNull(), // 1-5 stars
  excerpt: text('excerpt').notNull(),
  fullReview: text('full_review'),
  reviewDate: date('review_date').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  isFeatured: boolean('is_featured').notNull().default(false),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

**Indexes:**
- `idx_testimonials_is_active` on `isActive`
- `idx_testimonials_is_featured` on `isFeatured`
- `idx_testimonials_rating` on `rating`
- `idx_testimonials_review_date` on `reviewDate`

---

### 7. users (Better Auth)

Better Auth will automatically create its own tables for user management. We don't need to define this manually, but for reference:

```typescript
// Created automatically by Better Auth
// - user
// - session
// - account
// - verification
```

---

## Relationships

```
rooms (1) ──────< (N) room_images
  │
  └──────< (N) bookings

(All other tables are independent)
```

---

## Type Exports

```typescript
// lib/db/schema/index.ts
export * from './rooms';
export * from './room_images';
export * from './bookings';
export * from './activities';
export * from './favourites';
export * from './testimonials';

// Inferred types from Drizzle
import { InferSelectModel, InferInsertModel } from 'drizzle-orm';

export type Room = InferSelectModel<typeof rooms>;
export type NewRoom = InferInsertModel<typeof rooms>;

export type RoomImage = InferSelectModel<typeof roomImages>;
export type NewRoomImage = InferInsertModel<typeof roomImages>;

export type Booking = InferSelectModel<typeof bookings>;
export type NewBooking = InferInsertModel<typeof bookings>;

export type Activity = InferSelectModel<typeof activities>;
export type NewActivity = InferInsertModel<typeof activities>;

export type Favourite = InferSelectModel<typeof favourites>;
export type NewFavourite = InferInsertModel<typeof favourites>;

export type Testimonial = InferSelectModel<typeof testimonials>;
export type NewTestimonial = InferInsertModel<typeof testimonials>;
```

---

## Migration Strategy

Migrations will be generated using Drizzle Kit:

```bash
# Generate migration
npx drizzle-kit generate:pg

# Apply migration
npx drizzle-kit push:pg
```

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Implementation
