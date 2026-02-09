"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bath, Bed, Coffee, Maximize, Mountain } from "lucide-react";
import type { Room } from "@/MERINDOL_MANOR_DATA_STRUCTURES";
import { cn } from "@/lib/utils";

interface LuxuryRoomShowcaseProps {
  rooms: Room[];
  className?: string;
}

export default function LuxuryRoomShowcase({ rooms, className }: LuxuryRoomShowcaseProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.4, 0.25, 1],
      },
    },
  };

  return (
    <section className={cn("relative py-32 px-6 bg-cream overflow-hidden", className)}>
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-manor-olive/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-wine-terracotta/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header with Editorial Layout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
            viewport={{ once: true }}
            className="inline-block text-wine-terracotta text-sm font-medium tracking-[0.3em] uppercase mb-6"
          >
            Accommodation
          </motion.span>
          <h2 className="font-crimson-pro text-5xl md:text-6xl lg:text-7xl font-semibold text-charcoal mb-8 leading-tight">
            Curated Suites &
            <span className="block text-wine-terracotta">Private Retreats</span>
          </h2>
          <p className="text-lg md:text-xl text-charcoal/70 max-w-3xl mx-auto font-light leading-relaxed">
            Each suite at Merindol Manor is a sanctuary of refined elegance, featuring four-poster canopy beds,
            luxurious amenities, and breathtaking views of the Swartland valley.
          </p>
        </motion.div>

        {/* Asymmetric Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {rooms.slice(0, 4).map((room, index) => (
            <motion.div
              key={room.id}
              variants={itemVariants}
              className={cn(
                "group relative bg-white overflow-hidden",
                index % 2 === 0 ? "lg:mt-16" : ""
              )}
            >
              {/* Image Container with Sophisticated Hover */}
              <div className="relative h-[500px] lg:h-[600px] overflow-hidden">
                <Image
                  src={room.images[0]}
                  alt={room.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                {/* Elegant Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                {/* Floating Size Badge */}
                <div className="absolute top-8 right-8 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-none border-l-4 border-wine-terracotta">
                  <span className="text-xs font-medium text-charcoal tracking-wider uppercase block">
                    {room.size}
                  </span>
                </div>

                {/* Room Name Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="font-crimson-pro text-3xl md:text-4xl font-semibold text-white mb-3 group-hover:text-wine-terracotta transition-colors duration-300">
                    {room.name}
                  </h3>
                  <p className="text-cream/80 text-sm leading-relaxed line-clamp-2 mb-6">
                    {room.description}
                  </p>

                  {/* Feature Icons */}
                  <div className="flex gap-4 mb-6">
                    <div className="flex items-center gap-2 text-cream/90">
                      <Bed className="w-4 h-4" />
                      <span className="text-xs uppercase tracking-wider">Queen</span>
                    </div>
                    {room.features.some((f) => f.toLowerCase().includes("bath")) && (
                      <div className="flex items-center gap-2 text-cream/90">
                        <Bath className="w-4 h-4" />
                        <span className="text-xs uppercase tracking-wider">Soaking Tub</span>
                      </div>
                    )}
                    {room.features.some((f) => f.toLowerCase().includes("mountain")) && (
                      <div className="flex items-center gap-2 text-cream/90">
                        <Mountain className="w-4 h-4" />
                        <span className="text-xs uppercase tracking-wider">Mountain View</span>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={`/accommodation/${room.id}`}
                    className="inline-flex items-center gap-2 text-wine-terracotta group-hover:gap-4 transition-all duration-300"
                  >
                    <span className="font-medium tracking-wider uppercase text-sm">
                      Explore Suite
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Decorative Accent Line */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-manor-olive via-wine-terracotta to-manor-olive transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button with Elegant Styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-20"
        >
          <Link
            href="/accommodation"
            className="inline-flex items-center gap-3 px-12 py-5 bg-charcoal text-white rounded-none hover:bg-manor-olive transition-all duration-500 group"
            style={{
              clipPath: "polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 15px 100%, 0 calc(100% - 15px))",
            }}
          >
            <span className="font-medium tracking-[0.2em] uppercase text-sm">
              View All Accommodations
            </span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>

      {/* Decorative Border */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-stone/30 to-transparent" />
      <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-stone/30 to-transparent" />
    </section>
  );
}
