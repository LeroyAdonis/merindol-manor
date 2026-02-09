// MERINDOL MANOR - Ready-to-use TypeScript Data Structures for Next.js

// ============================================
// TYPE DEFINITIONS
// ============================================

export interface Room {
  id: string;
  name: string;
  size: string;
  description: string;
  fullDescription: string;
  features: string[];
  amenities: string[];
  images: string[];
  bookingUrl?: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  image: string;
  category?: string;
}

export interface Favourite {
  id: string;
  title: string;
  description: string;
  category: 'in-valley' | 'further-away';
  contact?: string;
  location?: string;
}

export interface ContactInfo {
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
    note: string;
  };
  phone: string;
  email: string;
  social: {
    instagram?: string;
    facebook?: string;
    tripadvisor?: string;
  };
}

export interface NavigationItem {
  label: string;
  href: string;
  external?: boolean;
}

// ============================================
// NAVIGATION DATA
// ============================================

export const navigation: NavigationItem[] = [
  { label: 'HOME', href: '/' },
  { label: 'ACCOMMODATION', href: '/accommodation' },
  { label: 'ACTIVITIES', href: '/activities' },
  { label: "VINCE'S FAVOURITES", href: '/vinces-favourites' },
  { label: 'CONTACT US', href: '/contact' },
  { label: 'RESERVATION', href: 'https://book.nightsbridge.com/22916', external: true },
];

// ============================================
// ROOMS DATA
// ============================================

export const rooms: Room[] = [
  {
    id: 'chenin',
    name: 'Chenin Room',
    size: '48m²',
    description: 'The elegant Chenin Room is a spacious bedroom with its own private patio that leads on to the manicured gardens of the Manor with views towards the majestical Saronsberg mountains.',
    fullDescription: `The elegant Chenin Room is a spacious 48m² bedroom with its own private patio that leads on to the manicured gardens of the Manor with views towards the majestical Saronsberg mountains. The Groot Winterhoek mountains is snowcapped in winter and will greet you as you peep through the wooden sash windows.

The room has a four-poster canopy queen-size bed dressed with fresh white cotton linen, a TV, bar fridge, safe, hairdryer and an espresso machine for that early morning cappuccino while seeing the sun rise from your own patio. The over-sized bathroom with its notable free standing copper bathtub makes the Chenin Room everyone's darling.`,
    features: [
      'Four-poster canopy queen-size bed',
      'Private patio with garden views',
      'Mountain views (Saronsberg & Groot Winterhoek)',
      'Over-sized bathroom',
      'Free-standing copper bathtub',
      'Fresh white cotton linen',
    ],
    amenities: ['TV', 'Bar Fridge', 'Safe', 'Hairdryer', 'Espresso Machine'],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
    ],
    bookingUrl: 'https://book.nightsbridge.com/22916',
  },
  {
    id: 'grenache',
    name: 'Grenache Room',
    size: '31m²',
    description: 'The smart Grenache Room is a large en-suite bedroom that leads out to the sparkling swimming pool and the terrace with views of green olive groves and the Kasteelberg Mountain.',
    fullDescription: `The smart Grenache Room is a large 31m² en-suite bedroom that leads out to the sparkling swimming pool and the terrace. The patio overlooks the green olive groves and provides an impressive view of the Kasteelberg Mountain that hugs the town of Riebeek West.

The room has a four-poster canopy queen-size bed with crisp cotton linen, an antique bath and large shower. A TV, fridge, safe, hairdryer and espresso machine makes this room a popular choice for sun lovers.`,
    features: [
      'Four-poster canopy queen-size bed',
      'Direct access to swimming pool',
      'Olive grove views',
      'Kasteelberg Mountain views',
      'Antique bath and large shower',
      'Crisp cotton linen',
    ],
    amenities: ['TV', 'Fridge', 'Safe', 'Hairdryer', 'Espresso Machine'],
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=1200&auto=format&fit=crop',
    ],
    bookingUrl: 'https://book.nightsbridge.com/22916',
  },
  {
    id: 'syrah',
    name: 'Syrah Room',
    size: '28m²',
    description: 'The spacious Syrah room features views of the majestic Kasteelberg Mountain and direct access to the salt-water pool and terrace.',
    fullDescription: `The spacious Syrah room consists of a 28m² en-suite bedroom with a view of the majestic Kasteelberg Mountain and direct access to the salt-water pool and the terrace under the patio. Pull up your sun lounger and enjoy the smell of lavender in the late afternoons, with a local Chenin wine in hand.

Syrah has a four-poster canopy queen-size bed with fresh cotton linen, an antique bath and large shower. A TV, fridge, safe, hairdryer, espresso machine complements the room.`,
    features: [
      'Four-poster canopy queen-size bed',
      'Direct access to salt-water pool',
      'Kasteelberg Mountain views',
      'Lavender garden',
      'Antique bath and large shower',
      'Fresh cotton linen',
    ],
    amenities: ['TV', 'Fridge', 'Safe', 'Hairdryer', 'Espresso Machine'],
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop',
    ],
    bookingUrl: 'https://book.nightsbridge.com/22916',
  },
  {
    id: 'viognier',
    name: 'Viognier Room',
    size: '24m²',
    description: 'The classic Viognier Room focuses on the impressive Kasteelberg Mountain views through olive trees, with direct access to the swimming pool.',
    fullDescription: `The classic Viognier Room is a 24m² en suite bedroom which focuses on the impressive Kasteelberg Mountain that peeps through the olive trees, flanking the back of the homestead's gardens.

Viognier has direct access to the sparkling swimming pool and the terrace under the patio where you can enjoy the stunning mountain views with your late afternoon tea.

The room has a four-poster canopy queen-size bed with white cotton linen and a large shower. A TV, fridge, safe, hairdryer and espresso machine awaits our guests who are a few steps away from the Littlest Library, welcoming all book lovers.`,
    features: [
      'Four-poster canopy queen-size bed',
      'Direct pool access',
      'Mountain views through olive trees',
      'Near "The Littlest Library"',
      'Large shower',
      'White cotton linen',
    ],
    amenities: ['TV', 'Fridge', 'Safe', 'Hairdryer', 'Espresso Machine'],
    images: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
    ],
    bookingUrl: 'https://book.nightsbridge.com/22916',
  },
  {
    id: 'manor-house',
    name: 'The Manor House',
    size: 'Sleeps 10',
    description: 'Book the entire Manor House and The Barn for a family getaway, team retreat, or special celebration. Perfect for weddings and milestone events.',
    fullDescription: `Thinking of a family getaway, a small team conference or a weekend away to re-connect with old friends? Book the entire Manor House and The Barn – which together sleeps ten people – for a two-day retreat and choose the self-catering option. Connect over a braai, lounge next to the pool with cocktails, meet in the Littlest Library for pre-drinks and then cook and laugh together in the well-equipped kitchen – the full Manor House can be yours.

Or consider treating your bridal party to a weekend away before your country wedding in the Riebeek Valley. Merindol Manor is also ideal for weddings and small celebrations – the manicured gardens and vine-covered lanes are ideal for intimate garden get-togethers with loved ones to celebrate milestone birthdays, anniversaries and nuptials.`,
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
    amenities: [
      'Full Kitchen',
      'Braai (BBQ)',
      'Pool',
      'Library',
      'Garden Venue',
      'Event Space',
    ],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2400&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1200&auto=format&fit=crop',
    ],
    bookingUrl: 'https://book.nightsbridge.com/22916',
  },
];

