import { pgTable, text, integer, timestamp, serial } from "drizzle-orm/pg-core";
import { rooms } from "./rooms";

export const roomImages = pgTable("room_images", {
  id: serial("id").primaryKey(),
  roomId: text("room_id")
    .notNull()
    .references(() => rooms.id, { onDelete: "cascade" }),
  imageUrl: text("image_url").notNull(),
  altText: text("alt_text"),
  order: integer("order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export type RoomImage = typeof roomImages.$inferSelect;
export type NewRoomImage = typeof roomImages.$inferInsert;
