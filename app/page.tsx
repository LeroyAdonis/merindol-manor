"use client";

import { Hero3D } from "@/components/hero/Hero3D";
import RoomCard3D from "@/components/sections/RoomCard3D";
import ActivityCard3D from "@/components/sections/ActivityCard3D";
import TestimonialCard3D from "@/components/sections/TestimonialCard3D";
import { rooms, activities } from "@/MERINDOL_MANOR_DATA_STRUCTURES";
import Link from "next/link";
import { ScrollReveal, TextReveal, SectionDivider, StaggerContainer } from "@/components/animations";

export default function HomePage() {
  const featuredRooms = rooms.slice(0, 4);
  const featuredActivities = activities.slice(0, 3);

  // Sample testimonials
  const testimonials = [
    {
      guestName: "Sarah & Michael",
      guestLocation: "Cape Town",
      content:
        "Merindol Manor exceeded all our expectations. The attention to detail, the beautiful gardens, and Vince's hospitality made our anniversary truly special.",
      rating: 5,
    },
    {
      guestName: "Emma Thompson",
      guestLocation: "London, UK",
      content:
        "A hidden gem in the Swartland! The Chenin Room was stunning, and the location is perfect for exploring the wine valley. Can't wait to return.",
      rating: 5,
    },
    {
      guestName: "David & Lisa",
      guestLocation: "Johannesburg",
      content:
        "The perfect weekend getaway. Beautiful rooms, peaceful surroundings, and excellent recommendations for local restaurants and wineries.",
      rating: 5,
    },
  ];

  return (
    <main>
      {/* New 3D Cinematic Hero - 500vh scroll experience */}
      <Hero3D />

      {/* Rest of page content - appears after scrolling through hero */}
      <div className="relative z-10 bg-manor-stone-50">
        {/* Featured Rooms Section */}
        <section id="rooms" className="section-padding bg-manor-stone-50">
        <div className="container-custom">
          <div className="text-center mb-16 lg:mb-20">
            <ScrollReveal direction="up" delay={0.1}>
              <p className="text-sm text-manor-brass-600 uppercase tracking-[0.2em] mb-4 font-medium">
                Luxury Accommodation
              </p>
            </ScrollReveal>
            
            <TextReveal 
              as="h2" 
              mode="words"
              className="text-5xl md:text-6xl lg:text-7xl font-display font-light text-manor-stone-900 mb-6"
              delay={0.2}
            >
              Our Elegant Suites
            </TextReveal>
            
            <SectionDivider color="brass" withDecoration delay={0.4} />
            
            <ScrollReveal direction="up" delay={0.5}>
              <p className="text-lg md:text-xl text-manor-stone-700 max-w-3xl mx-auto font-light leading-relaxed">
                Each suite at Merindol Manor features four-poster canopy beds, luxurious amenities, and stunning views of the Swartland valley.
              </p>
            </ScrollReveal>
          </div>

          <StaggerContainer 
            staggerDelay={0.15} 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-12"
          >
            {featuredRooms.map((room, index) => (
              <RoomCard3D key={room.id} room={room} index={index} />
            ))}
          </StaggerContainer>

          <ScrollReveal direction="up" delay={0.2} className="text-center mt-16">
            <Link href="/accommodation" className="btn-tertiary inline-block">
              View All Accommodation
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Editorial Quote Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollReveal direction="up" className="max-w-4xl mx-auto">
            <blockquote className="pullquote text-center border-l-0 pl-0">
              "A sanctuary of refined elegance, where every detail has been thoughtfully curated to provide an unforgettable escape in the heart of South Africa's wine country."
            </blockquote>
            <p className="text-center text-manor-stone-600 mt-6 text-sm tracking-wider uppercase">
              — Travel & Leisure Magazine
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Activities Section */}
      <section className="section-padding bg-manor-stone-900 text-white">
        <div className="container-custom">
          <div className="text-center mb-16 lg:mb-20">
            <ScrollReveal direction="up" delay={0.1}>
              <p className="text-sm text-manor-brass-400 uppercase tracking-[0.2em] mb-4 font-medium">
                Experiences
              </p>
            </ScrollReveal>
            
            <TextReveal 
              as="h2" 
              mode="words"
              className="text-5xl md:text-6xl lg:text-7xl font-display font-light mb-6"
              delay={0.2}
            >
              Discover the Region
            </TextReveal>
            
            <SectionDivider color="brass" withDecoration delay={0.4} />
            
            <ScrollReveal direction="up" delay={0.5}>
              <p className="text-lg md:text-xl text-manor-stone-300 max-w-3xl mx-auto font-light leading-relaxed">
                From wine tours to wildlife safaris, the Western Cape offers unforgettable experiences just waiting to be explored.
              </p>
            </ScrollReveal>
          </div>

          <StaggerContainer 
            staggerDelay={0.12} 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {featuredActivities.map((activity, index) => (
              <ActivityCard3D key={activity.id} activity={activity} index={index} />
            ))}
          </StaggerContainer>

          <ScrollReveal direction="up" delay={0.2} className="text-center mt-16">
            <Link href="/activities" className="btn-brass inline-block">
              Explore All Activities
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-manor-stone-50">
        <div className="container-custom">
          <div className="text-center mb-16 lg:mb-20">
            <ScrollReveal direction="up" delay={0.1}>
              <p className="text-sm text-manor-brass-600 uppercase tracking-[0.2em] mb-4 font-medium">
                Testimonials
              </p>
            </ScrollReveal>
            
            <TextReveal 
              as="h2" 
              mode="words"
              className="text-5xl md:text-6xl lg:text-7xl font-display font-light text-manor-stone-900 mb-6"
              delay={0.2}
            >
              Guest Experiences
            </TextReveal>
            
            <SectionDivider color="brass" withDecoration delay={0.4} />
            
            <ScrollReveal direction="up" delay={0.5}>
              <p className="text-lg md:text-xl text-manor-stone-700 max-w-3xl mx-auto font-light leading-relaxed">
                Read what our guests have to say about their stay at Merindol Manor.
              </p>
            </ScrollReveal>
          </div>

          <StaggerContainer 
            staggerDelay={0.12} 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <TestimonialCard3D key={index} testimonial={testimonial} index={index} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative section-padding bg-gradient-to-br from-manor-olive-600 to-manor-olive-800 text-white overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-manor-brass-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-manor-terra-500 rounded-full blur-3xl" />
        </div>

        <div className="container-custom text-center relative z-10">
          <ScrollReveal direction="up" delay={0.1}>
            <p className="text-sm text-manor-brass-300 uppercase tracking-[0.2em] mb-6 font-medium">
              Begin Your Journey
            </p>
          </ScrollReveal>
          
          <TextReveal 
            as="h2" 
            mode="words"
            className="text-4xl md:text-5xl lg:text-6xl font-display font-light mb-6"
            delay={0.2}
          >
            Ready to Experience Merindol Manor?
          </TextReveal>
          
          <ScrollReveal direction="up" delay={0.4}>
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto opacity-90 font-light leading-relaxed">
              Book your stay today and discover the charm of the Swartland wine valley.
            </p>
          </ScrollReveal>
          
          <ScrollReveal direction="up" delay={0.5}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://book.nightsbridge.com/22916"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brass inline-block"
              >
                Book Your Stay
              </a>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded font-medium hover:bg-white hover:text-manor-olive-600 transition-all duration-300 text-sm tracking-wider uppercase"
              >
                Contact Us
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
      </div>
    </main>
  );
}
