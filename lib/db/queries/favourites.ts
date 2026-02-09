import { db } from "@/lib/db";
import { favourites } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export async function getAllFavourites() {
  return await db
    .select()
    .from(favourites)
    .where(eq(favourites.isActive, true))
    .orderBy(favourites.order);
}

export async function getFavouritesByCategory(category: "in-valley" | "further-away") {
  return await db
    .select()
    .from(favourites)
    .where(eq(favourites.category, category))
    .orderBy(favourites.order);
}

export async function getFavouriteBySlug(slug: string) {
  const favourite = await db
    .select()
    .from(favourites)
    .where(eq(favourites.slug, slug))
    .limit(1);

  return favourite[0] || null;
}
