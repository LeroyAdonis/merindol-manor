"use client";

import Link from "next/link";
import { contactInfo, navigation } from "@/MERINDOL_MANOR_DATA_STRUCTURES";
import { Phone, Mail, MapPin, Instagram, Facebook, Star } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-manor-stone-900 text-white relative overflow-hidden" role="contentinfo">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-manor-brass-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-manor-olive-500 rounded-full blur-3xl" />
      </div>

      <div className="container-custom py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-display font-light mb-2">
                Merindol Manor
              </h3>
              <div className="w-16 h-0.5 bg-gradient-to-r from-manor-brass-500 to-transparent" />
            </div>
            <p className="text-manor-stone-300 text-sm leading-relaxed">
              A luxury boutique guest house in the heart of Riebeek West, where timeless elegance meets warm hospitality.
            </p>
            
            {/* Newsletter */}
            <div>
              <p className="text-sm text-manor-stone-400 mb-2">Stay Updated</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()} aria-label="Newsletter signup">
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded text-sm focus:outline-none focus:border-manor-brass-500 transition-colors"
                  aria-required="true"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-manor-brass-500 hover:bg-manor-brass-600 rounded text-sm font-medium transition-colors"
                  aria-label="Subscribe to newsletter"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-manor-brass-300">Quick Links</h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {navigation.slice(0, 6).map((item) => (
                  item.external ? (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-manor-stone-300 hover:text-manor-brass-400 transition-colors text-sm inline-flex items-center group"
                        aria-label={`Visit ${item.label}`}
                      >
                        <span className="w-0 h-px bg-manor-brass-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2" aria-hidden="true" />
                        {item.label}
                      </a>
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-manor-stone-300 hover:text-manor-brass-400 transition-colors text-sm inline-flex items-center group"
                        aria-label={`Navigate to ${item.label}`}
                      >
                        <span className="w-0 h-px bg-manor-brass-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2" aria-hidden="true" />
                        {item.label}
                      </Link>
                    </li>
                  )
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-manor-brass-300">Contact</h4>
            <ul className="space-y-4" aria-label="Contact information">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-manor-brass-400" aria-hidden="true" />
                <span className="text-manor-stone-300 leading-relaxed">
                  {contactInfo.address.street}<br />
                  {contactInfo.address.city}, {contactInfo.address.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 flex-shrink-0 text-manor-brass-400" aria-hidden="true" />
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-manor-stone-300 hover:text-manor-brass-400 transition-colors"
                  aria-label={`Call us at ${contactInfo.phone}`}
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 flex-shrink-0 text-manor-brass-400" aria-hidden="true" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-manor-stone-300 hover:text-manor-brass-400 transition-colors"
                  aria-label={`Email us at ${contactInfo.email}`}
                >
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Awards */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-manor-brass-300">Connect</h4>
            <div className="flex gap-3 mb-8" role="group" aria-label="Social media links">
              {contactInfo.social.instagram && (
                <a
                  href={contactInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-manor-brass-500 rounded-full transition-all duration-300 hover:scale-110"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </a>
              )}
              {contactInfo.social.facebook && (
                <a
                  href={contactInfo.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-manor-brass-500 rounded-full transition-all duration-300 hover:scale-110"
                  aria-label="Like us on Facebook"
                >
                  <Facebook className="w-5 h-5" aria-hidden="true" />
                </a>
              )}
              {contactInfo.social.tripadvisor && (
                <a
                  href={contactInfo.social.tripadvisor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-manor-brass-500 rounded-full transition-all duration-300 hover:scale-110"
                  aria-label="Read reviews on TripAdvisor"
                >
                  <Star className="w-5 h-5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="space-y-3">
              <p className="text-manor-stone-400 text-xs uppercase tracking-wider">Certifications</p>
              <div className="flex flex-wrap gap-2" role="list" aria-label="Our certifications and awards">
                <span className="text-xs text-manor-stone-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10" role="listitem">
                  5-Star Rated
                </span>
                <span className="text-xs text-manor-stone-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10" role="listitem">
                  Eco-Friendly
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 lg:mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-manor-stone-400 text-sm">
            © {currentYear} Merindol Manor. All rights reserved.
          </p>
          <nav className="flex gap-6 text-sm" aria-label="Legal links">
            <Link href="/privacy" className="text-manor-stone-400 hover:text-manor-brass-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-manor-stone-400 hover:text-manor-brass-400 transition-colors">
              Terms of Service
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
