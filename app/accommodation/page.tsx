"use client";

import Hero from "@/components/sections/hero";
import RoomCard3D from "@/components/sections/RoomCard3D";
import { rooms } from "@/MERINDOL_MANOR_DATA_STRUCTURES";
import { ScrollReveal, TextReveal, SectionDivider, StaggerContainer } from "@/components/animations";

export default function AccommodationPage() {
  return (
    <>
      <Hero
        title="Accommodation"
        subtitle="Elegant Suites"
        description="Each suite at Merindol Manor is uniquely designed with four-poster canopy beds, fresh cotton linens, and carefully curated amenities to ensure your stay is both comfortable and memorable."
        imageUrl="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2400&auto=format&fit=crop"
        height="medium"
      />

      <section className="section-padding bg-manor-stone-50">
        <div className="container-custom">
          <StaggerContainer 
            staggerDelay={0.15} 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-12"
          >
            {rooms.map((room, index) => (
              <RoomCard3D key={room.id} room={room} index={index} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Info Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <TextReveal 
                as="h2" 
                mode="words"
                className="text-4xl md:text-5xl lg:text-6xl font-display font-light text-manor-stone-900 mb-6"
                delay={0.1}
              >
                What to Expect
              </TextReveal>
              <SectionDivider color="brass" withDecoration delay={0.3} />
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <ScrollReveal direction="left" delay={0.2}>
                <h3 className="text-2xl font-serif text-manor-olive-600 mb-4">Room Features</h3>
                <p className="text-manor-stone-700 leading-relaxed mb-4">
                  All our suites feature four-poster canopy queen-size beds with fresh cotton linen,
                  en-suite bathrooms, and modern amenities including TV, mini-fridge, safe, hairdryer,
                  and espresso machine.
                </p>
                <p className="text-manor-stone-700 leading-relaxed">
                  Each room offers its own unique character and stunning views of the Swartland landscape.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={0.3}>
                <h3 className="text-2xl font-serif text-manor-olive-600 mb-4">Guest Amenities</h3>
                <p className="text-manor-stone-700 leading-relaxed mb-4">
                  Guests enjoy access to our sparkling salt-water swimming pool, beautifully manicured gardens, 
                  and The Littlest Library – a charming space for book lovers.
                </p>
                <p className="text-manor-stone-700 leading-relaxed">
                  We also offer self-catering options for groups booking the entire Manor House, perfect for 
                  family gatherings or special celebrations.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
