import { db } from "@/lib/db";
import { contactSubmissions } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import type { NewContactSubmission } from "@/lib/db/schema";

export async function createContactSubmission(data: NewContactSubmission) {
  try {
    const result = await db.insert(contactSubmissions).values(data).returning();
    return result[0];
  } catch (error) {
    console.error('Failed to create contact submission:', error);
    throw new Error('Unable to submit contact form at this time');
  }
}

export async function getAllContactSubmissions() {
  try {
    return await db
      .select()
      .from(contactSubmissions)
      .orderBy(desc(contactSubmissions.createdAt));
  } catch (error) {
    console.error('Failed to fetch contact submissions:', error);
    throw new Error('Unable to fetch contact submissions at this time');
  }
}

export async function markContactAsRead(id: number) {
  try {
    if (!id || typeof id !== 'number' || id < 1) {
      throw new Error('Invalid contact submission ID');
    }

    const result = await db
      .update(contactSubmissions)
      .set({ isRead: true })
      .where(eq(contactSubmissions.id, id))
      .returning();

    return result[0];
  } catch (error) {
    console.error('Failed to mark contact as read:', error);
    throw new Error('Unable to update contact submission');
  }
}
