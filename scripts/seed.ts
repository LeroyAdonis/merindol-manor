import { db } from "@/lib/db";
import {
  rooms,
  roomImages,
  roomAmenities,
  roomFeatures,
  activities,
  favourites,
  testimonials,
} from "@/lib/db/schema";
import {
  rooms as roomsData,
  activities as activitiesData,
  favourites as favouritesData,
} from "@/MERINDOL_MANOR_DATA_STRUCTURES";
import { slugify } from "@/lib/utils";

async function seed() {
  console.log("🌱 Starting database seed...");

  try {
    // Seed Rooms
    console.log("📦 Seeding rooms...");
    for (const room of roomsData) {
      const slug = slugify(room.name);

      // Insert room
      await db.insert(rooms).values({
        id: room.id,
        name: room.name,
        slug,
        size: room.size,
        description: room.description,
        fullDescription: room.fullDescription,
        capacity: room.id === "manor-house" ? 10 : 2,
        isActive: true,
        order: roomsData.indexOf(room),
      });

      // Insert room images
      for (let i = 0; i < room.images.length; i++) {
        await db.insert(roomImages).values({
          roomId: room.id,
          imageUrl: room.images[i],
          altText: `${room.name} - Image ${i + 1}`,
          order: i,
        });
      }

      // Insert room amenities
      for (const amenity of room.amenities) {
        await db.insert(roomAmenities).values({
          roomId: room.id,
          amenity,
        });
      }

      // Insert room features
      for (const feature of room.features) {
        await db.insert(roomFeatures).values({
          roomId: room.id,
          feature,
        });
      }
    }
    console.log("✅ Rooms seeded successfully");

    // Seed Activities
    console.log("📦 Seeding activities...");
    for (const activity of activitiesData) {
      const slug = slugify(activity.title);

      await db.insert(activities).values({
        id: activity.id,
        title: activity.title,
        slug,
        description: activity.description,
        imageUrl: activity.image,
        category: activity.category,
        isActive: true,
        order: activitiesData.indexOf(activity),
      });
    }
    console.log("✅ Activities seeded successfully");

    // Seed Favourites
    console.log("📦 Seeding favourites...");
    for (const favourite of favouritesData) {
      const slug = slugify(favourite.title);

      await db.insert(favourites).values({
        id: favourite.id,
        title: favourite.title,
        slug,
        description: favourite.description,
        category: favourite.category,
        location: favourite.location,
        contact: favourite.contact,
        isActive: true,
        order: favouritesData.indexOf(favourite),
      });
    }
    console.log("✅ Favourites seeded successfully");

    // Seed Sample Testimonials
    console.log("📦 Seeding testimonials...");
    const sampleTestimonials = [
      {
        guestName: "Sarah & Michael",
        guestLocation: "Cape Town, South Africa",
        content:
          "Merindol Manor exceeded all our expectations. The attention to detail, the beautiful gardens, and Vince's hospitality made our anniversary truly special. The Chenin Room was absolutely stunning!",
        rating: 5,
        isActive: true,
        order: 0,
      },
      {
        guestName: "Emma Thompson",
        guestLocation: "London, UK",
        content:
          "A hidden gem in the Swartland! The room was beautifully appointed, and the location is perfect for exploring the wine valley. Vince's recommendations for local restaurants and wineries were spot on. Can't wait to return.",
        rating: 5,
        isActive: true,
        order: 1,
      },
      {
        guestName: "David & Lisa",
        guestLocation: "Johannesburg, South Africa",
        content:
          "The perfect weekend getaway. Beautiful rooms, peaceful surroundings, and excellent service. The pool area is gorgeous, and we loved being able to walk to local restaurants. Highly recommended!",
        rating: 5,
        isActive: true,
        order: 2,
      },
    ];

    for (const testimonial of sampleTestimonials) {
      await db.insert(testimonials).values(testimonial);
    }
    console.log("✅ Testimonials seeded successfully");

    console.log("🎉 Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run the seed function
seed()
  .then(() => {
    console.log("✨ Seed script finished");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });
