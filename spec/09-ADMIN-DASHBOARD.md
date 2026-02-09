# Admin Dashboard Implementation Specification

## Overview

Complete implementation guide for the admin dashboard, including booking management, room management, and content management.

---

## 1. Admin Layout

**app/admin/layout.tsx:**

```typescript
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { AdminSidebar } from "@/components/layout/admin-sidebar";

export const metadata = {
  title: "Admin Dashboard - Merindol Manor",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
        {children}
      </main>
    </div>
  );
}
```

---

## 2. Dashboard Overview

**app/admin/page.tsx:**

```typescript
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllBookings, getUpcomingBookings } from "@/lib/db/queries/bookings";
import { getAllRooms } from "@/lib/db/queries/rooms";
import { Calendar, Bed, Mail, TrendingUp } from "lucide-react";
import { formatDate } from "@/lib/utils/format";

export default async function AdminDashboardPage() {
  const [allBookings, upcomingBookings, rooms] = await Promise.all([
    getAllBookings(50),
    getUpcomingBookings(),
    getAllRooms(),
  ]);

  const stats = {
    totalBookings: allBookings.length,
    upcomingBookings: upcomingBookings.length,
    totalRooms: rooms.length,
    pendingInquiries: allBookings.filter((b) => b.status === "inquiry").length,
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back to Merindol Manor Admin</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalBookings}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.upcomingBookings}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Rooms</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRooms}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending Inquiries</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingInquiries}</div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Bookings */}
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          {upcomingBookings.length === 0 ? (
            <p className="text-muted-foreground">No upcoming bookings</p>
          ) : (
            <div className="space-y-4">
              {upcomingBookings.slice(0, 5).map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between border-b pb-4 last:border-0"
                >
                  <div>
                    <p className="font-medium">{booking.guestName}</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.room.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">
                      {formatDate(booking.checkIn)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {booking.numGuests} guests
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
```

---

## 3. Bookings Management

**app/admin/bookings/page.tsx:**

```typescript
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllBookings } from "@/lib/db/queries/bookings";
import { formatDate } from "@/lib/utils/format";
import { Eye } from "lucide-react";

export default async function BookingsPage() {
  const bookings = await getAllBookings();

  const statusColors = {
    inquiry: "bg-blue-100 text-blue-800",
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-green-100 text-green-800",
    "checked-in": "bg-purple-100 text-purple-800",
    "checked-out": "bg-gray-100 text-gray-800",
    cancelled: "bg-red-100 text-red-800",
    "no-show": "bg-orange-100 text-orange-800",
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Bookings</h1>
          <p className="text-muted-foreground">Manage all bookings and inquiries</p>
        </div>
      </div>

      <div className="rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Guest</TableHead>
              <TableHead>Room</TableHead>
              <TableHead>Check-in</TableHead>
              <TableHead>Check-out</TableHead>
              <TableHead>Guests</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Source</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{booking.guestName}</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.guestEmail}
                    </p>
                  </div>
                </TableCell>
                <TableCell>{booking.room.name}</TableCell>
                <TableCell>{formatDate(booking.checkIn)}</TableCell>
                <TableCell>{formatDate(booking.checkOut)}</TableCell>
                <TableCell>{booking.numGuests}</TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={statusColors[booking.status]}
                  >
                    {booking.status}
                  </Badge>
                </TableCell>
                <TableCell className="capitalize">{booking.source}</TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/admin/bookings/${booking.id}`}>
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
```

**app/admin/bookings/[id]/page.tsx:**

```typescript
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getBookingById } from "@/lib/db/queries/bookings";
import { formatDate, formatCurrency } from "@/lib/utils/format";
import { BookingStatusSelect } from "@/components/admin/booking-status-select";

interface BookingDetailPageProps {
  params: {
    id: string;
  };
}

