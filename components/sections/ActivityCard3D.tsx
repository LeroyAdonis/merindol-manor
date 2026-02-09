'use client';

import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, useRef, MouseEvent } from 'react';
import Card3D, { Card3DLayer } from '@/components/ui/Card3D';
import type { Activity } from '@/MERINDOL_MANOR_DATA_STRUCTURES';

interface ActivityCard3DProps {
  activity: Activity;
  index?: number;
}

/**
 * Get icon emoji based on activity category
 */
function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    'Cape Town': '🏙️',
    'Wildlife': '🦁',
    'Adventure': '⚡',
    'Cultural': '🎨',
    'Wine': '🍷',
  };
  return icons[category] || '✨';
}

/**
 * ActivityCard3D - 3D activity card with floating icon and particle effects
 * 
 * Layer structure:
 * - Background: Image with depth
 * - Middle: Title and description
 * - Foreground: Category badge
 * - Floating: Icon that hovers above everything
 * 
 * Features:
 * - Icon floats and rotates on hover
 * - Subtle particle/glow effect on hover
 * - Parallax depth for engaging interaction
 * - Smooth spring animations
 * - Touch-friendly for mobile
 * 
 * Performance:
 * - GPU-accelerated transforms
 * - Optimized image loading
 * - Efficient particle rendering with pseudo-elements
 */
export default function ActivityCard3D({ activity, index = 0 }: ActivityCard3DProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Card3D
        intensity={0.5}
        glare={true}
        scale={1.05}
        maxRotation={10}
        className="h-full"
      >
        <div
          className="relative h-full card overflow-hidden group shadow-card hover:shadow-card-hover transition-shadow duration-400"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Background Layer: Image with gradient fallback */}
          <Card3DLayer depth={0} className="relative h-64 overflow-hidden">
            {activity.image ? (
              <Image
                src={activity.image}
                alt={activity.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-manor-terra-200 via-manor-olive-100 to-manor-brass-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl opacity-20">🎯</span>
                </div>
              </div>
            )}
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-manor-stone-900/60 via-manor-stone-900/20 to-transparent" />

            {/* Particle effect container - only visible on hover */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Floating particles using pseudo-elements and gradients */}
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-manor-brass-400/20 rounded-full blur-2xl animate-float" />
              <div
                className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-manor-olive-400/15 rounded-full blur-2xl animate-float"
                style={{ animationDelay: '1s' }}
              />
            </motion.div>

            {/* Category Badge - Foreground Layer */}
            {activity.category && (
              <Card3DLayer depth={2} className="absolute top-4 right-4">
                <motion.div
                  className="bg-manor-olive-500 text-white px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase shadow-lg backdrop-blur-sm"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 15,
                    delay: index * 0.12 + 0.3,
                  }}
                >
                  {activity.category}
                </motion.div>
              </Card3DLayer>
            )}
          </Card3DLayer>

          {/* Content Layer */}
          <Card3DLayer depth={1} className="relative p-6 bg-white">
            {/* Decorative accent line */}
            <div className="w-12 h-0.5 bg-gradient-to-r from-manor-brass-500 to-transparent mb-4" />

            {/* Title */}
            <h3 className="text-2xl font-display font-semibold text-manor-stone-900 mb-3 group-hover:text-manor-olive-600 transition-colors duration-300">
              {activity.title}
            </h3>

            {/* Description */}
            <p className="text-manor-stone-700 line-clamp-3 leading-relaxed text-sm font-light">
              {activity.description}
            </p>

            {/* Hover indicator - subtle CTA */}
            <motion.div
              className="mt-4 flex items-center gap-2 text-manor-olive-600 text-sm font-medium"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
              transition={{ duration: 0.3 }}
            >
              <span>Explore Activity</span>
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={{ x: isHovered ? [0, 4, 0] : 0 }}
                transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </motion.svg>
            </motion.div>
          </Card3DLayer>

          {/* Floating Category Badge - Highest depth, pops out most */}
          {activity.category && (
            <Card3DLayer depth={3} className="absolute top-6 left-6">
              <motion.div
                className="relative w-14 h-14 bg-white rounded-full shadow-luxury flex items-center justify-center border-2 border-manor-brass-400/30"
                animate={{
                  y: isHovered ? [-2, 2, -2] : 0,
                  rotate: isHovered ? [0, 5, -5, 0] : 0,
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* Glow effect behind icon */}
                <motion.div
                  className="absolute inset-0 bg-manor-brass-400/20 rounded-full blur-md"
                  animate={{
                    scale: isHovered ? [1, 1.2, 1] : 1,
                    opacity: isHovered ? [0.5, 0.8, 0.5] : 0.3,
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                
                {/* Category icon - simplified for data compatibility */}
                <span className="relative text-2xl" role="img" aria-label={activity.category}>
                  {getCategoryIcon(activity.category)}
                </span>
              </motion.div>
            </Card3DLayer>
          )}
        </div>
      </Card3D>
    </motion.div>
  );
}
