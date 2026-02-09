import { pgTable, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";

export const rooms = pgTable("rooms", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  size: text("size").notNull(),
  description: text("description").notNull(),
  fullDescription: text("full_description").notNull(),
  capacity: integer("capacity").default(2),
  pricePerNight: integer("price_per_night"),
  isActive: boolean("is_active").default(true),
  order: integer("order").default(0),
  bookingUrl: text("booking_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type Room = typeof rooms.$inferSelect;
export type NewRoom = typeof rooms.$inferInsert;
