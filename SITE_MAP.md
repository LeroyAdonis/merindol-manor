# Merindol Manor - Site Map

Complete list of all pages and routes in the application.

## Public Pages

### Main Navigation

| Page | URL | Description |
|------|-----|-------------|
| **Homepage** | `/` | Full-height hero, featured rooms, activities, testimonials, CTA |
| **Accommodation** | `/accommodation` | Listing of all 5 rooms with cards |
| **Activities** | `/activities` | All 12 activities with category grouping |
| **Vince's Favourites** | `/vinces-favourites` | Local recommendations in two sections |
| **Contact** | `/contact` | Contact form and information |

### Dynamic Routes

| Page Type | URL Pattern | Examples |
|-----------|-------------|----------|
| **Room Details** | `/accommodation/[slug]` | `/accommodation/chenin`<br>`/accommodation/grenache`<br>`/accommodation/syrah`<br>`/accommodation/viognier`<br>`/accommodation/manor-house` |

### Utility Pages

| Page | URL | Description |
|------|-----|-------------|
| **404 Not Found** | `*` (any invalid URL) | Custom 404 page with link back home |
| **Loading** | Various | Loading state component |

## Admin Area (Protected)

| Page | URL | Description | Auth Required |
|------|-----|-------------|---------------|
| **Admin Login** | `/admin/login` | Email/password login form | No |
| **Admin Dashboard** | `/admin/dashboard` | Stats, quick actions, recent activity | Yes |

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| **Better Auth** | `/api/auth/[...all]` | GET, POST | Authentication endpoints |

## External Links

| Link | Description |
|------|-------------|
| `https://book.nightsbridge.com/22916` | External booking system (Nightsbridge) |

---

## Page Details

### 1. Homepage (`/`)

**Sections:**
- Hero section (full height)
- Featured Rooms (4 room cards)
- Activities Preview (3 activity cards)
- Testimonials (3 testimonial cards)
- CTA Section (booking call-to-action)

**CTAs:**
- "Book Your Stay" → External booking
- "Explore Rooms" → `/accommodation`
- "View All Accommodation" → `/accommodation`
- "Explore All Activities" → `/activities`
- "Book Now" → External booking
- "Contact Us" → `/contact`

---

### 2. Accommodation Listing (`/accommodation`)

**Content:**
- Hero section
- Grid of 5 room cards
- Info section about rooms

**Room Cards:**
1. Chenin Room (48m²)
2. Grenache Room (31m²)
3. Syrah Room (28m²)
4. Viognier Room (24m²)
5. Manor House (Sleeps 10)

**CTAs per card:**
- "View Details" → `/accommodation/[slug]`
- "Book Now" → External booking

---

### 3. Room Detail Pages (`/accommodation/[slug]`)

**Dynamic Routes:**
- `/accommodation/chenin`
- `/accommodation/grenache`
- `/accommodation/syrah`
- `/accommodation/viognier`
- `/accommodation/manor-house`

**Content:**
- Hero image with room name
- Full description
- Room features list
- Amenities badges
- Image gallery (2-4 images per room)
- Sticky booking sidebar

**CTAs:**
- "Book Now" → External booking
- "Enquire" → `/contact`
- "Back to All Rooms" → `/accommodation`

---

### 4. Activities Page (`/activities`)

**Content:**
- Hero section
- All 12 activities in grid
- Category overview

**Activities by Category:**
- **Cape Town** (4): Peninsula Tour, City Day Tour, Electric Bike Tour, Peninsula & Penguins
- **Wildlife** (5): E-Bike Safari, Cape Town Safari, Marine Eco Tour, Whale Route, Kruger Safari
- **Adventure** (1): Shark Cage Diving
- **Cultural** (1): Cooking Class
- **Wine** (1): Explore the Winelands

---

### 5. Vince's Favourites (`/vinces-favourites`)

**Content:**
- Hero section
- "In the Valley" section (9 locations)
- "A Little Bit Further" section (5 locations)

**In the Valley:**
1. The Wine Kollective
2. Massage with Nico Rens
3. Marras Restaurant (200m away)
4. Royal Hotel Bar
5. Delico Butchery
6. Bouchon Rouge
7. Riebeek Art Gallery
8. Wine Tours with Shawn Hewitt
9. MTB/Gravel Bike Routes

**Further Away:**
1. Saronsberg Wine Farm, Tulbagh (20 min)
2. Adene Flowers, Wolseley (30 min)
3. West Coast National Park (1 hour)
4. Franschhoek - La Petite Ferme (1 hour)
5. Matroosberg - Winter snow (seasonal)

---

