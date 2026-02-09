import { MapPin, Phone } from "lucide-react";
import type { Favourite } from "@/MERINDOL_MANOR_DATA_STRUCTURES";

interface FavouriteCardProps {
  favourite: Favourite;
}

export default function FavouriteCard({ favourite }: FavouriteCardProps) {
  return (
    <div className="card p-6">
      <h3 className="text-xl font-serif font-bold text-manor-stone-900 mb-3">
        {favourite.title}
      </h3>

      <p className="text-gray-700 mb-4">{favourite.description}</p>

      {/* Location & Contact */}
      <div className="space-y-2">
        {favourite.location && (
          <div className="flex items-start gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-manor-olive" />
            <span>{favourite.location}</span>
          </div>
        )}
        {favourite.contact && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Phone className="w-4 h-4 flex-shrink-0 text-manor-olive" />
            <span>{favourite.contact}</span>
          </div>
        )}
      </div>
    </div>
  );
}
