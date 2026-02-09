# Forms and Server Actions Specification

## Overview

This document defines all forms and server actions for the Merindol Manor website, including contact forms, booking inquiries, and admin mutations.

---

## 1. Validation Schemas

### **lib/validations/contact.ts**

```typescript
import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
```

### **lib/validations/booking.ts**

```typescript
import { z } from "zod";

export const bookingInquirySchema = z.object({
  roomId: z.string().uuid("Invalid room ID"),
  checkIn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  checkOut: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  guestName: z.string().min(2, "Name must be at least 2 characters"),
  guestEmail: z.string().email("Invalid email address"),
  guestPhone: z.string().min(10, "Phone number required"),
  numGuests: z.number().int().positive().max(20),
  numAdults: z.number().int().positive().max(20),
  numChildren: z.number().int().min(0).max(20),
  specialRequests: z.string().optional(),
}).refine((data) => {
  const checkIn = new Date(data.checkIn);
  const checkOut = new Date(data.checkOut);
  return checkOut > checkIn;
}, {
  message: "Check-out date must be after check-in date",
  path: ["checkOut"],
});

export type BookingInquiryData = z.infer<typeof bookingInquirySchema>;
```

### **lib/validations/room.ts**

```typescript
import { z } from "zod";

export const roomFormSchema = z.object({
  slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  name: z.string().min(1).max(255),
  shortDescription: z.string().min(10),
  longDescription: z.string().min(10),
  size: z.string().optional(),
  maxGuests: z.number().int().positive().max(20),
  baseNightlyRate: z.string().regex(/^\d+(\.\d{1,2})?$/).optional(),
  bedType: z.enum(["queen", "king", "twin", "double"]).optional(),
  viewType: z.enum(["garden", "pool", "mountain", "valley", "olive-grove"]).optional(),
  amenities: z.array(z.string()).default([]),
  features: z.array(z.string()).default([]),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export type RoomFormData = z.infer<typeof roomFormSchema>;
```

---

## 2. Email Utilities

### **lib/utils/email.ts**

```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({
  to,
  subject,
  html,
  from = process.env.RESEND_FROM_EMAIL || 'info@merindolmanor.com',
}: {
  to: string;
  subject: string;
  html: string;
  from?: string;
}) {
  try {
    const data = await resend.emails.send({
      from,
      to,
      subject,
      html,
    });
    return { success: true, data };
  } catch (error) {
    console.error('Failed to send email:', error);
    return { success: false, error };
  }
}

export function contactEmailTemplate(data: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #333; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9f9f9; }
          .field { margin-bottom: 15px; }
          .label { font-weight: bold; color: #555; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>New Contact Form Submission</h1>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">Name:</div>
              <div>${data.name}</div>
            </div>
            <div class="field">
              <div class="label">Email:</div>
              <div>${data.email}</div>
            </div>
            ${data.phone ? `
            <div class="field">
              <div class="label">Phone:</div>
              <div>${data.phone}</div>
            </div>
            ` : ''}
            <div class="field">
              <div class="label">Subject:</div>
              <div>${data.subject}</div>
            </div>
            <div class="field">
              <div class="label">Message:</div>
              <div>${data.message}</div>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}

export function bookingInquiryEmailTemplate(data: {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  numGuests: number;
  specialRequests?: string;
}) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #2c5282; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9f9f9; }
          .field { margin-bottom: 15px; }
          .label { font-weight: bold; color: #555; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>New Booking Inquiry</h1>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">Guest Name:</div>
              <div>${data.guestName}</div>
            </div>
            <div class="field">
              <div class="label">Email:</div>
              <div>${data.guestEmail}</div>
            </div>
            <div class="field">
              <div class="label">Phone:</div>
              <div>${data.guestPhone}</div>
            </div>
            <div class="field">
              <div class="label">Room:</div>
              <div>${data.roomName}</div>
            </div>
            <div class="field">
              <div class="label">Check-in:</div>
              <div>${data.checkIn}</div>
            </div>
            <div class="field">
              <div class="label">Check-out:</div>
              <div>${data.checkOut}</div>
            </div>
            <div class="field">
              <div class="label">Number of Guests:</div>
              <div>${data.numGuests}</div>
            </div>
            ${data.specialRequests ? `
            <div class="field">
              <div class="label">Special Requests:</div>
              <div>${data.specialRequests}</div>
            </div>
            ` : ''}
          </div>
        </div>
      </body>
    </html>
  `;
}
```

---

## 3. Server Actions

### **lib/actions/contact.ts**

```typescript
"use server";

