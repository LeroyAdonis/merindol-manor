import { db } from "@/lib/db";
import { rooms, roomImages, roomAmenities, roomFeatures, type RoomAmenity, type RoomFeature } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function getAllRooms() {
  try {
    return await db
      .select()
      .from(rooms)
      .where(eq(rooms.isActive, true))
      .orderBy(rooms.order);
  } catch (error) {
    console.error('Failed to fetch rooms:', error);
    throw new Error('Unable to fetch rooms at this time');
  }
}

export async function getRoomBySlug(slug: string) {
  try {
    // Validate and sanitize slug
    if (!slug || typeof slug !== 'string' || slug.length > 100) {
      return null;
    }
    
    // Sanitize slug (alphanumeric and hyphens only)
    const sanitizedSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, '');
    
    if (!sanitizedSlug) {
      return null;
    }

    const room = await db
      .select()
      .from(rooms)
      .where(eq(rooms.slug, sanitizedSlug))
      .limit(1);

    if (room.length === 0) return null;

    const [images, amenities, features] = await Promise.all([
      db
        .select()
        .from(roomImages)
        .where(eq(roomImages.roomId, room[0].id))
        .orderBy(roomImages.order),
      db
        .select()
        .from(roomAmenities)
        .where(eq(roomAmenities.roomId, room[0].id)),
      db
        .select()
        .from(roomFeatures)
        .where(eq(roomFeatures.roomId, room[0].id)),
    ]);

    return {
      ...room[0],
      images,
      amenities: amenities.map((a: RoomAmenity) => a.amenity),
      features: features.map((f: RoomFeature) => f.feature),
    };
  } catch (error) {
    console.error('Failed to fetch room by slug:', error);
    return null;
  }
}

export async function getRoomById(id: string) {
  try {
    // Validate and sanitize ID
    if (!id || typeof id !== 'string' || id.length > 100) {
      return null;
    }

    const room = await db
      .select()
      .from(rooms)
      .where(eq(rooms.id, id))
      .limit(1);

    if (room.length === 0) return null;

    const [images, amenities, features] = await Promise.all([
      db
        .select()
        .from(roomImages)
        .where(eq(roomImages.roomId, room[0].id))
        .orderBy(roomImages.order),
      db
        .select()
        .from(roomAmenities)
        .where(eq(roomAmenities.roomId, room[0].id)),
      db
        .select()
        .from(roomFeatures)
        .where(eq(roomFeatures.roomId, room[0].id)),
    ]);

    return {
      ...room[0],
      images,
      amenities: amenities.map((a: RoomAmenity) => a.amenity),
      features: features.map((f: RoomFeature) => f.feature),
    };
  } catch (error) {
    console.error('Failed to fetch room by ID:', error);
    return null;
  }
}
