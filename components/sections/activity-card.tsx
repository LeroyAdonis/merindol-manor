"use client";

import Image from "next/image";
import type { Activity } from "@/MERINDOL_MANOR_DATA_STRUCTURES";

interface ActivityCardProps {
  activity: Activity;
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <div className="card-luxury overflow-hidden group bg-white">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={activity.image || "/images/placeholder-activity.jpg"}
          alt={activity.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {activity.category && (
          <div className="absolute top-4 right-4 bg-manor-olive text-white px-3 py-1 rounded-full text-xs font-medium">
            {activity.category}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-display font-light text-manor-stone-900 mb-3 group-hover:text-manor-olive-600 transition-colors duration-300">
          {activity.title}
        </h3>
        <p className="text-manor-stone-700 line-clamp-3 leading-relaxed font-light">{activity.description}</p>
      </div>
    </div>
  );
}
