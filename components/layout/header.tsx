"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/MERINDOL_MANOR_DATA_STRUCTURES";
import MobileNav from "./mobile-nav";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg" 
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className={`text-2xl lg:text-3xl font-display font-light transition-colors duration-300 ${
              isScrolled ? "text-manor-olive-600" : "text-white"
            }`}>
              <span className="font-light">Merindol</span>
              <span className="font-normal"> Manor</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navigation.map((item) => (
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-sm font-medium tracking-wide uppercase transition-all duration-300 relative group ${
                    isScrolled 
                      ? "text-manor-stone-800 hover:text-manor-olive-600" 
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    isScrolled ? "bg-manor-brass-500" : "bg-white"
                  }`} />
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium tracking-wide uppercase transition-all duration-300 relative group ${
                    isScrolled 
                      ? "text-manor-stone-800 hover:text-manor-olive-600" 
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    isScrolled ? "bg-manor-brass-500" : "bg-white"
                  }`} />
                </Link>
              )
            ))}
            
            {/* Book Now Button */}
            <a
              href="https://book.nightsbridge.com/22916"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-6 py-2.5 rounded font-medium text-sm tracking-wide uppercase transition-all duration-300 ${
                isScrolled
                  ? "bg-manor-brass-500 text-white hover:bg-manor-brass-600 hover:shadow-lg"
                  : "bg-white/10 backdrop-blur-sm text-white border border-white/30 hover:bg-white hover:text-manor-stone-900"
              }`}
            >
              Book Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors duration-300 ${
              isScrolled 
                ? "text-manor-stone-800 hover:text-manor-olive-600" 
                : "text-white hover:text-white/80"
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <MobileNav isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </header>
  );
}
