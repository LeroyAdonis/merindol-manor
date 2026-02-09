"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface HeroCTA {
  text: string;
  href: string;
  external?: boolean;
}

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  gradient?: string;
  primaryCTA?: HeroCTA;
  secondaryCTA?: HeroCTA;
  height?: "full" | "large" | "medium";
  showScrollIndicator?: boolean;
}

export default function Hero({
  title,
  subtitle,
  description,
  imageUrl,
  gradient,
  primaryCTA,
  secondaryCTA,
  height = "full",
  showScrollIndicator = false,
}: HeroProps) {
  const heightClasses = {
    full: "min-h-screen",
    large: "h-[80vh]",
    medium: "h-[60vh]",
  };

  return (
    <section className={`relative ${heightClasses[height]} flex items-center justify-center overflow-hidden`}>
      {/* Background: Image or Gradient */}
      {imageUrl ? (
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </motion.div>
      ) : gradient ? (
        <div className={`absolute inset-0 z-0 bg-gradient-to-br ${gradient}`} />
      ) : (
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-manor-stone-800 to-manor-stone-900" />
      )}

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {subtitle && (
            <motion.p 
              className="text-sm md:text-base mb-6 font-medium tracking-[0.2em] uppercase text-manor-brass-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-light mb-6 leading-none"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p 
            className="text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto mb-12 opacity-95 font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {description}
          </motion.p>
        )}

        {(primaryCTA || secondaryCTA) && (
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            {primaryCTA && (
              primaryCTA.external ? (
                <a
                  href={primaryCTA.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brass inline-block glow"
                >
                  {primaryCTA.text}
                </a>
              ) : (
                <Link
                  href={primaryCTA.href}
                  className="btn-brass inline-block glow"
                >
                  {primaryCTA.text}
                </Link>
              )
            )}
            {secondaryCTA && (
              secondaryCTA.external ? (
                <a
                  href={secondaryCTA.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-white text-white px-8 py-4 rounded font-medium hover:bg-white hover:text-manor-stone-900 transition-all duration-300 text-sm tracking-wider uppercase"
                >
                  {secondaryCTA.text}
                </a>
              ) : (
                <Link
                  href={secondaryCTA.href}
                  className="border-2 border-white text-white px-8 py-4 rounded font-medium hover:bg-white hover:text-manor-stone-900 transition-all duration-300 text-sm tracking-wider uppercase"
                >
                  {secondaryCTA.text}
                </Link>
              )
            )}
          </motion.div>
        )}
      </div>

      {/* Scroll Indicator */}
      {showScrollIndicator && height === "full" && (
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 1.2, duration: 0.5 },
            y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
          }}
        >
          <div className="flex flex-col items-center gap-2 text-white/80">
            <span className="text-xs tracking-wider uppercase">Scroll</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </motion.div>
      )}
    </section>
  );
}
