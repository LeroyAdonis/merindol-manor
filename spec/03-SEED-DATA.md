# Database Seed Data Specification

## Overview

This document contains the seed data script to populate the database with initial content from the scraped Merindol Manor website.

---

## Seed Script

**scripts/seed.ts:**

```typescript
import 'dotenv/config';
import { db } from '../lib/db';
import { rooms, roomImages, activities, favourites, testimonials } from '../lib/db/schema';

async function seed() {
  console.log('🌱 Seeding database...');

  try {
    // Clear existing data
    console.log('Clearing existing data...');
    await db.delete(roomImages);
    await db.delete(rooms);
    await db.delete(activities);
    await db.delete(favourites);
    await db.delete(testimonials);

    // Seed Rooms
    console.log('Seeding rooms...');
    const roomsData = [
      {
        slug: 'chenin',
        name: 'Chenin Room',
        size: '48m²',
        shortDescription: 'The elegant Chenin Room is a spacious bedroom with its own private patio that leads on to the manicured gardens of the Manor with views towards the majestical Saronsberg mountains.',
        longDescription: `The elegant Chenin Room is a spacious 48m² bedroom with its own private patio that leads on to the manicured gardens of the Manor with views towards the majestical Saronsberg mountains. The Groot Winterhoek mountains is snowcapped in winter and will greet you as you peep through the wooden sash windows.