import { contactFormSchema, type ContactFormData } from "@/lib/validations/contact";
import { sendEmail, contactEmailTemplate } from "@/lib/utils/email";

export async function submitContactForm(data: ContactFormData) {
  try {
    // Validate data
    const validatedData = contactFormSchema.parse(data);

    // Send email to admin
    const result = await sendEmail({
      to: process.env.RESEND_FROM_EMAIL || 'info@merindolmanor.com',
      subject: `Contact Form: ${validatedData.subject}`,
      html: contactEmailTemplate(validatedData),
    });

    if (!result.success) {
      return { 
        success: false, 
        error: "Failed to send message. Please try again." 
      };
    }

    // Send confirmation email to user
    await sendEmail({
      to: validatedData.email,
      subject: "Thank you for contacting Merindol Manor",
      html: `
        <h2>Thank you for your inquiry</h2>
        <p>Dear ${validatedData.name},</p>
        <p>We have received your message and will respond as soon as possible.</p>
        <p>Best regards,<br/>Merindol Manor</p>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error("Contact form error:", error);
    return { 
      success: false, 
      error: "An error occurred. Please try again." 
    };
  }
}
```

### **lib/actions/bookings.ts**

```typescript
"use server";

import { revalidatePath } from "next/cache";
import { bookingInquirySchema, type BookingInquiryData } from "@/lib/validations/booking";
import { createBooking, checkRoomAvailability } from "@/lib/db/queries/bookings";
import { getRoomById } from "@/lib/db/queries/rooms";
import { sendEmail, bookingInquiryEmailTemplate } from "@/lib/utils/email";

export async function submitBookingInquiry(data: BookingInquiryData) {
  try {
    // Validate data
    const validatedData = bookingInquirySchema.parse(data);

    // Check room availability
    const isAvailable = await checkRoomAvailability(
      validatedData.roomId,
      validatedData.checkIn,
      validatedData.checkOut
    );

    if (!isAvailable) {
      return {
        success: false,
        error: "This room is not available for the selected dates.",
      };
    }

    // Get room details
    const room = await getRoomById(validatedData.roomId);
    if (!room) {
      return { success: false, error: "Room not found" };
    }

    // Create booking inquiry
    const booking = await createBooking({
      ...validatedData,
      status: "inquiry",
      source: "direct",
    });

    // Send email notification to admin
    await sendEmail({
      to: process.env.RESEND_FROM_EMAIL || 'info@merindolmanor.com',
      subject: `New Booking Inquiry - ${room.name}`,
      html: bookingInquiryEmailTemplate({
        ...validatedData,
        roomName: room.name,
      }),
    });

    // Send confirmation email to guest
    await sendEmail({
      to: validatedData.guestEmail,
      subject: "Booking Inquiry Received - Merindol Manor",
      html: `
        <h2>Thank you for your booking inquiry</h2>
        <p>Dear ${validatedData.guestName},</p>
        <p>We have received your booking inquiry for ${room.name}.</p>
        <p><strong>Check-in:</strong> ${validatedData.checkIn}<br/>
        <strong>Check-out:</strong> ${validatedData.checkOut}<br/>
        <strong>Guests:</strong> ${validatedData.numGuests}</p>
        <p>We will review your request and respond within 24 hours.</p>
        <p>Best regards,<br/>Merindol Manor</p>
      `,
    });

    revalidatePath("/admin/bookings");

    return { success: true, bookingId: booking.id };
  } catch (error) {
    console.error("Booking inquiry error:", error);
    return {
      success: false,
      error: "An error occurred. Please try again.",
    };
  }
}
```

### **lib/actions/admin.ts**

```typescript
"use server";

import { revalidatePath } from "next/cache";
import { requireAuth, requireAdmin } from "@/lib/auth/session";
import { updateBooking } from "@/lib/db/queries/bookings";
import { createRoom, updateRoom, deleteRoom } from "@/lib/db/queries/rooms";
import { roomFormSchema } from "@/lib/validations/room";

export async function updateBookingStatus(bookingId: string, status: string) {
  try {
    await requireAuth();

    await updateBooking(bookingId, { status });

    revalidatePath("/admin/bookings");
    revalidatePath(`/admin/bookings/${bookingId}`);

    return { success: true };
  } catch (error) {
    console.error("Update booking error:", error);
    return { success: false, error: "Failed to update booking" };
  }
}

export async function createRoomAction(data: unknown) {
  try {
    await requireAdmin();

    const validatedData = roomFormSchema.parse(data);
    const room = await createRoom(validatedData);

    revalidatePath("/admin/rooms");
    revalidatePath("/rooms");

    return { success: true, roomId: room.id };
  } catch (error) {
    console.error("Create room error:", error);
    return { success: false, error: "Failed to create room" };
  }
}

export async function updateRoomAction(roomId: string, data: unknown) {
  try {
    await requireAdmin();

    const validatedData = roomFormSchema.parse(data);
    await updateRoom(roomId, validatedData);

    revalidatePath("/admin/rooms");
    revalidatePath(`/admin/rooms/${roomId}`);
    revalidatePath("/rooms");

    return { success: true };
  } catch (error) {
    console.error("Update room error:", error);
    return { success: false, error: "Failed to update room" };
  }
}

export async function deleteRoomAction(roomId: string) {
  try {
    await requireAdmin();

    await deleteRoom(roomId);

    revalidatePath("/admin/rooms");
    revalidatePath("/rooms");

    return { success: true };
  } catch (error) {
    console.error("Delete room error:", error);
    return { success: false, error: "Failed to delete room" };
  }
}
```

---

## 4. Form Components

### **components/forms/contact-form.tsx**

```typescript
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactFormSchema, type ContactFormData } from "@/lib/validations/contact";
import { submitContactForm } from "@/lib/actions/contact";
import { useToast } from "@/components/ui/use-toast";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormData) {
    setLoading(true);

    try {
      const result = await submitContactForm(data);

      if (result.success) {
        toast({
          title: "Message sent!",
          description: "We'll get back to you as soon as possible.",
        });
        form.reset();
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error || "Failed to send message",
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
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Your name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="your@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone (Optional)</FormLabel>
              <FormControl>
                <Input type="tel" placeholder="+27 81 234 5678" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Subject</FormLabel>
              <FormControl>
                <Input placeholder="How can we help?" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell us more..."
                  className="min-h-[150px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </Form>
  );
}
```

### **components/forms/booking-form.tsx**

```typescript
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { bookingInquirySchema, type BookingInquiryData } from "@/lib/validations/booking";
import { submitBookingInquiry } from "@/lib/actions/bookings";
import { useToast } from "@/components/ui/use-toast";

interface BookingFormProps {
  roomId: string;
  roomName: string;
}

export function BookingForm({ roomId, roomName }: BookingFormProps) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<BookingInquiryData>({
    resolver: zodResolver(bookingInquirySchema),
    defaultValues: {
      roomId,
      checkIn: "",
      checkOut: "",
      guestName: "",
      guestEmail: "",
      guestPhone: "",
      numGuests: 2,
      numAdults: 2,
      numChildren: 0,
      specialRequests: "",
    },
  });

  async function onSubmit(data: BookingInquiryData) {
    setLoading(true);

    try {
      const result = await submitBookingInquiry(data);

      if (result.success) {
        toast({
          title: "Booking inquiry sent!",
          description: "We'll respond to your request within 24 hours.",
        });
        router.push("/");
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error || "Failed to submit booking",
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
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-sm font-medium">Room: {roomName}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="checkIn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Check-in</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="checkOut"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Check-out</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="guestName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="John Smith" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="guestEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="john@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="guestPhone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input type="tel" placeholder="+27 81 234 5678" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            control={form.control}
            name="numGuests"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total Guests</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={1}
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="numAdults"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Adults</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={1}
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="numChildren"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Children</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={0}
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="specialRequests"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Special Requests (Optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Any special requirements or requests..."
                  className="min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? "Submitting..." : "Submit Booking Inquiry"}
        </Button>
      </form>
    </Form>
  );
}
```

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Ready for Implementation