// ============================================
// ACTIVITIES DATA
// ============================================

export const activities: Activity[] = [
  {
    id: 'cape-peninsula',
    title: 'Cape Peninsula Tour',
    description:
      "Journey along the the rugged coastlines of the Cape Peninsula. Explore the Cape Point Nature Reserve, drive through the world famous Chapman's Peak and meet the penguins at Boulders Beach!",
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop',
    category: 'Cape Town',
  },
  {
    id: 'ebike-safari',
    title: 'E-Bike Safari Tour',
    description:
      'Experience an E-bike Safari Tour near Cape Town and visit the West Coast National Park. With a silent approach, you can expect to see zebras, buffalo, giraffes, gemsboks and even Rhinos!',
    image: 'https://images.unsplash.com/photo-1501554728187-ce583db33af7?q=80&w=1200&auto=format&fit=crop',
    category: 'Wildlife',
  },
  {
    id: 'cape-town-safari',
    title: 'Cape Town Safari',
    description:
      "Experience Africa's wildest safari tour near Cape Town. Let your ranger show you the famous Big Five and cheetah sanctuary.",
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1200&auto=format&fit=crop',
    category: 'Wildlife',
  },
  {
    id: 'shark-cage-diving',
    title: 'Shark Cage Diving',
    description:
      'Get up close and personal to the Great White Shark or enjoy the experience from the deck of the boat operating from Gaansbaai Harbour.',
    image: 'https://images.unsplash.com/photo-1560275619-4662e36fa65c?q=80&w=1200&auto=format&fit=crop',
    category: 'Adventure',
  },
  {
    id: 'city-day-tour',
    title: 'Cape Town City Day Tour',
    description:
      'Join us for an orientation tour of the Mother City as we venture the streets rich in history.',
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?q=80&w=1200&auto=format&fit=crop',
    category: 'Cape Town',
  },
  {
    id: 'electric-bike-city',
    title: 'Electric Bike City Tour',
    description:
      'Discover the Mother City on Electric Bikes with a registered tour guide.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1200&auto=format&fit=crop',
    category: 'Cape Town',
  },
  {
    id: 'cooking-class',
    title: 'Cooking Class in Bo-kaap',
    description:
      "Learn how to mix Masala and make Roti's, Samoosa's, Dhaaltjies and Chicken Curry from scratch! A fully immersive social and cultural experience.",
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=1200&auto=format&fit=crop',
    category: 'Cultural',
  },
  {
    id: 'peninsula-penguins',
    title: 'Cape Peninsula and Penguin Colony',
    description:
      "Travel along the spectacular coastline of the Peninsula and visit the Penguins at Boulder Beach, Cape Point and the world-renowned Chapman's Peak!",
    image: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?q=80&w=1200&auto=format&fit=crop',
    category: 'Cape Town',
  },
  {
    id: 'marine-eco-tour',
    title: 'Marine Eco Tour',
    description:
      'Enjoy a boat based Marine Eco Tour from the V&A Waterfront. Encapsulated in this prolific marine eco system in Table Bay, Cape Town has numerous different species which include penguins, seals, dolphins, sunfish, whales and pelagic bird life that call this eco system home.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1200&auto=format&fit=crop',
    category: 'Wildlife',
  },
  {
    id: 'winelands',
    title: 'Explore the Winelands',
    description:
      'Enjoy three wine tastings, cheese assortments and cellar visits in Franschhoek, Paarl and Stellenbosch plus a tour of the infamous "Wine Tram".',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop',
    category: 'Wine',
  },
  {
    id: 'whale-route',
    title: 'Whale Route Tour',
    description:
      'Enjoy a scenic costal drive and experience the majestic beauty of the Southern Right Whale basking in the warm waters off the Hermanus coastline.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1200&auto=format&fit=crop',
    category: 'Wildlife',
  },
  {
    id: 'kruger-safari',
    title: 'Kruger Park 3 Days Safari',
    description:
      "Experience the splendour of the Kruger National Park and it's surrounds with an unforgettable bush walk and game drive.",
    image: 'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?q=80&w=1200&auto=format&fit=crop',
    category: 'Wildlife',
  },
];

