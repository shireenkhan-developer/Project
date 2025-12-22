"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, DOCTOR_INFO } from "@/lib/constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle navigation with hash scrolling
  const handleHashNavigation = (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (e) {
      e.preventDefault();
    }
    
    // Close mobile menu
    setIsOpen(false);
    
    const hash = href.split('#')[1];
    
    // If we're on a different page, use window.location for reliable hash navigation
    if (pathname !== '/' && href.startsWith('/#')) {
      window.location.href = href;
      return;
    }
    
    // On the same page, scroll to element with retry logic for lazy-loaded components
    if (hash) {
      scrollToHash(hash);
    } else {
      router.push(href);
    }
  };

  // Helper function to scroll to hash with retry logic for lazy-loaded components
  const scrollToHash = (hash: string) => {
    if (!hash) return;
    
    // Update URL hash
    window.location.hash = hash;
    
    const scrollToElement = (retries = 0) => {
      const element = document.querySelector(`#${hash}`);
      if (element) {
        // Account for fixed navbar height
        const navbarHeight = 80;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - navbarHeight);

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      } else if (retries < 15) {
        // Retry up to 15 times (1.5 seconds total) waiting for lazy-loaded components
        setTimeout(() => scrollToElement(retries + 1), 100);
      }
    };
    
    // Start scrolling immediately, with retries
    scrollToElement();
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg py-3" : "bg-white/95 backdrop-blur-sm py-4"
      }`}
    >
      <div className="container-main">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <a href="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink to-rose flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-xl">{DOCTOR_INFO.initials}</span>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-text-dark">{DOCTOR_INFO.name}</h1>
              <p className="text-xs text-text-gray">Dermatologist</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-text-gray hover:text-rose font-medium transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-rose transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <a
              href="/#appointment"
              className="inline-flex items-center gap-2 bg-rose text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all hover:scale-105 shadow-md"
            >
              <Calendar className="w-5 h-5" />
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg bg-pink text-rose cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('/#')) {
                        handleHashNavigation(link.href, e);
                      } else {
                        setIsOpen(false);
                      }
                    }}
                    className="block py-2 px-4 text-text-gray hover:text-rose hover:bg-pink rounded-lg transition-colors font-medium"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="/#appointment"
                  onClick={(e) => handleHashNavigation("/#appointment", e)}
                  className="block text-center bg-rose text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-md"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Book Appointment
                  </div>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

