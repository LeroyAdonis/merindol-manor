# Skill: Contact Form Component

## Purpose
Build a production-ready contact form with validation, loading states, and heritage boutique styling for Merindol Manor guest inquiries.

## Target Agent
Coder Agent, Frontend Designer Agent

## Priority
P0 - CRITICAL (Core feature)

## Required Capabilities
- Form validation (email, required fields)
- Loading and submission states
- Error handling and display
- Heritage boutique styling with Cream/Stone/Olive palette
- Accessibility (ARIA, keyboard navigation)
- Responsive design
- Multiple inquiry types

## Deliverables
- `src/components/features/ContactForm.tsx`
- Form validation hook (if needed)
- Success/error state handling
- Proper TypeScript types

## Implementation Steps

1. **Setup Form Structure**
```tsx
<div className="bg-cream rounded-lg p-8 max-w-2xl mx-auto">
  <form onSubmit={handleSubmit}>
    {/* Form fields */}
  </form>
</div>
```

2. **Add Form Fields**
- Name input (required, full name)
- Email input (required, email validation)
- Phone number (optional)
- Inquiry type select (required):
  - General Inquiry
  - Booking Question
  - Special Requests
  - Group Reservations
  - Wedding/Events
- Subject input (required)
- Message textarea (required, min 20 characters)
- Privacy policy checkbox (required)

3. **Implement Validation**
- Use React state for form values
- Validate on blur and submit
- Display error messages in Terracotta
- Real-time validation for email format

4. **Add States**
- Idle (initial state)
- Loading (spinner or "Sending..." text)
- Success (success message with response time)
- Error (error message with retry option)

5. **Apply Design System**
- Use `bg-cream` for form background
- Use `bg-stone` for input backgrounds
- Use `text-charcoal` for labels
- Use `border-olive/50` for focus states
- Use `text-terracotta` for error messages
- Use Manor Olive for submit button

6. **Add Accessibility**
- Proper `<label>` elements with `htmlFor`
- `aria-invalid` on invalid inputs
- `aria-describedby` for error messages
- Fieldset/legend for form grouping
- Keyboard navigation support
- Focus visible states

## Success Metrics
- Form validates all required fields
- Loading state displays during submission
- Success/error messages display clearly
- Fully accessible (keyboard, screen reader)
- Works on mobile devices
- Matches heritage boutique aesthetic
- Form submission works without page reload

## Effort Estimate
8-12 hours

## Dependencies
- Button component (primary variant with Olive background)
- Form validation library (optional, can use React hooks)
- Existing color tokens

## Design System Notes

