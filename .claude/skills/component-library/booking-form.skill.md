# Skill: Booking Form Component

## Purpose
Build a production-ready booking inquiry form for Merindol Manor with validation, loading states, and heritage boutique styling.

## Target Agent
Coder Agent, Frontend Designer Agent

## Priority
P0 - CRITICAL (Core feature)

## Required Capabilities
- Multi-step booking process (dates, guests, details)
- Form validation (required fields, email, date range)
- Loading and submission states
- Error handling and display
- Heritage boutique styling with Cream/Stone/Olive palette
- Accessibility (ARIA, keyboard navigation)
- Responsive design
- Date picker integration

## Deliverables
- `src/components/features/BookingForm.tsx`
- Form validation hook
- Success/error state handling
- Proper TypeScript types
- Date range picker integration

## Implementation Steps

1. **Setup Multi-Step Form Structure**
```tsx
<WizardForm currentStep={step} onStepChange={setStep}>
  {/* Step 1: Dates & Guests */}
  {/* Step 2: Room Selection */}
  {/* Step 3: Contact Details */}
  {/* Step 4: Review & Confirm */}
</WizardForm>
```

2. **Add Form Fields by Step**

**Step 1 - Dates & Guests:**
- Check-in date (date picker)
- Check-out date (date picker, min 1 night)
- Number of guests (select: 1-10)
- Number of rooms (select: 1-5)

**Step 2 - Room Preference:**
- Room type select (Suite, Double, Single)
- Special requests (textarea)

**Step 3 - Contact Details:**
- Full name (required)
- Email (required, email validation)
- Phone number (required)
- Country (select)

**Step 4 - Review:**
- Summary of booking
- Terms & conditions checkbox
- Submit button

3. **Implement Validation**
- Use React state for form values
- Validate on blur and step change
- Display error messages in Charcoal/Terracotta
- Prevent step progression with errors

4. **Add States**
- Idle (initial state)
- Loading (spinner or button text change)
- Success (success message with confirmation number)
- Error (error message with retry option)

5. **Apply Design System**
- Use `bg-cream` for form background
- Use `bg-stone` for input backgrounds
- Use `text-charcoal` for labels
- Use `border-olive/50` for focus states
- Use `text-terracotta` for error messages
- Use Manor Olive for primary CTAs

6. **Add Accessibility**
- Proper `<label>` elements with `htmlFor`
- Fieldset/legend for step grouping
- `aria-invalid` on invalid inputs
- `aria-describedby` for error messages
- Keyboard navigation support
- Focus management on step changes

## Success Metrics
- Form validates all required fields
- Loading state displays during submission
- Success/error messages display clearly
- Date picker is functional and accessible
- Multi-step flow is intuitive
- Fully accessible (keyboard, screen reader)
- Works on mobile devices
- Matches heritage boutique aesthetic

## Effort Estimate
12-16 hours

## Dependencies
- Date picker library (react-day-picker or date-fns)
- Button component (primary variant)
- Form validation library (react-hook-form or Zod)
- Existing color tokens

## Design System Notes

**Colors:**
- Form background: `bg-cream`
- Step indicators: Active `bg-olive`, Completed `bg-olive`, Pending `bg-stone`
- Input background: `bg-stone`
- Input border: `border-charcoal/20`
- Input focus: `border-olive ring-2 ring-olive/20`
- Label: `text-charcoal font-medium`
- Error text: `text-terracotta`
- Success text: `text-olive`
- Submit button: `bg-olive text-cream hover:bg-olive/90`

**Typography:**
- Step titles: Crimson Pro semibold (600), 2xl
- Labels: Inter medium (500), base
- Inputs: Inter regular (400), base
- Error messages: Inter regular (400), sm
- Button: Inter semibold (600)

**Spacing:**
- Form padding: `p-8 md:p-12`
- Step spacing: `space-y-8`
- Field spacing: `space-y-6`
- Input padding: `px-4 py-3`

**States:**
- Disabled: `opacity-50 cursor-not-allowed`
- Loading: Show spinner with "Processing..." text
- Success: Green checkmark with confirmation message
- Error: Red X with error message and retry button

**Transitions:**
- Step change: `duration-300 ease-out`
- Input focus: `duration-200`
- Button hover: `duration-200`

## Example Code Pattern

```tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';

interface BookingData {
  checkIn: Date;
  checkOut: Date;
  guests: number;
  rooms: number;
  roomType: string;
  specialRequests: string;
  name: string;
  email: string;
  phone: string;
  country: string;
}

export const BookingForm = () => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    checkIn: new Date(),
    checkOut: new Date(),
    guests: 2,
    rooms: 1,
    roomType: '',
    specialRequests: '',
    name: '',
    email: '',
    phone: '',
    country: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const steps = [
    { title: 'Dates & Guests', icon: '📅' },
    { title: 'Room', icon: '🛏️' },
    { title: 'Contact', icon: '📝' },
    { title: 'Review', icon: '✓' }
  ];

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!bookingData.checkIn) newErrors.checkIn = 'Select check-in date';
      if (!bookingData.checkOut) newErrors.checkOut = 'Select check-out date';
      if (bookingData.checkOut <= bookingData.checkIn) {
        newErrors.checkOut = 'Check-out must be after check-in';
      }
    }

    if (currentStep === 3) {
      if (!bookingData.name.trim()) newErrors.name = 'Name is required';
      if (!bookingData.email.trim()) newErrors.email = 'Email is required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingData.email)) {
        newErrors.email = 'Invalid email address';
      }
      if (!bookingData.phone.trim()) newErrors.phone = 'Phone is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateStep(step)) return;

    setIsSubmitting(true);
    try {
      // API call to submit booking
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-cream rounded-lg overflow-hidden">
      {/* Step Indicators */}
      <div className="flex justify-center p-6 bg-stone">
        {steps.map((s, index) => (
          <div key={index} className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
              index + 1 <= step ? 'bg-olive text-cream' : 'bg-cream/50 text-charcoal/50'
            } font-semibold`}>
              {index + 1 < step ? '✓' : index + 1}
            </div>
            {index < steps.length - 1 && (
              <div className={`w-12 h-0.5 ${
                index + 1 < step ? 'bg-olive' : 'bg-cream/50'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Form Content */}
      <div className="p-8 md:p-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="font-crimson text-2xl font-bold text-charcoal">
                  Select Your Dates
                </h2>
                {/* Date and guest fields */}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="font-crimson text-2xl font-bold text-charcoal">
                  Choose Your Room
                </h2>
                {/* Room selection fields */}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="font-crimson text-2xl font-bold text-charcoal">
                  Your Contact Details
                </h2>
                {/* Contact fields */}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <h2 className="font-crimson text-2xl font-bold text-charcoal">
                  Review Your Booking
                </h2>
                {/* Review summary */}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          {step > 1 && (
            <Button
              variant="secondary"
              onClick={() => setStep(step - 1)}
            >
              Back
            </Button>
          )}
          {step < 4 ? (
            <Button
              variant="primary"
              className="ml-auto bg-olive text-cream"
              onClick={() => {
                if (validateStep(step)) setStep(step + 1);
              }}
            >
              Continue
            </Button>
          ) : (
            <Button
              variant="primary"
              className="ml-auto bg-olive text-cream"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Processing...' : 'Confirm Booking'}
            </Button>
          )}
        </div>
      </div>

      {/* Success/Error States */}
      {submitStatus === 'success' && (
        <div className="p-8 bg-olive/10 text-center">
          <div className="text-4xl mb-4">✓</div>
          <h3 className="font-crimson text-xl font-bold text-charcoal mb-2">
            Booking Confirmed!
          </h3>
          <p className="text-charcoal/80">
            Confirmation #MM{Date.now().toString().slice(-6)}
          </p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="p-8 bg-terracotta/10 text-center">
          <div className="text-4xl mb-4">✕</div>
          <h3 className="font-crimson text-xl font-bold text-charcoal mb-2">
            Booking Failed
          </h3>
          <p className="text-charcoal/80 mb-4">
            Please try again or contact us directly.
          </p>
          <Button
            variant="primary"
            className="bg-terracotta text-cream"
            onClick={() => setSubmitStatus('idle')}
          >
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
};
```

## Accessibility Checklist

- [ ] Proper `<fieldset>` and `<legend>` for step grouping
- [ ] `<label>` elements with `htmlFor` for all inputs
- [ ] `aria-invalid` on invalid inputs
- [ ] `aria-describedby` linking errors to inputs
- [ ] `aria-current="step"` on active step indicator
- [ ] Keyboard navigation between fields
- [ ] Focus management on step changes
- [ ] Error messages are announced to screen readers
- [ ] Form can be completed with keyboard only
- [ ] Sufficient color contrast (WCAG AA)
- [ ] Date picker is accessible
