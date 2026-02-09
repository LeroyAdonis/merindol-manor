# Drizzle ORM Implementation Guide

## Overview

This document provides the complete Drizzle ORM setup, configuration, and implementation files for Merindol Manor.

---

## 1. Installation & Dependencies

```bash
npm install drizzle-orm @neondatabase/serverless
npm install -D drizzle-kit dotenv
```

**package.json additions:**
```json
{
  "scripts": {
    "db:generate": "drizzle-kit generate:pg",
    "db:push": "drizzle-kit push:pg",
    "db:studio": "drizzle-kit studio",
    "db:seed": "tsx scripts/seed.ts"
  }
}
```

---

## 2. Environment Configuration

**.env.local:**
```env
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
```

**.env.example:**
```env
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
```

---

## 3. Drizzle Configuration

**drizzle.config.ts:**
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

---

## 4. Database Client Setup

**lib/db/index.ts:**
```typescript
import { drizzle } from 'drizzle-orm/neon-http';
import { neonConfig } from '@neondatabase/serverless';
import * as schema from './schema';

// Enable fetch for Neon
if (typeof window === 'undefined') {
  neonConfig.fetchConnectionCache = true;
}

// Create database connection
export const db = drizzle(process.env.DATABASE_URL!, { schema });

// Export types
export type Database = typeof db;
```

---

## 5. Schema Files

### **lib/db/schema/rooms.ts**

```typescript
import { pgTable, uuid, varchar, text, integer, decimal, boolean, timestamp, jsonb, pgEnum } from 'drizzle-orm/pg-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';

export const bedTypeEnum = pgEnum('bed_type', ['queen', 'king', 'twin', 'double']);
export const viewTypeEnum = pgEnum('view_type', ['garden', 'pool', 'mountain', 'valley', 'olive-grove']);

export const rooms = pgTable('rooms', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: varchar('slug', { length: 100 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  shortDescription: text('short_description').notNull(),
  longDescription: text('long_description').notNull(),
  size: varchar('size', { length: 50 }),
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

// Zod validation schemas
export const insertRoomSchema = createInsertSchema(rooms, {
  slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(255),
  shortDescription: z.string().min(10),
  longDescription: z.string().min(10),
  maxGuests: z.number().int().positive().max(20),
  baseNightlyRate: z.string().regex(/^\d+(\.\d{1,2})?$/).optional(),
});

export const selectRoomSchema = createSelectSchema(rooms);
```

### **lib/db/schema/room_images.ts**

```typescript
import { pgTable, uuid, varchar, integer, timestamp } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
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

// Define relationships
export const roomImagesRelations = relations(roomImages, ({ one }) => ({
  room: one(rooms, {
    fields: [roomImages.roomId],
    references: [rooms.id],
  }),
}));

export const roomsRelations = relations(rooms, ({ many }) => ({
  images: many(roomImages),
}));
```

### **lib/db/schema/bookings.ts**

```typescript
import { pgTable, uuid, varchar, date, integer, decimal, text, timestamp, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';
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
  internalNotes: text('internal_notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Relationships
export const bookingsRelations = relations(bookings, ({ one }) => ({
  room: one(rooms, {
    fields: [bookings.roomId],
    references: [rooms.id],
  }),
}));

// Validation
export const insertBookingSchema = createInsertSchema(bookings, {
  guestEmail: z.string().email(),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  numGuests: z.number().int().positive(),
});
```

### **lib/db/schema/activities.ts**

```typescript
import { pgTable, uuid, varchar, text, integer, boolean, timestamp } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';

export const activities = pgTable('activities', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: varchar('slug', { length: 100 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  shortDescription: text('short_description').notNull(),
  longDescription: text('long_description'),
  category: varchar('category', { length: 100 }),
  onProperty: boolean('on_property').notNull().default(false),
  externalUrl: varchar('external_url', { length: 500 }),
  imageUrl: varchar('image_url', { length: 500 }),
  sortOrder: integer('sort_order').notNull().default(0),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const insertActivitySchema = createInsertSchema(activities, {
  slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(255),
  shortDescription: z.string().min(10),
  externalUrl: z.string().url().optional(),
});
```

### **lib/db/schema/favourites.ts**

