# Interactive Components - Quick Start Guide

**Get up and running with magnetic buttons and custom cursor in 5 minutes!**

---

## 🚀 Setup (Already Done!)

The components are already integrated into your app. The setup in `app/layout.tsx` provides:
- ✅ Custom cursor globally
- ✅ Cursor context for all components
- ✅ Automatic touch device detection

---

## 📖 Basic Usage

### 1. Add a Magnetic Button

```tsx
import MagneticButton from '@/components/ui/MagneticButton';

export default function MyPage() {
  return (
    <MagneticButton variant="primary" size="lg">
      Book Now
    </MagneticButton>
  );
}
```

**That's it!** The button now has:
- ✨ Magnetic attraction to cursor
- 🎭 Text parallax effect
- 💫 Hover animations

---

### 2. Add a Magnetic Link

```tsx
import MagneticLink from '@/components/ui/MagneticLink';

export default function MyPage() {
  return (
    <p>
      Visit our{' '}
      <MagneticLink href="/rooms" cursorText="Explore">
        luxury rooms
      </MagneticLink>
    </p>
  );
}
```

**Now you have:**
- ✨ Subtle magnetic effect
- 📏 Animated underline
- 🖱️ Custom cursor on hover

---

### 3. Control the Cursor

```tsx
import { useCursor } from '@/hooks/useCursor';

export default function MyComponent() {
  const { setCursorVariant, setCursorText, resetCursor } = useCursor();
  
  return (
    <div
      onMouseEnter={() => {
        setCursorVariant('hover');
        setCursorText('Click');
      }}
      onMouseLeave={() => resetCursor()}
    >
      Hover me!
    </div>
  );
}
```

---

## 🎨 Button Variants

```tsx
// Primary - Call to action
<MagneticButton variant="primary">
  Book Now
</MagneticButton>

// Secondary - Alternative action
<MagneticButton variant="secondary">
  Learn More
</MagneticButton>

// Outline - Tertiary action
<MagneticButton variant="outline">
  Contact Us
</MagneticButton>
```

---

## 📏 Button Sizes

```tsx
<MagneticButton size="sm">Small</MagneticButton>
<MagneticButton size="md">Medium</MagneticButton>
<MagneticButton size="lg">Large</MagneticButton>
```

---

## 🔗 Button as Link

```tsx
// Button that navigates
<MagneticButton href="/rooms" variant="primary">
  View Rooms
</MagneticButton>

// Opens in new tab
<MagneticButton 
  href="https://booking.example.com"
  variant="secondary"
>
  Book External
</MagneticButton>
```

---

## 🖱️ Cursor Variants

```tsx
const { setCursorVariant } = useCursor();

// Available variants:
setCursorVariant('default');  // Normal cursor
setCursorVariant('hover');    // Scaled up, brass color
setCursorVariant('click');    // Shrinks on click
setCursorVariant('drag');     // Drag style, olive color
setCursorVariant('view');     // Large with text
setCursorVariant('hidden');   // Hidden completely
```

---

## 🎯 Common Patterns

### Hero Section CTA
```tsx
<section className="hero">
  <h1>Welcome to Merindol Manor</h1>
  <p>Luxury accommodation in the heart of wine country</p>
  
  <div className="flex gap-4">
    <MagneticButton variant="primary" size="lg" href="/rooms">
      Book Your Stay
    </MagneticButton>
    <MagneticButton variant="outline" size="lg" href="/tours">
      Virtual Tour
    </MagneticButton>
  </div>
</section>
```

### Navigation Links
```tsx
<nav>
  <MagneticLink href="/accommodation">Accommodation</MagneticLink>
  <MagneticLink href="/dining">Dining</MagneticLink>
  <MagneticLink href="/activities">Activities</MagneticLink>
  <MagneticLink href="/contact">Contact</MagneticLink>
</nav>
```

### Image Gallery with Custom Cursor
```tsx
function Gallery() {
  const { setCursorVariant, setCursorText, resetCursor } = useCursor();
  
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((img) => (
        <div
          key={img.id}
          onMouseEnter={() => {
            setCursorVariant('view');
            setCursorText('View');
          }}
          onMouseLeave={() => resetCursor()}
          onClick={() => openLightbox(img)}
        >
          <img src={img.src} alt={img.alt} />
        </div>
      ))}
    </div>
  );
}
```

