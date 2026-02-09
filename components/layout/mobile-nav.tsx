"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { navigation } from "@/MERINDOL_MANOR_DATA_STRUCTURES";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          
          {/* Menu */}
          <motion.div
            className="fixed top-24 left-0 right-0 bottom-0 bg-manor-stone-50 z-50 lg:hidden overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <nav className="container-custom py-12">
              <div className="flex flex-col space-y-2">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="block text-2xl font-display font-light text-manor-stone-900 hover:text-manor-olive-600 transition-colors py-4 border-b border-manor-stone-200"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="block text-2xl font-display font-light text-manor-stone-900 hover:text-manor-olive-600 transition-colors py-4 border-b border-manor-stone-200"
                      >
                        {item.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Book Now CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: navigation.length * 0.1 }}
                className="mt-8"
              >
                <a
                  href="https://book.nightsbridge.com/22916"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="block text-center btn-brass w-full"
                >
                  Book Now
                </a>
              </motion.div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
