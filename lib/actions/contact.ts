"use server";

import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .trim()
    .refine(
      (val) => !/[<>\"'`]/.test(val),
      "Name contains invalid characters"
    ),
  email: z.string()
    .email("Invalid email address")
    .max(255, "Email address is too long")
    .toLowerCase()
    .trim(),
  phone: z.string()
    .max(20, "Phone number is too long")
    .optional()
    .transform(val => val?.trim()),
  subject: z.string()
    .max(200, "Subject is too long")
    .optional()
    .transform(val => val?.trim()),
  message: z.string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be less than 5000 characters")
    .trim()
    .refine(
      (val) => !/(<script|javascript:|onerror=|onclick=)/i.test(val),
      "Message contains potentially unsafe content"
    ),
});

export async function submitContactForm(formData: FormData) {
  try {
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };

    // Validate the form data
    const validatedData = contactFormSchema.parse(data);

    // TODO: Save to database when DB is connected
    // await createContactSubmission(validatedData);

    // TODO: Send email notification when email service is configured
    // await sendContactEmail(validatedData);

    // Only log in development
    if (process.env.NODE_ENV === 'development') {
      console.log("Contact form submission:", validatedData);
    }

    return {
      success: true,
      message: "Thank you for your message! We'll get back to you soon.",
    };
  } catch (error) {
    console.error("Contact form error:", error);

    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: error.errors[0].message,
      };
    }

    return {
      success: false,
      message: "Failed to send message. Please try again.",
    };
  }
}