### Form Submit Button
```tsx
<form onSubmit={handleSubmit}>
  {/* Form fields */}
  
  <MagneticButton 
    variant="primary" 
    size="lg"
    onClick={handleSubmit}
  >
    Send Message
  </MagneticButton>
</form>
```

### Combined with 3D Card
```tsx
import Card3D from '@/components/ui/Card3D';
import MagneticButton from '@/components/ui/MagneticButton';

<Card3D intensity={0.7} glare>
  <div className="bg-white rounded-2xl p-8">
    <h3 className="text-2xl mb-4" data-depth="2">
      Luxury Suite
    </h3>
    <p className="mb-6" data-depth="1">
      Experience ultimate comfort
    </p>
    <MagneticButton variant="primary" href="/rooms/luxury-suite">
      Book Now
    </MagneticButton>
  </div>
</Card3D>
```

---

## 🎨 Styling & Customization

### Custom Classes
```tsx
<MagneticButton 
  className="shadow-2xl hover:shadow-3xl"
  variant="primary"
>
  Custom Styled
</MagneticButton>

<MagneticLink 
  className="text-manor-olive-600 font-bold"
  href="/special"
>
  Custom Link
</MagneticLink>
```

### Disable Magnetic Effect
```tsx
<MagneticButton magnetic={false}>
  Standard Button
</MagneticButton>

<MagneticLink magnetic={false} href="/page">
  Standard Link
</MagneticLink>
```

### Custom Underline Color
```tsx
<MagneticLink 
  href="/page"
  underlineColor="manor-olive-500"
>
  Green Underline
</MagneticLink>
```

---

## ⚙️ Advanced Usage

### Conditional Cursor Behavior
```tsx
function DynamicComponent({ isLoading }) {
  const { setCursorVariant, resetCursor } = useCursor();
  
  useEffect(() => {
    if (isLoading) {
      setCursorVariant('hidden');
    } else {
      resetCursor();
    }
  }, [isLoading]);
  
  return <div>Content</div>;
}
```

### Cursor State Based on Section
```tsx
function ScrollSection() {
  const { setCursorVariant, setCursorText, resetCursor } = useCursor();
  const sectionRef = useRef<HTMLElement>(null);
  
  return (
    <>
      <section
        ref={sectionRef}
        onMouseEnter={() => {
          setCursorVariant('view');
          setCursorText('Scroll');
        }}
        onMouseLeave={() => resetCursor()}
      >
        Scrollable content
      </section>
    </>
  );
}
```

### Button with Custom Handler
```tsx
function BookingButton() {
  const [loading, setLoading] = useState(false);
  
  const handleBooking = async () => {
    setLoading(true);
    await bookRoom();
    setLoading(false);
  };
  
  return (
    <MagneticButton
      variant="primary"
      onClick={handleBooking}
      className={loading ? 'opacity-50 cursor-wait' : ''}
    >
      {loading ? 'Booking...' : 'Book Now'}
    </MagneticButton>
  );
}
```

---

## 🐛 Troubleshooting

### Cursor not showing?
```tsx
// Make sure CursorProvider wraps your app in layout.tsx
<CursorProvider>
  <CustomCursor />
  {children}
</CursorProvider>
```

### Magnetic effect not working?
```tsx
// Check if magnetic prop is set to true (default)
<MagneticButton magnetic={true}>Button</MagneticButton>

// Check for reduced motion preference
// The effect auto-disables for accessibility
```

### TypeScript errors?
```tsx
// Make sure you're using the correct prop types
interface MagneticButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  magnetic?: boolean;
}
```

---

## 📱 Mobile Considerations

The components are mobile-friendly:
- ✅ Custom cursor **auto-hides** on touch devices
- ✅ Buttons work normally with tap
- ✅ Magnetic effect only applies to mouse/trackpad
- ✅ All animations respect `prefers-reduced-motion`

