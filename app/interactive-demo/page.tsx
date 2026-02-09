'use client';

import { useState } from 'react';
import MagneticButton from '@/components/ui/MagneticButton';
import MagneticLink from '@/components/ui/MagneticLink';
import Card3D from '@/components/ui/Card3D';
import { useCursor } from '@/hooks/useCursor';

/**
 * Interactive Demo Page
 * Showcases all Awwwards-level interactive components
 */
export default function InteractiveDemoPage() {
  const { setCursorVariant, setCursorText, resetCursor } = useCursor();
  const [clickCount, setClickCount] = useState(0);

  return (
    <div className="min-h-screen bg-manor-stone-50 py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="font-display text-6xl md:text-8xl text-manor-stone-900 mb-6">
            Interactive Components
          </h1>
          <p className="font-serif text-xl text-manor-stone-700 max-w-2xl mx-auto">
            Awwwards-level interactions: magnetic buttons, custom cursor, and 3D cards
          </p>
        </div>

        {/* Custom Cursor Demo */}
        <section className="mb-32">
          <h2 className="font-display text-4xl text-manor-stone-900 mb-8">
            Custom Cursor
          </h2>
          <div className="bg-white rounded-2xl p-12 shadow-card">
            <p className="font-serif text-lg text-manor-stone-700 mb-8">
              Move your mouse around to see the custom cursor. It changes based on context:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div
                className="p-8 bg-manor-olive-50 rounded-xl text-center"
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => resetCursor()}
              >
                <p className="font-sans font-medium text-manor-olive-700">
                  Hover me - Cursor scales up
                </p>
              </div>
              <div
                className="p-8 bg-manor-terra-50 rounded-xl text-center"
                onMouseEnter={() => {
                  setCursorVariant('view');
                  setCursorText('View');
                }}
                onMouseLeave={() => resetCursor()}
              >
                <p className="font-sans font-medium text-manor-terra-700">
                  Hover me - Cursor shows text
                </p>
              </div>
              <div
                className="p-8 bg-manor-brass-50 rounded-xl text-center"
                onMouseDown={() => setCursorVariant('click')}
                onMouseUp={() => setCursorVariant('hover')}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => resetCursor()}
              >
                <p className="font-sans font-medium text-manor-brass-700">
                  Click me - Cursor shrinks
                </p>
              </div>
              <div
                className="p-8 bg-manor-stone-100 rounded-xl text-center cursor-grab active:cursor-grabbing"
                onMouseEnter={() => {
                  setCursorVariant('drag');
                  setCursorText('Drag');
                }}
                onMouseLeave={() => resetCursor()}
              >
                <p className="font-sans font-medium text-manor-stone-700">
                  Hover me - Drag cursor
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Magnetic Buttons Demo */}
        <section className="mb-32">
          <h2 className="font-display text-4xl text-manor-stone-900 mb-8">
            Magnetic Buttons
          </h2>
          <div className="bg-white rounded-2xl p-12 shadow-card">
            <p className="font-serif text-lg text-manor-stone-700 mb-8">
              Move your cursor near the buttons to feel the magnetic attraction:
            </p>
            
            {/* Button Variants */}
            <div className="mb-12">
              <h3 className="font-sans font-semibold text-manor-stone-800 mb-6">
                Variants
              </h3>
              <div className="flex flex-wrap gap-6">
                <MagneticButton 
                  variant="primary" 
                  size="lg"
                  onClick={() => setClickCount(c => c + 1)}
                >
                  Primary Button
                </MagneticButton>
                <MagneticButton 
                  variant="secondary" 
                  size="lg"
                  onClick={() => setClickCount(c => c + 1)}
                >
                  Secondary Button
                </MagneticButton>
                <MagneticButton 
                  variant="outline" 
                  size="lg"
                  onClick={() => setClickCount(c => c + 1)}
                >
                  Outline Button
                </MagneticButton>
              </div>
            </div>

            {/* Button Sizes */}
            <div className="mb-12">
              <h3 className="font-sans font-semibold text-manor-stone-800 mb-6">
                Sizes
              </h3>
              <div className="flex flex-wrap items-center gap-6">
                <MagneticButton variant="primary" size="sm">
                  Small
                </MagneticButton>
                <MagneticButton variant="primary" size="md">
                  Medium
                </MagneticButton>
                <MagneticButton variant="primary" size="lg">
                  Large
                </MagneticButton>
              </div>
            </div>

            {/* As Link */}
            <div className="mb-8">
              <h3 className="font-sans font-semibold text-manor-stone-800 mb-6">
                As Link
              </h3>
              <MagneticButton variant="primary" size="lg" href="/rooms">
                View Our Rooms
              </MagneticButton>
            </div>

            {/* Click Counter */}
            <div className="mt-8 p-6 bg-manor-stone-50 rounded-lg">
              <p className="font-sans text-manor-stone-700">
                Button clicks: <span className="font-bold text-manor-brass-600">{clickCount}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Magnetic Links Demo */}
        <section className="mb-32">
          <h2 className="font-display text-4xl text-manor-stone-900 mb-8">
            Magnetic Links
          </h2>
          <div className="bg-white rounded-2xl p-12 shadow-card">
            <p className="font-serif text-lg text-manor-stone-700 mb-8">
              Text links with subtle magnetic pull and animated underlines:
            </p>
            
            <div className="space-y-6">
              <p className="font-serif text-2xl text-manor-stone-800">
                Discover our{' '}
                <MagneticLink href="/rooms" cursorText="Explore" className="text-manor-brass-600 font-semibold">
                  luxury rooms
                </MagneticLink>
                {' '}and{' '}
                <MagneticLink href="/experiences" cursorText="View" className="text-manor-olive-600 font-semibold">
                  unique experiences
                </MagneticLink>
                {' '}at Merindol Manor.
              </p>

              <div className="flex flex-wrap gap-8 pt-6">
                <MagneticLink 
                  href="/about" 
                  cursorText="Learn More"
                  className="font-sans text-lg text-manor-stone-700 hover:text-manor-brass-600"
                >
                  About Us
                </MagneticLink>
                <MagneticLink 
                  href="/contact" 
                  cursorText="Get in Touch"
                  className="font-sans text-lg text-manor-stone-700 hover:text-manor-brass-600"
                >
                  Contact
                </MagneticLink>
                <MagneticLink 
                  href="/gallery" 
                  cursorText="View Gallery"
                  className="font-sans text-lg text-manor-stone-700 hover:text-manor-brass-600"
                >
                  Gallery
                </MagneticLink>
              </div>
            </div>
          </div>
        </section>

        {/* 3D Cards Demo */}
        <section className="mb-32">
          <h2 className="font-display text-4xl text-manor-stone-900 mb-8">
            3D Tilt Cards
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card3D intensity={0.7} glare>
              <div className="bg-white rounded-2xl p-8 shadow-card h-full">
                <h3 className="font-display text-2xl text-manor-stone-900 mb-4" data-depth="2">
                  Luxury Rooms
                </h3>
                <p className="font-serif text-manor-stone-700" data-depth="1">
                  Experience comfort and elegance in our beautifully appointed rooms.
                </p>
              </div>
            </Card3D>

            <Card3D intensity={0.7} glare>
              <div className="bg-white rounded-2xl p-8 shadow-card h-full">
                <h3 className="font-display text-2xl text-manor-stone-900 mb-4" data-depth="2">
                  Fine Dining
                </h3>
                <p className="font-serif text-manor-stone-700" data-depth="1">
                  Savor exquisite cuisine prepared with locally sourced ingredients.
                </p>
              </div>
            </Card3D>

            <Card3D intensity={0.7} glare>
              <div className="bg-white rounded-2xl p-8 shadow-card h-full">
                <h3 className="font-display text-2xl text-manor-stone-900 mb-4" data-depth="2">
                  Wine Valley
                </h3>
                <p className="font-serif text-manor-stone-700" data-depth="1">
                  Explore the renowned wine routes of the Swartland region.
                </p>
              </div>
            </Card3D>
          </div>
        </section>

        {/* Combined Example */}
        <section>
          <h2 className="font-display text-4xl text-manor-stone-900 mb-8">
            Combined Experience
          </h2>
          <Card3D intensity={0.5} glare className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-manor-olive-500 to-manor-olive-700 rounded-2xl p-12 text-white shadow-luxury">
              <h3 className="font-display text-5xl mb-6" data-depth="2">
                Book Your Stay
              </h3>
              <p className="font-serif text-xl mb-8 max-w-2xl" data-depth="1">
                Experience the perfect blend of luxury, comfort, and{' '}
                <MagneticLink 
                  href="/location" 
                  className="text-manor-brass-300 font-semibold border-b-2 border-manor-brass-300"
                  underlineColor="manor-brass-300"
                >
                  natural beauty
                </MagneticLink>
                {' '}in the heart of Riebeek West.
              </p>
              <div className="flex gap-6" data-depth="2">
                <MagneticButton variant="primary" size="lg" href="/rooms">
                  View Rooms
                </MagneticButton>
                <MagneticButton variant="outline" size="lg" href="/contact">
                  Contact Us
                </MagneticButton>
              </div>
            </div>
          </Card3D>
        </section>
      </div>
    </div>
  );
}
