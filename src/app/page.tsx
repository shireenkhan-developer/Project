"use client";

import { useEffect, lazy, Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

// Lazy load below-the-fold components for faster initial load
const About = lazy(() => import("@/components/About"));
const Education = lazy(() => import("@/components/Education"));
const Services = lazy(() => import("@/components/Services/Services"));
const GallerySection = lazy(() => import("@/components/Gallery/GallerySection"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const AppointmentForm = lazy(() => import("@/components/AppointmentForm"));
const FAQ = lazy(() => import("@/components/FAQ"));
const ClinicInfo = lazy(() => import("@/components/ClinicInfo"));
const Footer = lazy(() => import("@/components/Footer"));

// Minimal loading placeholder
const SectionLoader = () => (
  <div className="py-20 flex justify-center">
    <div className="w-8 h-8 border-2 border-rose border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function Home() {
  // Handle hash scrolling from navigation (including when coming from other pages)
  useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        // Small delay to ensure the page is fully rendered, especially when coming from another page
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            // Account for fixed navbar height
            const navbarHeight = 80;
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - navbarHeight;

            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth"
            });
          }
        }, 300);
      }
    };

    // Initial check
    handleHashScroll();

    // Also listen for hashchange events (in case hash changes without full page reload)
    window.addEventListener('hashchange', handleHashScroll);
    return () => window.removeEventListener('hashchange', handleHashScroll);
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Suspense fallback={<SectionLoader />}>
        <About />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Education />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Services />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <GallerySection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Testimonials />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <AppointmentForm />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <FAQ />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <ClinicInfo />
      </Suspense>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </main>
  );
}
