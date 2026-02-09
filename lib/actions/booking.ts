"use server";

import { z } from "zod";

const bookingInquirySchema = z.object({
  roomId: z.string()
    .max(100, "Invalid room ID")
    .optional(),
  guestName: z.string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .trim()
    .refine(
      (val) => !/[<>\"'`]/.test(val),
      "Name contains invalid characters"
    ),
  guestEmail: z.string()
    .email("Invalid email address")
    .max(255, "Email address is too long")
    .toLowerCase()
    .trim(),
  guestPhone: z.string()
    .min(10, "Please provide a valid phone number")
    .max(20, "Phone number is too long")
    .trim(),
  checkIn: z.string()
    .refine(
      (date) => {
        const checkInDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return checkInDate >= today;
      },
      "Check-in date must be today or in the future"
    ),
  checkOut: z.string(),
  numberOfGuests: z.string()
    .refine(
      (val) => ['1', '2', '3', '4', '5+'].includes(val),
      "Invalid number of guests"
    ),
  specialRequests: z.string()
    .max(1000, "Special requests must be less than 1000 characters")
    .optional()
    .transform(val => val?.trim()),
}).refine(
  (data) => {
    const checkIn = new Date(data.checkIn);
    const checkOut = new Date(data.checkOut);
    return checkOut > checkIn;
  },
  {
    message: "Check-out date must be after check-in date",
    path: ["checkOut"],
  }
);

export async function submitBookingInquiry(formData: FormData) {
  try {
    const data = {
      roomId: formData.get("roomId") as string,
      guestName: formData.get("guestName") as string,
      guestEmail: formData.get("guestEmail") as string,
      guestPhone: formData.get("guestPhone") as string,
      checkIn: formData.get("checkIn") as string,
      checkOut: formData.get("checkOut") as string,
      numberOfGuests: formData.get("numberOfGuests") as string,
      specialRequests: formData.get("specialRequests") as string,
    };

    // Validate the form data
    const validatedData = bookingInquirySchema.parse(data);

    // TODO: Save to database when DB is connected
    // await createBooking({
    //   ...validatedData,
    //   status: "pending",
    // });

    // TODO: Send email notification when email service is configured
    // await sendBookingInquiryEmail(validatedData);

    // Only log in development
    if (process.env.NODE_ENV === 'development') {
      console.log("Booking inquiry submission:", validatedData);
    }

    return {
      success: true,
      message: "Thank you for your booking enquiry! We'll confirm availability and get back to you soon.",
    };
  } catch (error) {
    console.error("Booking inquiry error:", error);

    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: error.errors[0].message,
      };
    }

    return {
      success: false,
      message: "Failed to submit booking enquiry. Please try again.",
    };
  }
}
