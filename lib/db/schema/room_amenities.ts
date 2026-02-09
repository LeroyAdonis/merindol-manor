import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { rooms } from "./rooms";

export const roomAmenities = pgTable("room_amenities", {
  id: serial("id").primaryKey(),
  roomId: text("room_id")
    .notNull()
    .references(() => rooms.id, { onDelete: "cascade" }),
  amenity: text("amenity").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export type RoomAmenity = typeof roomAmenities.$inferSelect;
export type NewRoomAmenity = typeof roomAmenities.$inferInsert;
