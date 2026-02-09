"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Room } from "@/MERINDOL_MANOR_DATA_STRUCTURES";

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <div className="card-luxury overflow-hidden group">
      {/* Image */}
      <div className="relative h-80 lg:h-96 overflow-hidden">
        <Image
          src={room.images[0] || "/images/placeholder-room.jpg"}
          alt={room.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
        
        {/* Floating Size Badge */}
        <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full">
          <span className="text-xs font-medium text-manor-olive-700 tracking-wide uppercase">
            {room.size}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {/* Brass Accent Line */}
        <div className="w-12 h-0.5 bg-gradient-to-r from-manor-brass-500 to-transparent mb-6" />
        
        <h3 className="text-3xl font-display font-light text-manor-stone-900 mb-3 group-hover:text-manor-olive-600 transition-colors duration-300">
          {room.name}
        </h3>

        <p className="text-manor-stone-700 mb-6 line-clamp-3 leading-relaxed font-light">
          {room.description}
        </p>

        {/* Amenities Preview */}
        {room.amenities && room.amenities.length > 0 && (
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {room.amenities.slice(0, 3).map((amenity, idx) => (
                <span 
                  key={idx}
                  className="text-xs text-manor-stone-600 bg-manor-stone-50 px-3 py-1.5 rounded-full border border-manor-stone-200"
                >
                  {amenity}
                </span>
              ))}
              {room.amenities.length > 3 && (
                <span className="text-xs text-manor-stone-500 px-3 py-1.5">
                  +{room.amenities.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href={`/accommodation/${room.id}`}
            className="flex-1 group/btn inline-flex items-center justify-center gap-2 text-center border-2 border-manor-olive-500 text-manor-olive-600 px-6 py-3 rounded font-medium hover:bg-manor-olive-500 hover:text-white transition-all duration-300 text-sm tracking-wide uppercase"
          >
            View Suite
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </Link>
          {room.bookingUrl && (
            <a
              href={room.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center btn-brass text-sm py-3"
            >
              Book Now
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
