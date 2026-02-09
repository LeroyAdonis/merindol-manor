import { pgTable, serial, text, date, integer, timestamp } from "drizzle-orm/pg-core";
import { rooms } from "./rooms";

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  roomId: text("room_id").references(() => rooms.id, { onDelete: "set null" }),
  guestName: text("guest_name").notNull(),
  guestEmail: text("guest_email").notNull(),
  guestPhone: text("guest_phone"),
  checkIn: date("check_in").notNull(),
  checkOut: date("check_out").notNull(),
  numberOfGuests: integer("number_of_guests").default(2),
  specialRequests: text("special_requests"),
  status: text("status").default("pending"), // pending, confirmed, cancelled
  totalAmount: integer("total_amount"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
