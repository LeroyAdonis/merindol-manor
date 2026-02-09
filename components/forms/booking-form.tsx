"use client";

import { useState } from "react";
import { submitBookingInquiry } from "@/lib/actions/booking";

interface BookingFormProps {
  roomId?: string;
  roomName?: string;
}

export default function BookingForm({ roomId, roomName }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    if (roomId) {
      formData.append("roomId", roomId);
    }

    try {
      const result = await submitBookingInquiry(formData);

      if (result.success) {
        setMessage({ type: "success", text: result.message });
        (e.target as HTMLFormElement).reset();
      } else {
        setMessage({ type: "error", text: result.message });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {message && (
        <div
          className={`p-4 rounded-md ${
            message.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      {roomName && (
        <div className="bg-manor-stone-100 p-4 rounded-md">
          <p className="text-sm text-gray-600">Enquiring about:</p>
          <p className="font-semibold text-manor-stone-900">{roomName}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="checkIn" className="block text-sm font-medium text-manor-stone-900 mb-2">
            Check-in Date *
          </label>
          <input
            type="date"
            id="checkIn"
            name="checkIn"
            required
            min={new Date().toISOString().split("T")[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-manor-olive focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label htmlFor="checkOut" className="block text-sm font-medium text-manor-stone-900 mb-2">
            Check-out Date *
          </label>
          <input
            type="date"
            id="checkOut"
            name="checkOut"
            required
            min={new Date().toISOString().split("T")[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-manor-olive focus:border-transparent outline-none transition-all"
          />
        </div>
      </div>

      <div>
        <label htmlFor="guestName" className="block text-sm font-medium text-manor-stone-900 mb-2">
          Your Name *
        </label>
        <input
          type="text"
          id="guestName"
          name="guestName"
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-manor-olive focus:border-transparent outline-none transition-all"
          placeholder="John Smith"
        />
      </div>

      <div>
        <label htmlFor="guestEmail" className="block text-sm font-medium text-manor-stone-900 mb-2">
          Email Address *
        </label>
        <input
          type="email"
          id="guestEmail"
          name="guestEmail"
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-manor-olive focus:border-transparent outline-none transition-all"
          placeholder="john@example.com"
        />
      </div>

      <div>
        <label htmlFor="guestPhone" className="block text-sm font-medium text-manor-stone-900 mb-2">
          Phone Number *
        </label>
        <input
          type="tel"
          id="guestPhone"
          name="guestPhone"
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-manor-olive focus:border-transparent outline-none transition-all"
          placeholder="+27 12 345 6789"
        />
      </div>

      <div>
        <label htmlFor="numberOfGuests" className="block text-sm font-medium text-manor-stone-900 mb-2">
          Number of Guests *
        </label>
        <select
          id="numberOfGuests"
          name="numberOfGuests"
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-manor-olive focus:border-transparent outline-none transition-all"
        >
          <option value="1">1 Guest</option>
          <option value="2">2 Guests</option>
          <option value="3">3 Guests</option>
          <option value="4">4 Guests</option>
          <option value="5+">5+ Guests</option>
        </select>
      </div>

      <div>
        <label htmlFor="specialRequests" className="block text-sm font-medium text-manor-stone-900 mb-2">
          Special Requests or Questions
        </label>
        <textarea
          id="specialRequests"
          name="specialRequests"
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-manor-olive focus:border-transparent outline-none transition-all resize-none"
          placeholder="Any special requirements or questions..."
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Submitting..." : "Submit Booking Enquiry"}
      </button>

      <p className="text-sm text-gray-500 text-center">
        We'll review your enquiry and get back to you within 24 hours to confirm availability.
      </p>
    </form>
  );
}