// ============================================
// VINCE'S FAVOURITES DATA
// ============================================

export const favourites: Favourite[] = [
  // In the Valley
  {
    id: 'wine-kollective',
    title: 'The Wine Kollective',
    description:
      'Call Anton for a private Chenin and Shiraz wine tasting at his quaint boutique wine shop, The Wine Kollective in Riebeek Kasteel.',
    category: 'in-valley',
    location: 'Riebeek Kasteel',
  },
  {
    id: 'nico-rens-massage',
    title: 'Massage with Nico Rens',
    description:
      'Book a deep tissue massage with therapist, Nico Rens in his studio in main road Riebeek West, walking distance from Merindol Manor.',
    category: 'in-valley',
    location: 'Riebeek West (walking distance)',
  },
  {
    id: 'marras-restaurant',
    title: 'Marras Restaurant',
    description:
      "And since we are walking… a mere 200 metres from Merindol is the vibey Marras restaurant where the owner Martin 'Marras' Lambrechts greets you at the gate for a glass of wine. Try their delicious pizzas before you amble back to Merindol to relax next to the pool.",
    category: 'in-valley',
    location: '200m from Merindol Manor',
  },
  {
    id: 'royal-hotel',
    title: 'Royal Hotel Bar',
    description:
      'Order a craft gin & tonic in the colourful bar of the Royal Hotel in Riebeek Kasteel, and sit on the wide stoep in the shade, watching the town go by.',
    category: 'in-valley',
    location: 'Riebeek Kasteel',
  },
  {
    id: 'delico-butchery',
    title: 'Delico Butchery',
    description:
      'Drive about 8 minutes down the farm roads to the heart of Delico, a traditional family butchery, on the De La Fontaine farm, buy farm fresh biltong, beef fillet or lamb chops and have your own delicious braai at Merindol as the sun sets.',
    category: 'in-valley',
    location: 'De La Fontaine Farm (8 min drive)',
  },
  {
    id: 'bouchon-rouge',
    title: 'Bouchon Rouge',
    description:
      "In need of a lazy afternoon lunch? Book a table at the French-inspired Bouchon Rouge where Chef Julien will come over for a chat. The oysters are fresh from Saldana Bay on the West Coast while the mussel pot and the steak tartare are firm favourites of Vince!",
    category: 'in-valley',
    location: 'Riebeek Valley',
  },
  {
    id: 'riebeek-art-gallery',
    title: 'Riebeek Art Gallery',
    description:
      'After your relaxed lunch, walk over to the Riebeek Art Gallery where you can explore the latest contemporary art from both local and well-known South African artists.',
    category: 'in-valley',
    location: 'Riebeek Valley',
  },
  {
    id: 'wine-tours-shawn',
    title: 'Customised Wine Tours with Shawn Hewitt',
    description:
      "Shawn Hewitt, local tour operator knows the valley like no one else. Give him a ring on 082 528 6785 and ask him to book you a customised wine tour in the surrounding area. The Swartland winemakers include award-winning winemaker, Adie Badenhorst and unexplored gems such Pieter du Toit's Knolfontein Wines.",
    category: 'in-valley',
    contact: '082 528 6785',
    location: 'Swartland Region',
  },
  {
    id: 'mtb-routes',
    title: 'MTB/Gravel Bike Routes',
    description:
      'Ask Vince for the best route to follow with your MTB or Gravel bike to discover the farm roads of the Swartland.',
    category: 'in-valley',
    location: 'Swartland farm roads',
  },

  // A Little Bit Further
  {
    id: 'saronsberg-wine',
    title: 'Saronsberg Wine Farm, Tulbagh',
    description:
      'Take the 20 min scenic drive to spectacular Saronsberg Wine Farm in Tulbagh for a wine tasting, complemented with a cheese board, followed by a stop at Tulbagh Nursery to admire their rose collections.',
    category: 'further-away',
    location: 'Tulbagh (20 min drive)',
  },
  {
    id: 'adene-flowers',
    title: 'Adene Flowers, Wolseley',
    description:
      'A 30-min drive takes you to Adene Flowers, a working farm near Wolseley, where you can pick your own beautiful bunch of flowers on their selected open days.',
    category: 'further-away',
    location: 'Wolseley (30 min drive)',
  },
  {
    id: 'west-coast-park',
    title: 'West Coast National Park & Paternoster',
    description:
      'A one hour drive takes you to the Westcoast National Park to admire the Lagoon and enjoy a lunch at the beachfront Leeto restaurant in Paternoster.',
    category: 'further-away',
    location: 'West Coast (1 hour drive)',
  },
  {
    id: 'franschhoek',
    title: 'Franschhoek - La Petite Ferme',
    description:
      'Another hour drive, this time in the opposite direction takes you to the historical town of Franschhoek, where you can enjoy a lazy lunch on the rolling lawns of La Petite Ferme.',
    category: 'further-away',
    location: 'Franschhoek (1 hour drive)',
  },
  {
    id: 'matroosberg',
    title: 'Matroosberg (Winter)',
    description:
      'In winter time – July to August – drive towards Ceres to visit the cold town of Ceres and explore the snowy Matroosberg.',
    category: 'further-away',
    location: 'Ceres (seasonal - July/August)',
  },
];

