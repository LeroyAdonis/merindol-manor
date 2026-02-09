import Hero from "@/components/sections/hero";
import ActivityCard3D from "@/components/sections/ActivityCard3D";
import { activities } from "@/MERINDOL_MANOR_DATA_STRUCTURES";

export const metadata = {
  title: "Activities & Experiences - Merindol Manor",
  description:
    "Discover unforgettable experiences in the Western Cape, from wine tours to wildlife safaris, all within easy reach of Merindol Manor.",
};

export default function ActivitiesPage() {
  // Group activities by category
  const categories = Array.from(
    new Set(activities.map((a) => a.category).filter(Boolean))
  ) as string[];

  return (
    <>
      <Hero
        title="Activities & Experiences"
        subtitle="Discover the Western Cape"
        description="From wine tours in the Swartland Valley to wildlife safaris and coastal adventures, there's something for everyone in this spectacular region."
        gradient="from-manor-olive-800 via-manor-olive-900 to-manor-stone-900"
        height="medium"
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-manor-stone-900 mb-4">
              Explore the Region
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We can help arrange any of these incredible experiences during your stay. 
              Contact us to plan your perfect itinerary.
            </p>
          </div>

          {/* All Activities */}
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {activities.map((activity, index) => (
                <ActivityCard3D key={activity.id} activity={activity} index={index} />
              ))}
            </div>
          </div>

          {/* Categories Overview */}
          {categories.length > 0 && (
            <div className="bg-manor-stone-100 rounded-lg p-8">
              <h3 className="text-2xl font-serif text-manor-stone-900 mb-6 text-center">
                Activity Categories
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {categories.map((category) => {
                  const count = activities.filter((a) => a.category === category).length;
                  return (
                    <span
                      key={category}
                      className="bg-white px-4 py-2 rounded-full text-sm font-medium text-manor-stone-900"
                    >
                      {category} ({count})
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