```typescript
import { pgTable, uuid, varchar, text, integer, boolean, timestamp, pgEnum } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';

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

export const insertFavouriteSchema = createInsertSchema(favourites, {
  slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/),
  title: z.string().min(1).max(255),
  description: z.string().min(10),
});
```

### **lib/db/schema/testimonials.ts**

```typescript
import { pgTable, uuid, varchar, text, integer, date, boolean, timestamp } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';

export const testimonials = pgTable('testimonials', {
  id: uuid('id').defaultRandom().primaryKey(),
  source: varchar('source', { length: 100 }).notNull(),
  guestName: varchar('guest_name', { length: 255 }).notNull(),
  rating: integer('rating').notNull(),
  excerpt: text('excerpt').notNull(),
  fullReview: text('full_review'),
  reviewDate: date('review_date').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  isFeatured: boolean('is_featured').notNull().default(false),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const insertTestimonialSchema = createInsertSchema(testimonials, {
  rating: z.number().int().min(1).max(5),
  guestName: z.string().min(1).max(255),
  excerpt: z.string().min(10),
});
```

### **lib/db/schema/index.ts**

```typescript
// Export all schemas
export * from './rooms';
export * from './room_images';
export * from './bookings';
export * from './activities';
export * from './favourites';
export * from './testimonials';

// Export relations
import { roomsRelations, roomImagesRelations } from './room_images';
import { bookingsRelations } from './bookings';

export const relations = {
  roomsRelations,
  roomImagesRelations,
  bookingsRelations,
};

// Type exports
import { InferSelectModel, InferInsertModel } from 'drizzle-orm';
import { rooms } from './rooms';
import { roomImages } from './room_images';
import { bookings } from './bookings';
import { activities } from './activities';
import { favourites } from './favourites';
import { testimonials } from './testimonials';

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

// Composite types with relations
export type RoomWithImages = Room & { images: RoomImage[] };
export type BookingWithRoom = Booking & { room: Room };
```

---

## 6. Database Queries

### **lib/db/queries/rooms.ts**

```typescript
import { db } from '../index';
import { rooms, roomImages } from '../schema';
import { eq, desc, asc } from 'drizzle-orm';
import type { RoomWithImages } from '../schema';

export async function getAllRooms() {
  return await db.query.rooms.findMany({
    where: eq(rooms.isActive, true),
    orderBy: [asc(rooms.sortOrder), asc(rooms.name)],
    with: {
      images: {
        orderBy: [asc(roomImages.sortOrder)],
      },
    },
  });
}

export async function getRoomBySlug(slug: string): Promise<RoomWithImages | undefined> {
  return await db.query.rooms.findFirst({
    where: eq(rooms.slug, slug),
    with: {
      images: {
        orderBy: [asc(roomImages.sortOrder)],
      },
    },
  });
}

export async function getRoomById(id: string) {
  return await db.query.rooms.findFirst({
    where: eq(rooms.id, id),
    with: {
      images: {
        orderBy: [asc(roomImages.sortOrder)],
      },
    },
  });
}

export async function createRoom(data: NewRoom) {
  const result = await db.insert(rooms).values(data).returning();
  return result[0];
}

export async function updateRoom(id: string, data: Partial<NewRoom>) {
  const result = await db
    .update(rooms)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(rooms.id, id))
    .returning();
  return result[0];
}

export async function deleteRoom(id: string) {
  await db.delete(rooms).where(eq(rooms.id, id));
}
```

### **lib/db/queries/bookings.ts**

