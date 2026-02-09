"use client";

import { Star } from "lucide-react";

interface TestimonialCardProps {
  testimonial: {
    guestName: string;
    guestLocation?: string;
    content: string;
    rating: number;
  };
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="card-luxury p-8">
      {/* Rating Stars */}
      <div className="flex gap-1 mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < testimonial.rating
                ? "fill-manor-brass-500 text-manor-brass-500"
                : "text-manor-stone-300"
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <p className="text-manor-stone-700 mb-8 italic leading-relaxed text-lg font-light">"{testimonial.content}"</p>

      {/* Guest Info */}
      <div>
        <p className="font-medium text-manor-stone-900">{testimonial.guestName}</p>
        {testimonial.guestLocation && (
          <p className="text-sm text-manor-stone-600 mt-1">{testimonial.guestLocation}</p>
        )}
      </div>
    </div>
  );
}
