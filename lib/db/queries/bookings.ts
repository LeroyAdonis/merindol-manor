import { db } from "@/lib/db";
import { bookings } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import type { NewBooking } from "@/lib/db/schema";

export async function createBooking(data: NewBooking) {
  try {
    const result = await db.insert(bookings).values(data).returning();
    return result[0];
  } catch (error) {
    console.error('Failed to create booking:', error);
    throw new Error('Unable to create booking at this time');
  }
}

export async function getAllBookings() {
  try {
    return await db
      .select()
      .from(bookings)
      .orderBy(desc(bookings.createdAt));
  } catch (error) {
    console.error('Failed to fetch bookings:', error);
    throw new Error('Unable to fetch bookings at this time');
  }
}

export async function getBookingById(id: number) {
  try {
    if (!id || typeof id !== 'number' || id < 1) {
      return null;
    }

    const booking = await db
      .select()
      .from(bookings)
      .where(eq(bookings.id, id))
      .limit(1);

    return booking[0] || null;
  } catch (error) {
    console.error('Failed to fetch booking:', error);
    return null;
  }
}

export async function updateBookingStatus(id: number, status: string) {
  try {
    // Validate status
    const validStatuses = ['pending', 'confirmed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      throw new Error('Invalid booking status');
    }

    const result = await db
      .update(bookings)
      .set({ status, updatedAt: new Date() })
      .where(eq(bookings.id, id))
      .returning();

    return result[0];
  } catch (error) {
    console.error('Failed to update booking status:', error);
    throw new Error('Unable to update booking status');
  }
}