### 6. Contact Page (`/contact`)

**Content:**
- Hero section
- Two-column layout:
  - Left: Contact information (address, phone, email, map)
  - Right: Contact form

**Contact Information:**
- **Address**: 40 Church Street, Riebeek West, Western Cape, South Africa
- **Phone**: +27 81 763 0798
- **Email**: info@merindolmanor.com
- **Note**: Parking on Merindal Street

**Form Fields:**
- Name* (required)
- Email* (required)
- Phone (optional)
- Subject (optional)
- Message* (required)

---

### 7. Admin Login (`/admin/login`)

**Content:**
- Centered login card
- Email and password fields
- Sign in button
- Link back to website

**Functionality:**
- Validates credentials
- Shows error messages
- Redirects to dashboard on success

---

### 8. Admin Dashboard (`/admin/dashboard`)

**Content:**
- Header with user email and sign out
- Stats cards (Bookings, Messages, Rooms, Reviews)
- Quick actions section
- Recent activity section (placeholder)

**Quick Actions:**
- "Manage Bookings" → `/admin/bookings` (to be implemented)
- "View Messages" → `/admin/messages` (to be implemented)
- "Edit Content" → `/admin/content` (to be implemented)

---

## Navigation Structure

### Header Navigation (Desktop & Mobile)
```
HOME → /
ACCOMMODATION → /accommodation
ACTIVITIES → /activities
VINCE'S FAVOURITES → /vinces-favourites
CONTACT US → /contact
RESERVATION → https://book.nightsbridge.com/22916 (external)
```

### Footer Navigation
```
Quick Links:
├── HOME → /
├── ACCOMMODATION → /accommodation
├── ACTIVITIES → /activities
├── VINCE'S FAVOURITES → /vinces-favourites
└── CONTACT US → /contact

Contact:
├── Phone: +27 81 763 0798
├── Email: info@merindolmanor.com
└── Address: 40 Church Street, Riebeek West

Social:
├── Instagram (link)
└── Facebook (link)
```

---

## Breadcrumb Patterns

### Room Detail Pages
```
Home > Accommodation > [Room Name]
```

### Other Pages
```
Home > [Page Name]
```

---

## Mobile Navigation

**Hamburger Menu:**
- Toggles mobile menu overlay
- Same links as desktop navigation
- Slides in from top
- Close button (X icon)

---

## User Flows

### Booking Flow
1. Homepage → Click "Book Your Stay"
2. → External booking system (Nightsbridge)

**Alternative:**
1. Any page → Click room "Book Now"
2. → External booking system

### Enquiry Flow
1. Any page → Navigate to Contact
2. Fill contact form
3. Submit → Success message
4. → Data logged (or saved to DB)

### Room Discovery Flow
1. Homepage → "Explore Rooms"
2. → Accommodation listing
3. Click "View Details" on room
4. → Room detail page
5. View gallery, read description
6. Click "Book Now" or "Enquire"

### Activity Discovery Flow
1. Homepage → "Explore All Activities"
2. → Activities page
3. Browse all activities
4. → Contact for booking assistance

---

## Search & SEO

### Page Titles
- Homepage: "Merindol Manor - Luxury Boutique Hotel in Riebeek West"
- Accommodation: "Accommodation - Merindol Manor"
- Room Details: "[Room Name] - Merindol Manor"
- Activities: "Activities & Experiences - Merindol Manor"
- Favourites: "Vince's Favourites - Merindol Manor"
- Contact: "Contact Us - Merindol Manor"

### Meta Descriptions
Each page has unique, SEO-optimized meta descriptions under 160 characters.

---

## Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | < 768px | Single column, mobile menu |
| Tablet | 768px - 1023px | 2 columns for cards |
| Desktop | ≥ 1024px | 3-4 columns, desktop nav |

---

## Future Pages (Not Yet Implemented)

These pages could be added in future phases:

| Page | URL | Purpose |
|------|-----|---------|
| Gallery | `/gallery` | Photo gallery with all images |
| About | `/about` | Manor history and story |
| Location | `/location` | Getting there, directions |
| Blog | `/blog` | News and updates |
| Reviews | `/reviews` | Guest testimonials |
| Admin Bookings | `/admin/bookings` | Manage bookings |
| Admin Messages | `/admin/messages` | View contact forms |
| Admin Content | `/admin/content` | Edit content |

---

## Total Page Count

**Currently Implemented:**
- Public Pages: 6 (+ 5 dynamic room pages)
- Admin Pages: 2
- Utility Pages: 2
- API Routes: 1
- **Total: 16 routes**

---

*Last Updated: January 2024*
*All pages tested and working*
