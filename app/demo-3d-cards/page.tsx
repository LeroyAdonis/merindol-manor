import RoomCard3D from '@/components/sections/RoomCard3D';
import ActivityCard3D from '@/components/sections/ActivityCard3D';
import TestimonialCard3D from '@/components/sections/TestimonialCard3D';
import { rooms, activities } from '@/MERINDOL_MANOR_DATA_STRUCTURES';

/**
 * Demo page showcasing all 3D card components
 * This page demonstrates the Awwwards-level interactive cards
 */
export default function Demo3DCardsPage() {
  // Sample testimonials data
  const testimonials = [
    {
      guestName: 'Sarah Johnson',
      guestLocation: 'London, UK',
      guestPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      content: 'Merindol Manor exceeded all expectations. The attention to detail, the stunning views, and the warm hospitality made our stay truly unforgettable. A hidden gem in the Riebeek Valley!',
      rating: 5,
      stayDate: 'October 2024',
    },
    {
      guestName: 'Michael Chen',
      guestLocation: 'Singapore',
      content: 'The perfect blend of luxury and comfort. The Chenin Room was absolutely beautiful, and waking up to mountain views was magical. Highly recommend for a romantic getaway.',
      rating: 5,
      stayDate: 'September 2024',
    },
    {
      guestName: 'Emma Thompson',
      guestLocation: 'Cape Town, South Africa',
      guestPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      content: 'We celebrated our anniversary at Merindol Manor and it was perfect. The staff went above and beyond, the food was exquisite, and the atmosphere was incredibly romantic.',
      rating: 5,
      stayDate: 'November 2024',
    },
  ];

  return (
    <div className="min-h-screen bg-manor-stone-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-manor-olive-600 to-manor-olive-700 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-display font-light mb-6">
            3D Interactive Cards
          </h1>
          <p className="text-xl lg:text-2xl font-light text-manor-olive-100 mb-4">
            Awwwards-Level Components for Merindol Manor
          </p>
          <p className="text-sm text-manor-olive-200 max-w-2xl mx-auto">
            Featuring mouse-follow tilt effects, parallax depth layers, spring animations, and touch support
          </p>
        </div>
      </section>

      {/* Room Cards Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-display font-light text-manor-stone-900 mb-4">
              Room Cards 3D
            </h2>
            <p className="text-lg text-manor-stone-700 max-w-2xl mx-auto">
              Luxury room cards with parallax layers, elevated shadows, and smooth spring physics
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.slice(0, 3).map((room, index) => (
              <RoomCard3D key={room.id} room={room} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Activity Cards Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-display font-light text-manor-stone-900 mb-4">
              Activity Cards 3D
            </h2>
            <p className="text-lg text-manor-stone-700 max-w-2xl mx-auto">
              Interactive activity cards with floating icons, particle effects, and depth layers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {activities.slice(0, 8).map((activity, index) => (
              <ActivityCard3D key={activity.id} activity={activity} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Cards Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-manor-stone-100 to-manor-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-display font-light text-manor-stone-900 mb-4">
              Testimonial Cards 3D
            </h2>
            <p className="text-lg text-manor-stone-700 max-w-2xl mx-auto">
              Elegant testimonial cards with floating quote marks and guest photos with depth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard3D
                key={index}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-manor-stone-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-display font-light mb-4">
              Technical Features
            </h2>
            <p className="text-lg text-manor-stone-300">
              Production-ready components built with modern best practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Smooth 60fps',
                description: 'GPU-accelerated transforms with will-change optimization',
                icon: '⚡',
              },
              {
                title: 'Spring Physics',
                description: 'Organic movement with Framer Motion spring animations',
                icon: '🎯',
              },
              {
                title: 'Touch Support',
                description: 'Full mobile compatibility with touch gesture tracking',
                icon: '📱',
              },
              {
                title: 'Parallax Depth',
                description: '3D layers with configurable depth and intensity',
                icon: '🎨',
              },
              {
                title: 'Accessibility',
                description: 'Respects prefers-reduced-motion user preferences',
                icon: '♿',
              },
              {
                title: 'TypeScript',
                description: 'Full type safety with strict mode compliance',
                icon: '🔒',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-manor-stone-800 rounded-lg p-6 border border-manor-stone-700 hover:border-manor-brass-500 transition-colors duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-manor-stone-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Guide */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-display font-light text-manor-stone-900 mb-4">
              Implementation Guide
            </h2>
            <p className="text-lg text-manor-stone-700">
              How to use the 3D card components in your project
            </p>
          </div>

          <div className="space-y-8">
            {/* Card3D Base Component */}
            <div className="bg-white rounded-lg p-8 shadow-card border border-manor-stone-200">
              <h3 className="text-2xl font-display font-semibold text-manor-stone-900 mb-4">
                Card3D Base Component
              </h3>
              <p className="text-manor-stone-700 mb-4">
                The reusable 3D tilt card foundation with configurable intensity and effects:
              </p>
              <pre className="bg-manor-stone-900 text-manor-stone-100 p-4 rounded-lg overflow-x-auto text-sm">
{`import Card3D, { Card3DLayer } from '@/components/ui/Card3D';

<Card3D intensity={0.6} glare={true} scale={1.03} maxRotation={12}>
  <Card3DLayer depth={0}>Background</Card3DLayer>
  <Card3DLayer depth={1}>Content</Card3DLayer>
  <Card3DLayer depth={2}>Foreground</Card3DLayer>
</Card3D>`}
              </pre>
            </div>

            {/* Props Documentation */}
            <div className="bg-white rounded-lg p-8 shadow-card border border-manor-stone-200">
              <h3 className="text-2xl font-display font-semibold text-manor-stone-900 mb-4">
                Props Reference
              </h3>
              <div className="space-y-4">
                <div>
                  <code className="text-manor-brass-600 font-semibold">intensity</code>
                  <span className="text-manor-stone-600"> (0-1, default: 0.5)</span>
                  <p className="text-manor-stone-700 mt-1">Controls tilt sensitivity. Higher = more dramatic effect.</p>
                </div>
                <div>
                  <code className="text-manor-brass-600 font-semibold">glare</code>
                  <span className="text-manor-stone-600"> (boolean, default: true)</span>
                  <p className="text-manor-stone-700 mt-1">Enables the shine/glare overlay effect on hover.</p>
                </div>
                <div>
                  <code className="text-manor-brass-600 font-semibold">scale</code>
                  <span className="text-manor-stone-600"> (number, default: 1.02)</span>
                  <p className="text-manor-stone-700 mt-1">Hover scale multiplier for lift effect.</p>
                </div>
                <div>
                  <code className="text-manor-brass-600 font-semibold">maxRotation</code>
                  <span className="text-manor-stone-600"> (degrees, default: 15)</span>
                  <p className="text-manor-stone-700 mt-1">Maximum rotation angle in degrees.</p>
                </div>
              </div>
            </div>

            {/* Performance Tips */}
            <div className="bg-manor-brass-50 border border-manor-brass-200 rounded-lg p-8">
              <h3 className="text-2xl font-display font-semibold text-manor-stone-900 mb-4">
                ⚡ Performance Tips
              </h3>
              <ul className="space-y-2 text-manor-stone-700">
                <li className="flex items-start gap-2">
                  <span className="text-manor-brass-600">•</span>
                  <span>All transforms use GPU acceleration (transform, not top/left)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-manor-brass-600">•</span>
                  <span>Spring physics are optimized with Framer Motion</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-manor-brass-600">•</span>
                  <span>Depth layers use translateZ for true 3D perspective</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-manor-brass-600">•</span>
                  <span>Animations respect prefers-reduced-motion</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-6 bg-manor-olive-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-display font-light mb-4">
            Ready to Integrate?
          </h2>
          <p className="text-manor-olive-100 mb-8">
            All components are production-ready and fully typed with TypeScript.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/accommodation"
              className="bg-white text-manor-olive-700 px-8 py-3 rounded-md font-semibold hover:bg-manor-stone-100 transition-colors duration-300"
            >
              View Rooms (Live)
            </a>
            <a
              href="/activities"
              className="border-2 border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-manor-olive-700 transition-colors duration-300"
            >
              View Activities (Live)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
