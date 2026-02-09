import { db } from "@/lib/db";
import { activities } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function getAllActivities() {
  return await db
    .select()
    .from(activities)
    .where(eq(activities.isActive, true))
    .orderBy(activities.order);
}

export async function getActivityBySlug(slug: string) {
  const activity = await db
    .select()
    .from(activities)
    .where(eq(activities.slug, slug))
    .limit(1);

  return activity[0] || null;
}

export async function getActivitiesByCategory(category: string) {
  return await db
    .select()
    .from(activities)
    .where(eq(activities.category, category))
    .orderBy(activities.order);
}
