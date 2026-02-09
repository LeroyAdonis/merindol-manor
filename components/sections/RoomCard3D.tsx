'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Card3D, { Card3DLayer } from '@/components/ui/Card3D';
import type { Room } from '@/MERINDOL_MANOR_DATA_STRUCTURES';

interface RoomCard3DProps {
  room: Room;
  index?: number;
}

/**
 * RoomCard3D - Premium 3D room card with parallax layers
 * 
 * Layer structure:
 * - Background: Image with subtle movement
 * - Middle: Room details (name, description, amenities)
 * - Foreground: CTA buttons that "pop out"
 * 
 * Features:
 * - 3D tilt on hover with smooth spring physics
 * - Parallax depth for different content layers
 * - Elevated shadow that responds to tilt
 * - Brass accent and luxury styling
 * - Optimized image loading with Next.js Image
 * 
 * Performance:
 * - GPU-accelerated transforms
 * - Lazy viewport animations with Framer Motion
 * - Optimized image sizes for different viewports
 */
export default function RoomCard3D({ room, index = 0 }: RoomCard3DProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Card3D
        intensity={0.6}
        glare={true}
        scale={1.03}
        maxRotation={12}
        className="h-full"
      >
        <div className="relative h-full card-luxury overflow-hidden group shadow-luxury hover:shadow-luxury-hover transition-shadow duration-500">
          {/* Background Layer: Image with gradient fallback */}
          <Card3DLayer depth={0} className="relative h-80 lg:h-96 overflow-hidden">
            {room.images[0] ? (
              <Image
                src={room.images[0]}
                alt={room.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={index === 0} // Prioritize first card for LCP
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-manor-olive-200 via-manor-brass-100 to-manor-stone-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl opacity-20">🛏️</span>
                </div>
              </div>
            )}
            
            {/* Gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-500" />
            
            {/* Floating Size Badge - slight depth */}
            <Card3DLayer
              depth={1}
              className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-full shadow-lg border border-manor-stone-200/50"
            >
              <span className="text-xs font-semibold text-manor-olive-700 tracking-wider uppercase">
                {room.size}
              </span>
            </Card3DLayer>
          </Card3DLayer>

          {/* Middle Layer: Content */}
          <Card3DLayer depth={1} className="relative p-8 bg-white">
            {/* Brass Accent Line */}
            <motion.div
              className="w-16 h-0.5 bg-gradient-to-r from-manor-brass-500 via-manor-brass-400 to-transparent mb-6"
              initial={{ width: 0 }}
              whileInView={{ width: '4rem' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 + 0.3 }}
            />

            {/* Room Name */}
            <h3 className="text-3xl lg:text-4xl font-display font-light text-manor-stone-900 mb-4 group-hover:text-manor-olive-600 transition-colors duration-400">
              {room.name}
            </h3>

            {/* Description */}
            <p className="text-manor-stone-700 mb-6 line-clamp-3 leading-relaxed font-light text-base">
              {room.description}
            </p>

            {/* Amenities Preview */}
            {room.amenities && room.amenities.length > 0 && (
              <div className="mb-8">
                <div className="flex flex-wrap gap-2">
                  {room.amenities.slice(0, 3).map((amenity, idx) => (
                    <motion.span
                      key={idx}
                      className="text-xs text-manor-stone-700 bg-manor-stone-50 px-3 py-2 rounded-full border border-manor-stone-200/80 hover:border-manor-brass-400 transition-colors duration-300"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.15 + 0.5 + idx * 0.1 }}
                    >
                      {amenity}
                    </motion.span>
                  ))}
                  {room.amenities.length > 3 && (
                    <span className="text-xs text-manor-stone-500 px-3 py-2 font-medium">
                      +{room.amenities.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Foreground Layer: Action Buttons - these "pop out" most */}
            <Card3DLayer depth={2} className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/accommodation/${room.id}`}
                className="flex-1 group/btn relative inline-flex items-center justify-center gap-2 text-center border-2 border-manor-olive-500 text-manor-olive-700 px-6 py-3.5 rounded-md font-medium hover:bg-manor-olive-500 hover:text-white hover:border-manor-olive-600 transition-all duration-300 text-sm tracking-wide uppercase overflow-hidden"
              >
                {/* Button hover background animation */}
                <span className="absolute inset-0 bg-manor-olive-500 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-300 origin-left" />
                
                <span className="relative z-10 flex items-center gap-2">
                  View Suite
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </span>
              </Link>

              {room.bookingUrl && (
                <a
                  href={room.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center relative inline-flex items-center justify-center bg-gradient-to-r from-manor-brass-500 to-manor-brass-600 text-white px-6 py-3.5 rounded-md font-medium hover:from-manor-brass-600 hover:to-manor-brass-700 transition-all duration-300 text-sm tracking-wide uppercase shadow-md hover:shadow-lg"
                >
                  Book Now
                </a>
              )}
            </Card3DLayer>
          </Card3DLayer>
        </div>
      </Card3D>
    </motion.div>
  );
}