// ============================================
// CONTACT INFORMATION
// ============================================

export const contactInfo: ContactInfo = {
  address: {
    street: '40 Church Street',
    city: 'Riebeek West',
    province: 'Western Cape',
    postalCode: '7306',
    country: 'South Africa',
    note: 'Main entrance of the property and the parking is situated on Merindal Street.',
  },
  phone: '+27 81 763 0798',
  email: 'info@merindolmanor.com',
  social: {
    instagram: 'https://www.instagram.com/merindolmanor', // Update with actual URL
    facebook: 'https://www.facebook.com/merindolmanor', // Update with actual URL
    tripadvisor: 'https://www.tripadvisor.com/merindolmanor', // Update with actual URL
  },
};

// ============================================
// SITE METADATA
// ============================================

export const siteMetadata = {
  title: 'Merindol Manor - Luxury Boutique Hotel',
  description:
    'Experience luxury accommodation in Riebeek West, Western Cape. Four-poster beds, mountain views, and personalized service at Merindol Manor.',
  keywords: [
    'boutique hotel',
    'luxury accommodation',
    'Riebeek West',
    'Western Cape',
    'South Africa',
    'wine valley',
    'romantic getaway',
    'wedding venue',
  ],
  url: 'https://merindolmanor.com',
  logo: '/images/logo.png',
  bookingUrl: 'https://book.nightsbridge.com/22916',
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

export const getRoomById = (id: string): Room | undefined => {
  return rooms.find((room) => room.id === id);
};

export const getActivityById = (id: string): Activity | undefined => {
  return activities.find((activity) => activity.id === id);
};

export const getFavouritesByCategory = (
  category: 'in-valley' | 'further-away'
): Favourite[] => {
  return favourites.filter((fav) => fav.category === category);
};

export const getActivitiesByCategory = (category: string): Activity[] => {
  return activities.filter((activity) => activity.category === category);
};