The room has a four-poster canopy queen-size bed dressed with fresh white cotton linen, a TV, bar fridge, safe, hairdryer and an espresso machine for that early morning cappuccino while seeing the sun rise from your own patio. The over-sized bathroom with its notable free standing copper bathtub makes the Chenin Room everyone's darling.`,
        maxGuests: 2,
        baseNightlyRate: '2500.00',
        bedType: 'queen' as const,
        viewType: 'garden' as const,
        features: [
          'Four-poster canopy queen-size bed',
          'Private patio with garden views',
          'Mountain views (Saronsberg & Groot Winterhoek)',
          'Over-sized bathroom',
          'Free-standing copper bathtub',
          'Fresh white cotton linen',
        ],
        amenities: ['TV', 'Bar Fridge', 'Safe', 'Hairdryer', 'Espresso Machine'],
        isActive: true,
        sortOrder: 1,
      },
      {
        slug: 'grenache',
        name: 'Grenache Room',
        size: '31m²',
        shortDescription: 'The smart Grenache Room is a large en-suite bedroom that leads out to the sparkling swimming pool and the terrace with views of green olive groves and the Kasteelberg Mountain.',
        longDescription: `The smart Grenache Room is a large 31m² en-suite bedroom that leads out to the sparkling swimming pool and the terrace. The patio overlooks the green olive groves and provides an impressive view of the Kasteelberg Mountain that hugs the town of Riebeek West.

The room has a four-poster canopy queen-size bed with crisp cotton linen, an antique bath and large shower. A TV, fridge, safe, hairdryer and espresso machine makes this room a popular choice for sun lovers.`,
        maxGuests: 2,
        baseNightlyRate: '2200.00',
        bedType: 'queen' as const,
        viewType: 'pool' as const,
        features: [
          'Four-poster canopy queen-size bed',
          'Direct access to swimming pool',
          'Olive grove views',
          'Kasteelberg Mountain views',
          'Antique bath and large shower',
          'Crisp cotton linen',
        ],
        amenities: ['TV', 'Fridge', 'Safe', 'Hairdryer', 'Espresso Machine'],
        isActive: true,
        sortOrder: 2,
      },
      {
        slug: 'syrah',
        name: 'Syrah Room',
        size: '28m²',
        shortDescription: 'The spacious Syrah room features views of the majestic Kasteelberg Mountain and direct access to the salt-water pool and terrace.',
        longDescription: `The spacious Syrah room consists of a 28m² en-suite bedroom with a view of the majestic Kasteelberg Mountain and direct access to the salt-water pool and the terrace under the patio. Pull up your sun lounger and enjoy the smell of lavender in the late afternoons, with a local Chenin wine in hand.

Syrah has a four-poster canopy queen-size bed with fresh cotton linen, an antique bath and large shower. A TV, fridge, safe, hairdryer, espresso machine complements the room.`,
        maxGuests: 2,
        baseNightlyRate: '2000.00',
        bedType: 'queen' as const,
        viewType: 'pool' as const,
        features: [
          'Four-poster canopy queen-size bed',
          'Direct access to salt-water pool',
          'Kasteelberg Mountain views',
          'Lavender garden',
          'Antique bath and large shower',
          'Fresh cotton linen',
        ],
        amenities: ['TV', 'Fridge', 'Safe', 'Hairdryer', 'Espresso Machine'],
        isActive: true,
        sortOrder: 3,
      },
      {
        slug: 'viognier',
        name: 'Viognier Room',
        size: '24m²',
        shortDescription: 'The classic Viognier Room focuses on the impressive Kasteelberg Mountain views through olive trees, with direct access to the swimming pool.',
        longDescription: `The classic Viognier Room is a 24m² en suite bedroom which focuses on the impressive Kasteelberg Mountain that peeps through the olive trees, flanking the back of the homestead's gardens.

Viognier has direct access to the sparkling swimming pool and the terrace under the patio where you can enjoy the stunning mountain views with your late afternoon tea.

The room has a four-poster canopy queen-size bed with white cotton linen and a large shower. A TV, fridge, safe, hairdryer and espresso machine awaits our guests who are a few steps away from the Littlest Library, welcoming all book lovers.`,
        maxGuests: 2,
        baseNightlyRate: '1800.00',
        bedType: 'queen' as const,
        viewType: 'mountain' as const,
        features: [
          'Four-poster canopy queen-size bed',
          'Direct pool access',
          'Mountain views through olive trees',
          'Near "The Littlest Library"',
          'Large shower',
          'White cotton linen',
        ],
        amenities: ['TV', 'Fridge', 'Safe', 'Hairdryer', 'Espresso Machine'],
        isActive: true,
        sortOrder: 4,
      },
      {
        slug: 'manor-house',
        name: 'The Manor House',
        size: 'Sleeps 10',
        shortDescription: 'Book the entire Manor House and The Barn for a family getaway, team retreat, or special celebration. Perfect for weddings and milestone events.',
        longDescription: `Thinking of a family getaway, a small team conference or a weekend away to re-connect with old friends? Book the entire Manor House and The Barn – which together sleeps ten people – for a two-day retreat and choose the self-catering option. Connect over a braai, lounge next to the pool with cocktails, meet in the Littlest Library for pre-drinks and then cook and laugh together in the well-equipped kitchen – the full Manor House can be yours.

Or consider treating your bridal party to a weekend away before your country wedding in the Riebeek Valley. Merindol Manor is also ideal for weddings and small celebrations – the manicured gardens and vine-covered lanes are ideal for intimate garden get-togethers with loved ones to celebrate milestone birthdays, anniversaries and nuptials.`,
        maxGuests: 10,
        baseNightlyRate: '8000.00',
        bedType: 'queen' as const,
        viewType: 'garden' as const,
        features: [
          'Sleeps 10 people',
          'Manor House + The Barn',
          'Self-catering option',
          'Well-equipped kitchen',
          'Braai facilities',
          'Swimming pool access',
          'The Littlest Library',
          'Manicured gardens',
          'Ideal for weddings and celebrations',
          'Vine-covered lanes',
        ],
        amenities: ['Full Kitchen', 'Braai (BBQ)', 'Pool', 'Library', 'Garden Venue', 'Event Space'],
        isActive: true,
        sortOrder: 5,
      },
    ];

    const insertedRooms = await db.insert(rooms).values(roomsData).returning();
    console.log(`✓ Inserted ${insertedRooms.length} rooms`);

    // Seed Room Images
    console.log('Seeding room images...');
    const roomImagesData = [
      // Chenin Room
      { roomId: insertedRooms[0].id, url: '/images/rooms/chenin-1.jpg', altText: 'Chenin Room - Four-poster bed', sortOrder: 1 },
      { roomId: insertedRooms[0].id, url: '/images/rooms/chenin-2.jpg', altText: 'Chenin Room - Copper bathtub', sortOrder: 2 },
      { roomId: insertedRooms[0].id, url: '/images/rooms/chenin-3.jpg', altText: 'Chenin Room - Private patio', sortOrder: 3 },
      { roomId: insertedRooms[0].id, url: '/images/rooms/chenin-4.jpg', altText: 'Chenin Room - Garden views', sortOrder: 4 },
      
      // Grenache Room
      { roomId: insertedRooms[1].id, url: '/images/rooms/grenache-1.jpg', altText: 'Grenache Room - Pool access', sortOrder: 1 },
      { roomId: insertedRooms[1].id, url: '/images/rooms/grenache-2.jpg', altText: 'Grenache Room - Bedroom', sortOrder: 2 },
      { roomId: insertedRooms[1].id, url: '/images/rooms/grenache-3.jpg', altText: 'Grenache Room - Bathroom', sortOrder: 3 },
      
      // Syrah Room
      { roomId: insertedRooms[2].id, url: '/images/rooms/syrah-1.jpg', altText: 'Syrah Room - Four-poster bed', sortOrder: 1 },
      { roomId: insertedRooms[2].id, url: '/images/rooms/syrah-2.jpg', altText: 'Syrah Room - Pool terrace', sortOrder: 2 },
      { roomId: insertedRooms[2].id, url: '/images/rooms/syrah-3.jpg', altText: 'Syrah Room - Mountain views', sortOrder: 3 },
      
      // Viognier Room
      { roomId: insertedRooms[3].id, url: '/images/rooms/viognier-1.jpg', altText: 'Viognier Room - Interior', sortOrder: 1 },
      { roomId: insertedRooms[3].id, url: '/images/rooms/viognier-2.jpg', altText: 'Viognier Room - Pool access', sortOrder: 2 },
      
      // Manor House
      { roomId: insertedRooms[4].id, url: '/images/rooms/manor-house-1.jpg', altText: 'Manor House - Exterior', sortOrder: 1 },
      { roomId: insertedRooms[4].id, url: '/images/rooms/manor-house-2.jpg', altText: 'Manor House - Gardens', sortOrder: 2 },
      { roomId: insertedRooms[4].id, url: '/images/rooms/manor-house-3.jpg', altText: 'Manor House - Interior', sortOrder: 3 },
    ];

    await db.insert(roomImages).values(roomImagesData);
    console.log(`✓ Inserted ${roomImagesData.length} room images`);

    // Seed Activities
    console.log('Seeding activities...');
    const activitiesData = [
      {
        slug: 'cape-peninsula',
        name: 'Cape Peninsula Tour',
        shortDescription: "Journey along the the rugged coastlines of the Cape Peninsula. Explore the Cape Point Nature Reserve, drive through the world famous Chapman's Peak and meet the penguins at Boulders Beach!",
        longDescription: "Journey along the the rugged coastlines of the Cape Peninsula. Explore the Cape Point Nature Reserve, drive through the world famous Chapman's Peak and meet the penguins at Boulders Beach!",
        category: 'Cape Town',
        onProperty: false,
        imageUrl: '/images/activities/cape-peninsula.jpg',
        sortOrder: 1,
        isActive: true,
      },
      {
        slug: 'ebike-safari',
        name: 'E-Bike Safari Tour',
        shortDescription: 'Experience an E-bike Safari Tour near Cape Town and visit the West Coast National Park. With a silent approach, you can expect to see zebras, buffalo, giraffes, gemsboks and even Rhinos!',
        longDescription: 'Experience an E-bike Safari Tour near Cape Town and visit the West Coast National Park. With a silent approach, you can expect to see zebras, buffalo, giraffes, gemsboks and even Rhinos!',
        category: 'Wildlife',
        onProperty: false,
        imageUrl: '/images/activities/ebike-safari.jpg',
        sortOrder: 2,
        isActive: true,
      },
      {
        slug: 'cape-town-safari',
        name: 'Cape Town Safari',
        shortDescription: "Experience Africa's wildest safari tour near Cape Town. Let your ranger show you the famous Big Five and cheetah sanctuary.",
        longDescription: "Experience Africa's wildest safari tour near Cape Town. Let your ranger show you the famous Big Five and cheetah sanctuary.",
        category: 'Wildlife',
        onProperty: false,
        imageUrl: '/images/activities/safari.jpg',
        sortOrder: 3,
        isActive: true,
      },
      {
        slug: 'shark-cage-diving',
        name: 'Shark Cage Diving',
        shortDescription: 'Get up close and personal to the Great White Shark or enjoy the experience from the deck of the boat operating from Gaansbaai Harbour.',
        longDescription: 'Get up close and personal to the Great White Shark or enjoy the experience from the deck of the boat operating from Gaansbaai Harbour.',
        category: 'Adventure',
        onProperty: false,
        imageUrl: '/images/activities/shark-diving.jpg',
        sortOrder: 4,
        isActive: true,
      },
      {
        slug: 'city-day-tour',
        name: 'Cape Town City Day Tour',
        shortDescription: 'Join us for an orientation tour of the Mother City as we venture the streets rich in history.',
        longDescription: 'Join us for an orientation tour of the Mother City as we venture the streets rich in history.',
        category: 'Cape Town',
        onProperty: false,
        imageUrl: '/images/activities/city-tour.jpg',
        sortOrder: 5,
        isActive: true,
      },
      {
        slug: 'electric-bike-city',
        name: 'Electric Bike City Tour',
        shortDescription: 'Discover the Mother City on Electric Bikes with a registered tour guide.',
        longDescription: 'Discover the Mother City on Electric Bikes with a registered tour guide.',
        category: 'Cape Town',
        onProperty: false,
        imageUrl: '/images/activities/bike-tour.jpg',
        sortOrder: 6,
        isActive: true,
      },
      {
        slug: 'cooking-class',
        name: 'Cooking Class in Bo-kaap',
        shortDescription: "Learn how to mix Masala and make Roti's, Samoosa's, Dhaaltjies and Chicken Curry from scratch! A fully immersive social and cultural experience.",
        longDescription: "Learn how to mix Masala and make Roti's, Samoosa's, Dhaaltjies and Chicken Curry from scratch! A fully immersive social and cultural experience.",
        category: 'Cultural',
        onProperty: false,
        imageUrl: '/images/activities/cooking-class.jpg',
        sortOrder: 7,
        isActive: true,
      },
      {
        slug: 'peninsula-penguins',
        name: 'Cape Peninsula and Penguin Colony',
        shortDescription: "Travel along the spectacular coastline of the Peninsula and visit the Penguins at Boulder Beach, Cape Point and the world-renowned Chapman's Peak!",
        longDescription: "Travel along the spectacular coastline of the Peninsula and visit the Penguins at Boulder Beach, Cape Point and the world-renowned Chapman's Peak!",
        category: 'Cape Town',
        onProperty: false,
        imageUrl: '/images/activities/penguins.jpg',
        sortOrder: 8,
        isActive: true,
      },
      {
        slug: 'marine-eco-tour',
        name: 'Marine Eco Tour',
        shortDescription: 'Enjoy a boat based Marine Eco Tour from the V&A Waterfront. Encapsulated in this prolific marine eco system in Table Bay, Cape Town has numerous different species which include penguins, seals, dolphins, sunfish, whales and pelagic bird life that call this eco system home.',
        longDescription: 'Enjoy a boat based Marine Eco Tour from the V&A Waterfront. Encapsulated in this prolific marine eco system in Table Bay, Cape Town has numerous different species which include penguins, seals, dolphins, sunfish, whales and pelagic bird life that call this eco system home.',
        category: 'Wildlife',
        onProperty: false,
        imageUrl: '/images/activities/marine-tour.jpg',
        sortOrder: 9,
        isActive: true,
      },
      {
        slug: 'winelands',
        name: 'Explore the Winelands',
        shortDescription: 'Enjoy three wine tastings, cheese assortments and cellar visits in Franschhoek, Paarl and Stellenbosch plus a tour of the infamous "Wine Tram".',
        longDescription: 'Enjoy three wine tastings, cheese assortments and cellar visits in Franschhoek, Paarl and Stellenbosch plus a tour of the infamous "Wine Tram".',
        category: 'Wine',
        onProperty: false,
        imageUrl: '/images/activities/winelands.jpg',
        sortOrder: 10,
        isActive: true,
      },
      {
        slug: 'whale-route',
        name: 'Whale Route Tour',
        shortDescription: 'Enjoy a scenic costal drive and experience the majestic beauty of the Southern Right Whale basking in the warm waters off the Hermanus coastline.',
        longDescription: 'Enjoy a scenic costal drive and experience the majestic beauty of the Southern Right Whale basking in the warm waters off the Hermanus coastline.',
        category: 'Wildlife',
        onProperty: false,
        imageUrl: '/images/activities/whales.jpg',
        sortOrder: 11,
        isActive: true,
      },
      {
        slug: 'kruger-safari',
        name: 'Kruger Park 3 Days Safari',
        shortDescription: "Experience the splendour of the Kruger National Park and it's surrounds with an unforgettable bush walk and game drive.",
        longDescription: "Experience the splendour of the Kruger National Park and it's surrounds with an unforgettable bush walk and game drive.",
        category: 'Wildlife',
        onProperty: false,
        imageUrl: '/images/activities/kruger.jpg',
        sortOrder: 12,
        isActive: true,
      },
    ];

    await db.insert(activities).values(activitiesData);
    console.log(`✓ Inserted ${activitiesData.length} activities`);

    // Seed Favourites
    console.log('Seeding favourites...');
    const favouritesData = [
      // In the Valley
      {
        slug: 'wine-kollective',
        title: 'The Wine Kollective',
        description: 'Call Anton for a private Chenin and Shiraz wine tasting at his quaint boutique wine shop, The Wine Kollective in Riebeek Kasteel.',
        category: 'in-valley' as const,
        location: 'Riebeek Kasteel',
        sortOrder: 1,
        isActive: true,
      },
      {
        slug: 'nico-rens-massage',
        title: 'Massage with Nico Rens',
        description: 'Book a deep tissue massage with therapist, Nico Rens in his studio in main road Riebeek West, walking distance from Merindol Manor.',
        category: 'in-valley' as const,
        location: 'Riebeek West (walking distance)',
        sortOrder: 2,
        isActive: true,
      },
      {
        slug: 'marras-restaurant',
        title: 'Marras Restaurant',
        description: "And since we are walking… a mere 200 metres from Merindol is the vibey Marras restaurant where the owner Martin 'Marras' Lambrechts greets you at the gate for a glass of wine. Try their delicious pizzas before you amble back to Merindol to relax next to the pool.",
        category: 'in-valley' as const,
        location: '200m from Merindol Manor',
        sortOrder: 3,
        isActive: true,
      },
      {
        slug: 'royal-hotel',
        title: 'Royal Hotel Bar',
        description: 'Order a craft gin & tonic in the colourful bar of the Royal Hotel in Riebeek Kasteel, and sit on the wide stoep in the shade, watching the town go by.',
        category: 'in-valley' as const,
        location: 'Riebeek Kasteel',
        sortOrder: 4,
        isActive: true,
      },
      {
        slug: 'delico-butchery',
        title: 'Delico Butchery',
        description: 'Drive about 8 minutes down the farm roads to the heart of Delico, a traditional family butchery, on the De La Fontaine farm, buy farm fresh biltong, beef fillet or lamb chops and have your own delicious braai at Merindol as the sun sets.',
        category: 'in-valley' as const,
        location: 'De La Fontaine Farm (8 min drive)',
        sortOrder: 5,
        isActive: true,
      },
      {
        slug: 'bouchon-rouge',
        title: 'Bouchon Rouge',
        description: "In need of a lazy afternoon lunch? Book a table at the French-inspired Bouchon Rouge where Chef Julien will come over for a chat. The oysters are fresh from Saldana Bay on the West Coast while the mussel pot and the steak tartare are firm favourites of Vince!",
        category: 'in-valley' as const,
        location: 'Riebeek Valley',
        sortOrder: 6,
        isActive: true,
      },
      {
        slug: 'riebeek-art-gallery',
        title: 'Riebeek Art Gallery',
        description: 'After your relaxed lunch, walk over to the Riebeek Art Gallery where you can explore the latest contemporary art from both local and well-known South African artists.',
        category: 'in-valley' as const,
        location: 'Riebeek Valley',
        sortOrder: 7,
        isActive: true,
      },
      {
        slug: 'wine-tours-shawn',
        title: 'Customised Wine Tours with Shawn Hewitt',
        description: "Shawn Hewitt, local tour operator knows the valley like no one else. Give him a ring on 082 528 6785 and ask him to book you a customised wine tour in the surrounding area. The Swartland winemakers include award-winning winemaker, Adie Badenhorst and unexplored gems such Pieter du Toit's Knolfontein Wines.",
        category: 'in-valley' as const,
        contact: '082 528 6785',
        location: 'Swartland Region',
        sortOrder: 8,
        isActive: true,
      },
      {
        slug: 'mtb-routes',
        title: 'MTB/Gravel Bike Routes',
        description: 'Ask Vince for the best route to follow with your MTB or Gravel bike to discover the farm roads of the Swartland.',
        category: 'in-valley' as const,
        location: 'Swartland farm roads',
        sortOrder: 9,
        isActive: true,
      },
      
      // A Little Bit Further
      {
        slug: 'saronsberg-wine',
        title: 'Saronsberg Wine Farm, Tulbagh',
        description: 'Take the 20 min scenic drive to spectacular Saronsberg Wine Farm in Tulbagh for a wine tasting, complemented with a cheese board, followed by a stop at Tulbagh Nursery to admire their rose collections.',
        category: 'further-away' as const,
        location: 'Tulbagh (20 min drive)',
        sortOrder: 10,
        isActive: true,
      },
      {
        slug: 'adene-flowers',
        title: 'Adene Flowers, Wolseley',
        description: 'A 30-min drive takes you to Adene Flowers, a working farm near Wolseley, where you can pick your own beautiful bunch of flowers on their selected open days.',
        category: 'further-away' as const,
        location: 'Wolseley (30 min drive)',
        sortOrder: 11,
        isActive: true,
      },
      {
        slug: 'west-coast-park',
        title: 'West Coast National Park & Paternoster',
        description: 'A one hour drive takes you to the Westcoast National Park to admire the Lagoon and enjoy a lunch at the beachfront Leeto restaurant in Paternoster.',
        category: 'further-away' as const,
        location: 'West Coast (1 hour drive)',
        sortOrder: 12,
        isActive: true,
      },
      {
        slug: 'franschhoek',
        title: 'Franschhoek - La Petite Ferme',
        description: 'Another hour drive, this time in the opposite direction takes you to the historical town of Franschhoek, where you can enjoy a lazy lunch on the rolling lawns of La Petite Ferme.',
        category: 'further-away' as const,
        location: 'Franschhoek (1 hour drive)',
        sortOrder: 13,
        isActive: true,
      },
      {
        slug: 'matroosberg',
        title: 'Matroosberg (Winter)',
        description: 'In winter time – July to August – drive towards Ceres to visit the cold town of Ceres and explore the snowy Matroosberg.',
        category: 'further-away' as const,
        location: 'Ceres (seasonal - July/August)',
        sortOrder: 14,
        isActive: true,
      },
    ];

    await db.insert(favourites).values(favouritesData);
    console.log(`✓ Inserted ${favouritesData.length} favourites`);

    // Seed Sample Testimonials
    console.log('Seeding testimonials...');
    const testimonialsData = [
      {
        source: 'Tripadvisor',
        guestName: 'Sarah M.',
        rating: 5,
        excerpt: 'An absolute gem in the heart of wine country! The Chenin Room was stunning, and the copper bathtub was the highlight of our stay. Vince and his team made us feel so welcome.',
        reviewDate: '2024-01-15',
        isActive: true,
        isFeatured: true,
        sortOrder: 1,
      },
      {
        source: 'Booking.com',
        guestName: 'John & Emma',
        rating: 5,
        excerpt: 'Perfect romantic getaway. The attention to detail is incredible, from the four-poster beds to the beautiful gardens. We loved exploring Vince\'s recommendations in the valley.',
        reviewDate: '2024-02-20',
        isActive: true,
        isFeatured: true,
        sortOrder: 2,
      },
      {
        source: 'Google Reviews',
        guestName: 'David K.',
        rating: 5,
        excerpt: 'Merindol Manor exceeded all expectations. The property is beautifully maintained, the rooms are luxurious, and the location is perfect for wine tours. Highly recommended!',
        reviewDate: '2024-03-10',
        isActive: true,
        isFeatured: true,
        sortOrder: 3,
      },
    ];

    await db.insert(testimonials).values(testimonialsData);
    console.log(`✓ Inserted ${testimonialsData.length} testimonials`);

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

seed()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
```

---

## Running the Seed Script

```bash
# Run seed script
npm run db:seed
```

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Implementation