**Colors to use:**
- Form background: `bg-cream` (#FDF8F3)
- Input background: `bg-stone` (#E8E0D5)
- Input border: `border-charcoal/20` (#2C2C2C with opacity)
- Input focus: `border-olive ring-2 ring-olive/20`
- Label: `text-charcoal font-medium`
- Placeholder: `text-charcoal/50`
- Error text: `text-terracotta`
- Error border: `border-terracotta`
- Submit button: `bg-olive text-cream hover:bg-olive/90`
- Submit button disabled: `bg-stone text-charcoal/50 cursor-not-allowed`

**Typography:**
- Form title: Crimson Pro semibold (600), 2xl
- Labels: Inter medium (500), base, text-charcoal
- Inputs: Inter regular (400), base, text-charcoal
- Error messages: Inter regular (400), sm, text-terracotta
- Success message: Inter regular (400), base, text-olive
- Button: Inter semibold (600)

**Spacing:**
- Form padding: `p-8 md:p-12`
- Field spacing: `space-y-6`
- Input padding: `px-4 py-3`
- Error message margin: `mt-2`

**States:**
- Default: Clean, ready for input
- Focus: Olive border and ring
- Error: Terracotta border and text
- Disabled: `opacity-50 cursor-not-allowed`
- Loading: Show spinner or "Sending..." text
- Success: Green checkmark with message
- Error: Red X with message and retry button

## Example Code Pattern

```tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { Send, CheckCircle, XCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  subject: string;
  message: string;
  privacyPolicy: boolean;
}

export const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    inquiryType: '',
    subject: '',
    message: '',
    privacyPolicy: false
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.inquiryType) newErrors.inquiryType = 'Please select an inquiry type';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    }
    if (!formData.privacyPolicy) {
      newErrors.privacyPolicy = 'You must accept the privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      // API call to submit form
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiryType: '',
        subject: '',
        message: '',
        privacyPolicy: false
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
    // Clear error for this field
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-cream rounded-lg overflow-hidden shadow-sm">
      <div className="p-8 md:p-12">
        <header className="mb-8">
          <h2 className="font-crimson text-3xl font-bold text-charcoal mb-2">
            Get in Touch
          </h2>
          <p className="text-charcoal/80 text-lg">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </header>

        {submitStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-olive/10 border border-olive/20 rounded-lg flex items-start gap-3"
          >
            <CheckCircle className="w-5 h-5 text-olive flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-charcoal">Message Sent!</h3>
              <p className="text-sm text-charcoal/80 mt-1">
                Thank you for contacting us. We'll get back to you within 24 hours.
              </p>
            </div>
          </motion.div>
        )}

        {submitStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-terracotta/10 border border-terracotta/20 rounded-lg flex items-start gap-3"
          >
            <XCircle className="w-5 h-5 text-terracotta flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-charcoal">Something went wrong</h3>
              <p className="text-sm text-charcoal/80 mt-1">
                Please try again or contact us directly at info@merindol-manor.com
              </p>
            </div>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-stone border rounded-lg text-charcoal placeholder-charcoal/50 transition-colors ${
                errors.name
                  ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/20'
                  : 'border-charcoal/20 focus:border-olive focus:ring-olive/20'
              } focus:outline-none focus:ring-2`}
              placeholder="Jean Dupont"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-2 text-sm text-terracotta">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-stone border rounded-lg text-charcoal placeholder-charcoal/50 transition-colors ${
                errors.email
                  ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/20'
                  : 'border-charcoal/20 focus:border-olive focus:ring-olive/20'
              } focus:outline-none focus:ring-2`}
              placeholder="jean@example.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <p id="email-error" className="mt-2 text-sm text-terracotta">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
              Phone Number (Optional)
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-stone border border-charcoal/20 rounded-lg text-charcoal placeholder-charcoal/50 focus:border-olive focus:ring-2 focus:ring-olive/20 focus:outline-none transition-colors"
              placeholder="+33 4 90 00 00 00"
            />
          </div>

          {/* Inquiry Type */}
          <div>
            <label htmlFor="inquiryType" className="block text-sm font-medium text-charcoal mb-2">
              Inquiry Type *
            </label>
            <select
              id="inquiryType"
              name="inquiryType"
              value={formData.inquiryType}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-stone border rounded-lg text-charcoal transition-colors ${
                errors.inquiryType
                  ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/20'
                  : 'border-charcoal/20 focus:border-olive focus:ring-olive/20'
              } focus:outline-none focus:ring-2`}
              aria-invalid={!!errors.inquiryType}
              aria-describedby={errors.inquiryType ? 'inquiry-type-error' : undefined}
            >
              <option value="">Select an inquiry type</option>
              <option value="general">General Inquiry</option>
              <option value="booking">Booking Question</option>
              <option value="special">Special Requests</option>
              <option value="group">Group Reservations</option>
              <option value="wedding">Wedding & Events</option>
            </select>
            {errors.inquiryType && (
              <p id="inquiry-type-error" className="mt-2 text-sm text-terracotta">
                {errors.inquiryType}
              </p>
            )}
          </div>

          {/* Subject */}
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-charcoal mb-2">
              Subject *
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-stone border rounded-lg text-charcoal placeholder-charcoal/50 transition-colors ${
                errors.subject
                  ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/20'
                  : 'border-charcoal/20 focus:border-olive focus:ring-olive/20'
              } focus:outline-none focus:ring-2`}
              placeholder="How can we help you?"
              aria-invalid={!!errors.subject}
              aria-describedby={errors.subject ? 'subject-error' : undefined}
            />
            {errors.subject && (
              <p id="subject-error" className="mt-2 text-sm text-terracotta">
                {errors.subject}
              </p>
            )}
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className={`w-full px-4 py-3 bg-stone border rounded-lg text-charcoal placeholder-charcoal/50 resize-none transition-colors ${
                errors.message
                  ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/20'
                  : 'border-charcoal/20 focus:border-olive focus:ring-olive/20'
              } focus:outline-none focus:ring-2`}
              placeholder="Tell us more about your inquiry..."
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && (
              <p id="message-error" className="mt-2 text-sm text-terracotta">
                {errors.message}
              </p>
            )}
          </div>

          {/* Privacy Policy */}
          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="privacyPolicy"
                checked={formData.privacyPolicy}
                onChange={handleChange}
                className="mt-1 w-4 h-4 text-olive border-charcoal/20 rounded focus:ring-olive focus:ring-2"
                aria-invalid={!!errors.privacyPolicy}
              />
              <span className="text-sm text-charcoal/80">
                I agree to the{' '}
                <Link href="/privacy" className="text-olive hover:text-terracotta underline">
                  privacy policy
                </Link>
                {' '}and consent to being contacted by Merindol Manor *
              </span>
            </label>
            {errors.privacyPolicy && (
              <p className="mt-2 text-sm text-terracotta">
                {errors.privacyPolicy}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            className="w-full bg-olive text-cream hover:bg-olive/90 disabled:bg-stone disabled:text-charcoal/50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <motion.div
                  className="w-4 h-4 border-2 border-cream/30 border-t-cream rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                Sending...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                Send Message
              </span>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};
```

## Accessibility Checklist

- [ ] Proper `<label>` elements with `htmlFor` for all inputs
- [ ] `aria-invalid` on invalid inputs
- [ ] `aria-describedby` linking errors to inputs
- [ ] Fieldset/legend for logical grouping
- [ ] Keyboard navigation works (Tab, Enter, Space)
- [ ] Focus visible states (2px solid Olive outline)
- [ ] Error messages announced to screen readers
- [ ] Form can be completed with keyboard only
- [ ] Sufficient color contrast (WCAG AA)
- [ ] Loading state announced to screen readers
- [ ] Success/error messages are accessible