```tsx
// No special code needed - it's automatic!
<MagneticButton variant="primary">
  Works on Mobile Too!
</MagneticButton>
```

---

## 🎓 Pro Tips

### 1. Use Primary Sparingly
```tsx
// ✅ Good - One primary CTA per section
<MagneticButton variant="primary">Book Now</MagneticButton>
<MagneticButton variant="outline">Learn More</MagneticButton>

// ❌ Avoid - Too many primary buttons
<MagneticButton variant="primary">Button 1</MagneticButton>
<MagneticButton variant="primary">Button 2</MagneticButton>
<MagneticButton variant="primary">Button 3</MagneticButton>
```

### 2. Cursor Text Should Be Short
```tsx
// ✅ Good
setCursorText('View');
setCursorText('Click');
setCursorText('Drag');

// ❌ Avoid - Too long
setCursorText('Click here to view more');
```

### 3. Reset Cursor on Component Unmount
```tsx
function MyComponent() {
  const { setCursorVariant, resetCursor } = useCursor();
  
  useEffect(() => {
    return () => resetCursor(); // Cleanup
  }, []);
  
  return <div>Content</div>;
}
```

### 4. Combine with Other Interactive Elements
```tsx
<Card3D intensity={0.7} glare>
  <MagneticButton variant="primary">
    Book Now
  </MagneticButton>
</Card3D>
```

---

## 📚 Next Steps

1. **Try the demo**: Visit `/interactive-demo` to see all components in action
2. **Read full docs**: Check `INTERACTIVE_COMPONENTS_README.md` for details
3. **Visual guide**: See `COMPONENTS_VISUAL_GUIDE.md` for diagrams
4. **Experiment**: Start adding components to your pages!

---

## 🔗 Quick Links

- [Full Documentation](./INTERACTIVE_COMPONENTS_README.md)
- [Visual Guide](./COMPONENTS_VISUAL_GUIDE.md)
- [Demo Page](/interactive-demo)
- [3D Cards Guide](./CARD3D_README.md)

---

## 💡 Example: Complete Page

```tsx
import MagneticButton from '@/components/ui/MagneticButton';
import MagneticLink from '@/components/ui/MagneticLink';
import Card3D from '@/components/ui/Card3D';
import { useCursor } from '@/hooks/useCursor';

export default function RoomsPage() {
  const { setCursorVariant, setCursorText, resetCursor } = useCursor();
  
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero py-32">
        <h1 className="text-6xl font-display mb-6">Our Rooms</h1>
        <p className="text-xl mb-8">Luxury accommodation awaits</p>
        <MagneticButton variant="primary" size="lg" href="/booking">
          Book Your Stay
        </MagneticButton>
      </section>
      
      {/* Room Cards */}
      <section className="py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <Card3D intensity={0.7} glare>
            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-2xl mb-4" data-depth="2">
                Deluxe Suite
              </h3>
              <p className="mb-6" data-depth="1">
                From R2,500/night
              </p>
              <MagneticButton variant="primary" href="/rooms/deluxe">
                View Details
              </MagneticButton>
            </div>
          </Card3D>
          
          {/* More cards... */}
        </div>
      </section>
      
      {/* Gallery */}
      <section className="py-20">
        <h2 className="text-4xl font-display mb-12">Gallery</h2>
        <div className="grid grid-cols-3 gap-4">
          {galleryImages.map((img) => (
            <div
              key={img.id}
              className="relative aspect-square overflow-hidden rounded-lg"
              onMouseEnter={() => {
                setCursorVariant('view');
                setCursorText('View');
              }}
              onMouseLeave={() => resetCursor()}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>
      
      {/* Footer Links */}
      <footer className="py-12">
        <nav className="flex gap-8">
          <MagneticLink href="/about">About</MagneticLink>
          <MagneticLink href="/contact">Contact</MagneticLink>
          <MagneticLink href="/terms">Terms</MagneticLink>
        </nav>
      </footer>
    </div>
  );
}
```

---

**You're ready to create Awwwards-level interactions!** 🎉

Start with simple buttons and links, then experiment with cursor control for more advanced effects.
