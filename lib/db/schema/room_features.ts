import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { rooms } from "./rooms";

export const roomFeatures = pgTable("room_features", {
  id: serial("id").primaryKey(),
  roomId: text("room_id")
    .notNull()
    .references(() => rooms.id, { onDelete: "cascade" }),
  feature: text("feature").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export type RoomFeature = typeof roomFeatures.$inferSelect;
export type NewRoomFeature = typeof roomFeatures.$inferInsert;
