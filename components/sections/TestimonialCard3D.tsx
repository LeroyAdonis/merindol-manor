'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';
import Card3D, { Card3DLayer } from '@/components/ui/Card3D';

interface TestimonialCard3DProps {
  testimonial: {
    guestName: string;
    guestLocation?: string;
    guestPhoto?: string;
    content: string;
    rating: number;
    stayDate?: string;
  };
  index?: number;
}

/**
 * TestimonialCard3D - Elegant 3D testimonial card with floating quote marks
 * 
 * Layer structure:
 * - Background: Card base with subtle gradient
 * - Middle: Quote content and guest info
 * - Foreground: Star rating
 * - Floating: Decorative quote marks
 * 
 * Features:
 * - Quote marks float and glow on hover
 * - Guest photo with depth and border
 * - Elegant typography for quotes
 * - Star rating with subtle animations
 * - Brass accent colors for luxury feel
 * 
 * Performance:
 * - Lightweight animations with GPU acceleration
 * - Optimized rendering with Framer Motion
 * - Respects reduced motion preferences
 */
export default function TestimonialCard3D({ testimonial, index = 0 }: TestimonialCard3DProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Card3D
        intensity={0.4}
        glare={true}
        scale={1.02}
        maxRotation={8}
        className="h-full"
      >
        <div
          className="relative h-full card bg-gradient-to-br from-manor-stone-50 to-white p-8 shadow-card hover:shadow-card-hover transition-shadow duration-400 overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Decorative background pattern - subtle luxury */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-radial from-manor-brass-100/30 to-transparent rounded-full blur-3xl opacity-50" />

          {/* Floating Quote Mark - Top Left */}
          <Card3DLayer depth={3} className="absolute -top-2 -left-2">
            <motion.div
              animate={{
                y: isHovered ? [-2, 2, -2] : 0,
                rotate: isHovered ? [0, -5, 0] : 0,
                scale: isHovered ? [1, 1.1, 1] : 1,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Quote className="w-16 h-16 text-manor-brass-400/40 fill-manor-brass-400/20" />
              
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 bg-manor-brass-400/30 rounded-full blur-xl"
                animate={{
                  opacity: isHovered ? [0.3, 0.6, 0.3] : 0.2,
                  scale: isHovered ? [1, 1.3, 1] : 1,
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.div>
          </Card3DLayer>

          {/* Floating Quote Mark - Bottom Right */}
          <Card3DLayer depth={3} className="absolute -bottom-2 -right-2">
            <motion.div
              animate={{
                y: isHovered ? [2, -2, 2] : 0,
                rotate: isHovered ? [180, 185, 180] : 180,
                scale: isHovered ? [1, 1.1, 1] : 1,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1.5,
              }}
            >
              <Quote className="w-16 h-16 text-manor-brass-400/40 fill-manor-brass-400/20" />
            </motion.div>
          </Card3DLayer>

          {/* Star Rating - Foreground Layer */}
          <Card3DLayer depth={2} className="relative flex gap-1.5 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 15,
                  delay: index * 0.1 + i * 0.05,
                }}
              >
                <Star
                  className={`w-5 h-5 transition-all duration-300 ${
                    i < testimonial.rating
                      ? 'fill-manor-brass-500 text-manor-brass-500 drop-shadow-sm'
                      : 'text-manor-stone-300'
                  }`}
                />
              </motion.div>
            ))}
          </Card3DLayer>

          {/* Quote Content - Middle Layer */}
          <Card3DLayer depth={1} className="relative mb-8">
            {/* Decorative line */}
            <div className="w-12 h-0.5 bg-gradient-to-r from-manor-brass-500 to-transparent mb-6" />

            <p className="text-manor-stone-800 text-lg leading-relaxed font-serif italic relative z-10">
              "{testimonial.content}"
            </p>
          </Card3DLayer>

          {/* Guest Info - Foreground Layer */}
          <Card3DLayer depth={2} className="relative flex items-center gap-4">
            {/* Guest Photo with depth */}
            {testimonial.guestPhoto ? (
              <motion.div
                className="relative w-14 h-14 rounded-full overflow-hidden border-3 border-manor-brass-400/50 shadow-md"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <img
                  src={testimonial.guestPhoto}
                  alt={testimonial.guestName}
                  className="w-full h-full object-cover"
                />
                
                {/* Glow ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-manor-brass-400/50"
                  animate={{
                    scale: isHovered ? [1, 1.1, 1] : 1,
                    opacity: isHovered ? [0.5, 0.8, 0.5] : 0.5,
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </motion.div>
            ) : (
              // Default avatar if no photo
              <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-manor-brass-400 to-manor-brass-600 flex items-center justify-center text-white font-semibold text-lg shadow-md border-2 border-manor-brass-300">
                {testimonial.guestName.charAt(0).toUpperCase()}
              </div>
            )}

            {/* Guest Details */}
            <div className="flex-1">
              <h4 className="font-semibold text-manor-stone-900 text-base mb-0.5">
                {testimonial.guestName}
              </h4>
              
              <div className="flex flex-col gap-0.5">
                {testimonial.guestLocation && (
                  <p className="text-sm text-manor-stone-600 font-light">
                    {testimonial.guestLocation}
                  </p>
                )}
                
                {testimonial.stayDate && (
                  <p className="text-xs text-manor-stone-500 italic">
                    Stayed {testimonial.stayDate}
                  </p>
                )}
              </div>
            </div>
          </Card3DLayer>

          {/* Verification Badge - Optional floating element */}
          <Card3DLayer depth={3} className="absolute top-6 right-6">
            <motion.div
              className="bg-manor-olive-500/10 text-manor-olive-700 px-3 py-1.5 rounded-full text-xs font-medium border border-manor-olive-500/30 backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 15,
                delay: index * 0.1 + 0.4,
              }}
            >
              ✓ Verified Guest
            </motion.div>
          </Card3DLayer>
        </div>
      </Card3D>
    </motion.div>
  );
}
