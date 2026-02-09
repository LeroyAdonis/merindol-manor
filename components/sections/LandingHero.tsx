"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface LandingHeroProps {
  className?: string;
}

export default function LandingHero({ className }: LandingHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2400&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2400&auto=format&fit=crop",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section ref={containerRef} className={cn("relative h-screen overflow-hidden", className)}>
      {/* Background Images with Crossfade */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={heroImages[currentImageIndex]}
              alt="Merindol Manor"
              fill
              className="object-cover"
              priority
              sizes="100vw"
              quality={95}
            />
          </motion.div>
        </AnimatePresence>

        {/* Elegant Gradient Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-charcoal/60 via-charcoal/40 to-manor-olive/30"
          style={{ opacity }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent"
          style={{ opacity }}
        />
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-wine-terracotta/10 to-transparent pointer-events-none"
        style={{ opacity: useTransform(scrollYProgress, [0, 0.5], [0.3, 0]) }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-manor-olive/20 rounded-full blur-3xl pointer-events-none"
        style={{
          y: useTransform(scrollYProgress, [0, 0.5], [0, 100]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.4, 0]),
        }}
      />

      {/* Main Content */}
      <motion.div
        className="relative z-10 h-full flex flex-col justify-center items-center px-6"
        style={{ opacity, scale, y }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto text-center"
        >
          {/* Elegant Accent Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-2.5">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-wine-terracotta text-wine-terracotta" />
                ))}
              </div>
              <span className="text-white/90 text-sm font-medium tracking-wide">
                Luxury Boutique Guest House
              </span>
            </div>
          </motion.div>

          {/* Main Heading with Split Animation */}
          <motion.h1
            variants={itemVariants}
            className="font-crimson-pro text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-semibold text-white mb-8 leading-tight"
            style={{ y: textY }}
          >
            <span className="block">Timeless</span>
            <span className="block text-wine-terracotta">Elegance</span>
            <span className="block">in the Valley</span>
          </motion.h1>

          {/* Subtitle with Typographic Sophistication */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl lg:text-2xl text-cream/90 max-w-3xl mx-auto mb-12 font-light leading-relaxed tracking-wide"
          >
            Experience refined luxury at Merindol Manor, where heritage charm meets
            <br className="hidden md:block" />
            contemporary sophistication in South Africa's enchanting Swartland wine region.
          </motion.p>

          {/* Location Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-12 flex items-center justify-center gap-2 text-cream/70"
          >
            <span className="w-2 h-2 rounded-full bg-wine-terracotta animate-pulse" />
            <span className="text-sm tracking-widest uppercase">Riebeek West, Western Cape</span>
            <span className="w-2 h-2 rounded-full bg-wine-terracotta animate-pulse" />
          </motion.div>

          {/* CTA Buttons with Elegant Layout */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="https://book.nightsbridge.com/22916"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-10 py-4 bg-wine-terracotta text-white rounded-none overflow-hidden transition-all hover:shadow-2xl hover:shadow-wine-terracotta/30"
              style={{
                clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))",
              }}
            >
              <span className="relative z-10 font-medium tracking-wider uppercase text-sm">
                Reserve Your Stay
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-manor-olive to-manor-olive/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:right-6 transition-all duration-300" />
            </Link>

            <Link
              href="/accommodation"
              className="group px-10 py-4 border-2 border-cream/30 text-cream rounded-none hover:bg-cream hover:text-charcoal transition-all duration-300 backdrop-blur-sm"
              style={{
                clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))",
              }}
            >
              <span className="font-medium tracking-wider uppercase text-sm">
                Discover Our Suites
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator with Elegant Animation */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          className="flex flex-col items-center gap-3 text-cream/70"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-xs tracking-[0.3em] uppercase">Scroll to Explore</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>

      {/* Image Navigation Dots */}
      <div className="absolute bottom-10 right-10 z-20 hidden md:flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              currentImageIndex === index
                ? "bg-wine-terracotta w-8"
                : "bg-white/30 hover:bg-white/50"
            )}
            aria-label={`View image ${index + 1}`}
          />
        ))}
      </div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-wine-terracotta/30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-wine-terracotta/30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-wine-terracotta/30 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-wine-terracotta/30 pointer-events-none" />
    </section>
  );
}