```typescript
import { db } from '../index';
import { bookings } from '../schema';
import { eq, gte, lte, desc, and } from 'drizzle-orm';
import type { NewBooking, BookingWithRoom } from '../schema';

export async function getAllBookings(limit = 100) {
  return await db.query.bookings.findMany({
    orderBy: [desc(bookings.checkIn)],
    limit,
    with: {
      room: true,
    },
  });
}

export async function getUpcomingBookings() {
  const today = new Date().toISOString().split('T')[0];
  
  return await db.query.bookings.findMany({
    where: and(
      gte(bookings.checkIn, today),
      eq(bookings.status, 'confirmed')
    ),
    orderBy: [asc(bookings.checkIn)],
    with: {
      room: true,
    },
  });
}

export async function getBookingById(id: string): Promise<BookingWithRoom | undefined> {
  return await db.query.bookings.findFirst({
    where: eq(bookings.id, id),
    with: {
      room: true,
    },
  });
}

export async function createBooking(data: NewBooking) {
  const result = await db.insert(bookings).values(data).returning();
  return result[0];
}

export async function updateBooking(id: string, data: Partial<NewBooking>) {
  const result = await db
    .update(bookings)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(bookings.id, id))
    .returning();
  return result[0];
}

export async function checkRoomAvailability(
  roomId: string,
  checkIn: string,
  checkOut: string
): Promise<boolean> {
  const conflicts = await db.query.bookings.findMany({
    where: and(
      eq(bookings.roomId, roomId),
      eq(bookings.status, 'confirmed'),
      // Check for date overlaps
      gte(bookings.checkOut, checkIn),
      lte(bookings.checkIn, checkOut)
    ),
  });
  
  return conflicts.length === 0;
}
```

### **lib/db/queries/activities.ts**

```typescript
import { db } from '../index';
import { activities } from '../schema';
import { eq, asc } from 'drizzle-orm';
import type { NewActivity } from '../schema';

export async function getAllActivities() {
  return await db.query.activities.findMany({
    where: eq(activities.isActive, true),
    orderBy: [asc(activities.sortOrder), asc(activities.name)],
  });
}

export async function getActivitiesByCategory(category: string) {
  return await db.query.activities.findMany({
    where: and(
      eq(activities.isActive, true),
      eq(activities.category, category)
    ),
    orderBy: [asc(activities.sortOrder)],
  });
}

export async function getActivityBySlug(slug: string) {
  return await db.query.activities.findFirst({
    where: eq(activities.slug, slug),
  });
}

export async function createActivity(data: NewActivity) {
  const result = await db.insert(activities).values(data).returning();
  return result[0];
}

export async function updateActivity(id: string, data: Partial<NewActivity>) {
  const result = await db
    .update(activities)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(activities.id, id))
    .returning();
  return result[0];
}
```

### **lib/db/queries/favourites.ts**

```typescript
import { db } from '../index';
import { favourites } from '../schema';
import { eq, asc } from 'drizzle-orm';
import type { NewFavourite } from '../schema';

export async function getAllFavourites() {
  return await db.query.favourites.findMany({
    where: eq(favourites.isActive, true),
    orderBy: [asc(favourites.sortOrder)],
  });
}

export async function getFavouritesByCategory(category: 'in-valley' | 'further-away') {
  return await db.query.favourites.findMany({
    where: and(
      eq(favourites.isActive, true),
      eq(favourites.category, category)
    ),
    orderBy: [asc(favourites.sortOrder)],
  });
}

export async function createFavourite(data: NewFavourite) {
  const result = await db.insert(favourites).values(data).returning();
  return result[0];
}

export async function updateFavourite(id: string, data: Partial<NewFavourite>) {
  const result = await db
    .update(favourites)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(favourites.id, id))
    .returning();
  return result[0];
}
```

### **lib/db/queries/testimonials.ts**

```typescript
import { db } from '../index';
import { testimonials } from '../schema';
import { eq, desc, asc } from 'drizzle-orm';
import type { NewTestimonial } from '../schema';

export async function getFeaturedTestimonials() {
  return await db.query.testimonials.findMany({
    where: and(
      eq(testimonials.isActive, true),
      eq(testimonials.isFeatured, true)
    ),
    orderBy: [desc(testimonials.reviewDate)],
    limit: 6,
  });
}

export async function getAllTestimonials() {
  return await db.query.testimonials.findMany({
    where: eq(testimonials.isActive, true),
    orderBy: [desc(testimonials.reviewDate)],
  });
}

export async function createTestimonial(data: NewTestimonial) {
  const result = await db.insert(testimonials).values(data).returning();
  return result[0];
}

export async function updateTestimonial(id: string, data: Partial<NewTestimonial>) {
  const result = await db
    .update(testimonials)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(testimonials.id, id))
    .returning();
  return result[0];
}
```

---

## 7. Running Migrations

```bash
# Generate migration files
npm run db:generate

# Push to database
npm run db:push

# Open Drizzle Studio (GUI)
npm run db:studio
```

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Implementation
