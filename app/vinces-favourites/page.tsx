import Hero from "@/components/sections/hero";
import FavouriteCard from "@/components/sections/favourite-card";
import { favourites, getFavouritesByCategory } from "@/MERINDOL_MANOR_DATA_STRUCTURES";

export const metadata = {
  title: "Vince's Favourites - Merindol Manor",
  description:
    "Discover Vince's hand-picked local recommendations for dining, wine tasting, and exploring the Swartland Valley.",
};

export default function VincesFavouritesPage() {
  const inValley = getFavouritesByCategory("in-valley");
  const furtherAway = getFavouritesByCategory("further-away");

  return (
    <>
      <Hero
        title="Vince's Favourites"
        subtitle="Local Recommendations"
        description="Our host Vince shares his personal picks for the best experiences, restaurants, and hidden gems in the Swartland Valley and beyond."
        gradient="from-manor-brass-600 via-manor-brass-700 to-manor-stone-900"
        height="medium"
      />

      {/* In the Valley */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-manor-stone-900 mb-4">
              In the Valley
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Local favorites within easy reach of Merindol Manor, many within walking distance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {inValley.map((favourite) => (
              <FavouriteCard key={favourite.id} favourite={favourite} />
            ))}
          </div>
        </div>
      </section>

      {/* A Little Bit Further */}
      <section className="section-padding bg-manor-stone-100">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-manor-stone-900 mb-4">
              A Little Bit Further
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Worth the drive - spectacular destinations and experiences beyond the valley.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {furtherAway.map((favourite) => (
              <FavouriteCard key={favourite.id} favourite={favourite} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
