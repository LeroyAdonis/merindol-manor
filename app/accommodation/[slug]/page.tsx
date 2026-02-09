"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rooms } from "@/MERINDOL_MANOR_DATA_STRUCTURES";
import { Check, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import ImageReveal from "@/components/animations/ImageReveal";

interface RoomDetailPageProps {
  params: {
    slug: string;
  };
}

export default function RoomDetailPage({ params }: RoomDetailPageProps) {
  const room = rooms.find((r) => r.id === params.slug);

  if (!room) {
    notFound();
  }

  return (
    <>
      {/* Hero Image */}
      <section className="relative h-[60vh] md:h-[70vh] lg:h-[80vh]">
        <Image
          src={room.images[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1200&auto=format&fit=crop"}
          alt={room.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        
        {/* Back Button */}
        <Link 
          href="/accommodation"
          className="absolute top-8 left-8 z-20 inline-flex items-center gap-2 text-white hover:text-manor-brass-300 transition-colors duration-300"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm uppercase tracking-wide">Back to Rooms</span>
        </Link>

        <div className="absolute inset-0 flex items-end z-10">
          <div className="container-custom pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-manor-brass-300 text-sm uppercase tracking-[0.2em] mb-4">
                Luxury Suite
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-light text-white mb-4">
                {room.name}
              </h1>
              <div className="flex items-center gap-6 text-white/90">
                <span className="text-lg">{room.size}</span>
                <span className="w-1 h-1 bg-white/50 rounded-full" />
                <span className="text-lg">Queen Size Bed</span>
                <span className="w-1 h-1 bg-white/50 rounded-full" />
                <span className="text-lg">En-Suite Bathroom</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-manor-stone-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="w-16 h-0.5 bg-gradient-to-r from-manor-brass-500 to-transparent mb-8" />
                <h2 className="text-3xl md:text-4xl font-display font-light text-manor-stone-900 mb-6">
                  About This Suite
                </h2>
                <div className="prose prose-lg max-w-none text-manor-stone-700 leading-relaxed space-y-4">
                  {room.fullDescription.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="font-light">{paragraph}</p>
                  ))}
                </div>
              </motion.div>

              {/* Features */}
              {room.features && room.features.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h3 className="text-2xl md:text-3xl font-serif text-manor-olive-600 mb-6">
                    Suite Features
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {room.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3 group">
                        <Check className="w-5 h-5 text-manor-brass-500 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                        <span className="text-manor-stone-700 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Amenities */}
              {room.amenities && room.amenities.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h3 className="text-2xl md:text-3xl font-serif text-manor-olive-600 mb-6">
                    Amenities
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {room.amenities.map((amenity, index) => (
                      <span
                        key={index}
                        className="bg-white border border-manor-stone-200 px-5 py-2.5 rounded-full text-sm text-manor-stone-700 hover:border-manor-brass-500 hover:text-manor-olive-600 transition-all duration-300"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Image Gallery */}
              {room.images && room.images.length > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h3 className="text-2xl md:text-3xl font-serif text-manor-olive-600 mb-6">
                    Gallery
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {room.images.slice(1).map((image, index) => (
                      <ImageReveal
                        key={index}
                        src={image}
                        alt={`${room.name} - Image ${index + 2}`}
                        fill
                        containerClassName="relative h-64 rounded-lg"
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 33vw"
                        delay={0.05 * index}
                        duration={1}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div 
                className="card-luxury p-8 sticky top-32"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-2xl font-display font-light text-manor-stone-900 mb-8">
                  Book Your Stay
                </h3>
                
                <div className="space-y-6 mb-8 pb-8 border-b border-manor-stone-200">
                  <div>
                    <p className="text-sm text-manor-stone-500 mb-2 uppercase tracking-wide">Room Size</p>
                    <p className="text-xl font-light text-manor-stone-900">{room.size}</p>
                  </div>
                  <div>
                    <p className="text-sm text-manor-stone-500 mb-2 uppercase tracking-wide">Bed Type</p>
                    <p className="text-xl font-light text-manor-stone-900">Queen Size Canopy</p>
                  </div>
                  <div>
                    <p className="text-sm text-manor-stone-500 mb-2 uppercase tracking-wide">Bathroom</p>
                    <p className="text-xl font-light text-manor-stone-900">En-Suite</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <a
                    href="https://book.nightsbridge.com/22916"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center btn-brass"
                  >
                    Book Now
                  </a>
                  <Link
                    href="/contact"
                    className="block w-full text-center btn-tertiary"
                  >
                    Enquire
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