export default async function BookingDetailPage({ params }: BookingDetailPageProps) {
  const booking = await getBookingById(params.id);

  if (!booking) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Booking Details</h1>
        <p className="text-muted-foreground">View and manage booking information</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Guest Information */}
        <Card>
          <CardHeader>
            <CardTitle>Guest Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Name</p>
              <p className="text-lg">{booking.guestName}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <p className="text-lg">{booking.guestEmail}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Phone</p>
              <p className="text-lg">{booking.guestPhone || "N/A"}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Number of Guests</p>
              <p className="text-lg">
                {booking.numGuests} ({booking.numAdults} adults, {booking.numChildren} children)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Booking Information */}
        <Card>
          <CardHeader>
            <CardTitle>Booking Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Room</p>
              <p className="text-lg">{booking.room.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Check-in</p>
              <p className="text-lg">{formatDate(booking.checkIn)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Check-out</p>
              <p className="text-lg">{formatDate(booking.checkOut)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Status</p>
              <BookingStatusSelect bookingId={booking.id} currentStatus={booking.status} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Source</p>
              <p className="text-lg capitalize">{booking.source}</p>
            </div>
            {booking.totalPrice && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Price</p>
                <p className="text-lg">{formatCurrency(booking.totalPrice)}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Special Requests */}
        {booking.specialRequests && (
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Special Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line">{booking.specialRequests}</p>
            </CardContent>
          </Card>
        )}

        {/* Internal Notes */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Internal Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-line text-muted-foreground">
              {booking.internalNotes || "No internal notes"}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

**components/admin/booking-status-select.tsx:**

```typescript
"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateBookingStatus } from "@/lib/actions/admin";
import { useToast } from "@/components/ui/use-toast";

interface BookingStatusSelectProps {
  bookingId: string;
  currentStatus: string;
}

export function BookingStatusSelect({ bookingId, currentStatus }: BookingStatusSelectProps) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  async function handleStatusChange(newStatus: string) {
    setLoading(true);

    try {
      const result = await updateBookingStatus(bookingId, newStatus);

      if (result.success) {
        setStatus(newStatus);
        toast({
          title: "Status updated",
          description: "Booking status has been updated successfully",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error || "Failed to update status",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "An unexpected error occurred",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Select value={status} onValueChange={handleStatusChange} disabled={loading}>
      <SelectTrigger className="w-[180px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="inquiry">Inquiry</SelectItem>
        <SelectItem value="pending">Pending</SelectItem>
        <SelectItem value="confirmed">Confirmed</SelectItem>
        <SelectItem value="checked-in">Checked In</SelectItem>
        <SelectItem value="checked-out">Checked Out</SelectItem>
        <SelectItem value="cancelled">Cancelled</SelectItem>
        <SelectItem value="no-show">No Show</SelectItem>
      </SelectContent>
    </Select>
  );
}
```

---

## 4. Rooms Management

**app/admin/rooms/page.tsx:**

```typescript
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getAllRooms } from "@/lib/db/queries/rooms";
import { formatCurrency } from "@/lib/utils/format";
import { Edit, Plus } from "lucide-react";

export default async function AdminRoomsPage() {
  const rooms = await getAllRooms();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Rooms</h1>
          <p className="text-muted-foreground">Manage accommodation listings</p>
        </div>
        <Button asChild>
          <Link href="/admin/rooms/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Room
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <Card key={room.id}>
            <div className="relative aspect-video overflow-hidden rounded-t-lg">
              <Image
                src={room.images[0]?.url || "/images/placeholder.jpg"}
                alt={room.name}
                fill
                className="object-cover"
              />
            </div>
            <CardContent className="p-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-xl font-semibold">{room.name}</h3>
                <Badge variant={room.isActive ? "default" : "secondary"}>
                  {room.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
              <p className="mb-2 text-sm text-muted-foreground">{room.size}</p>
              {room.baseNightlyRate && (
                <p className="mb-4 text-lg font-semibold">
                  {formatCurrency(room.baseNightlyRate)}
                </p>
              )}
              <Button asChild variant="outline" className="w-full">
                <Link href={`/admin/rooms/${room.id}`}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Room
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

---

## 5. Activities Management

**app/admin/activities/page.tsx:**

```typescript
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllActivities } from "@/lib/db/queries/activities";
import { Edit, Plus } from "lucide-react";

export default async function AdminActivitiesPage() {
  const activities = await getAllActivities();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Activities</h1>
          <p className="text-muted-foreground">Manage activities and experiences</p>
        </div>
        <Button asChild>
          <Link href="/admin/activities/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Activity
          </Link>
        </Button>
      </div>

      <div className="rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {activities.map((activity) => (
              <TableRow key={activity.id}>
                <TableCell>
                  <div className="relative h-12 w-12 overflow-hidden rounded">
                    <Image
                      src={activity.imageUrl || "/images/placeholder.jpg"}
                      alt={activity.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </TableCell>
                <TableCell className="font-medium">{activity.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{activity.category}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={activity.isActive ? "default" : "secondary"}>
                    {activity.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/admin/activities/${activity.id}`}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
```

---

## 6. Favourites Management

**app/admin/favourites/page.tsx:**

```typescript
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllFavourites } from "@/lib/db/queries/favourites";
import { Edit, Plus } from "lucide-react";

export default async function AdminFavouritesPage() {
  const favourites = await getAllFavourites();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Vince's Favourites</h1>
          <p className="text-muted-foreground">Manage local recommendations</p>
        </div>
        <Button asChild>
          <Link href="/admin/favourites/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Favourite
          </Link>
        </Button>
      </div>

      <div className="rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {favourites.map((favourite) => (
              <TableRow key={favourite.id}>
                <TableCell className="font-medium">{favourite.title}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize">
                    {favourite.category}
                  </Badge>
                </TableCell>
                <TableCell>{favourite.location}</TableCell>
                <TableCell>
                  <Badge variant={favourite.isActive ? "default" : "secondary"}>
                    {favourite.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/admin/favourites/${favourite.id}`}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
```

---

## 7. Testimonials Management

**app/admin/testimonials/page.tsx:**

```typescript
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Star } from "lucide-react";
import { getAllTestimonials } from "@/lib/db/queries/testimonials";
import { formatDate } from "@/lib/utils/format";
import { Edit, Plus } from "lucide-react";

export default async function AdminTestimonialsPage() {
  const testimonials = await getAllTestimonials();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">Testimonials</h1>
          <p className="text-muted-foreground">Manage guest reviews and testimonials</p>
        </div>
        <Button asChild>
          <Link href="/admin/testimonials/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Testimonial
          </Link>
        </Button>
      </div>

      <div className="rounded-lg border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Guest</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {testimonials.map((testimonial) => (
              <TableRow key={testimonial.id}>
                <TableCell className="font-medium">{testimonial.guestName}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </TableCell>
                <TableCell>{testimonial.source}</TableCell>
                <TableCell>{formatDate(testimonial.reviewDate)}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Badge variant={testimonial.isActive ? "default" : "secondary"}>
                      {testimonial.isActive ? "Active" : "Inactive"}
                    </Badge>
                    {testimonial.isFeatured && (
                      <Badge variant="outline">Featured</Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/admin/testimonials/${testimonial.id}`}>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
```

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Implementation
