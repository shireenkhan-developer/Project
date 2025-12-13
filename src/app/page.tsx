"use client";

import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Services from "@/components/Services/Services";
import GallerySection from "@/components/Gallery/GallerySection";
import Testimonials from "@/components/Testimonials";
import AppointmentForm from "@/components/AppointmentForm";
import FAQ from "@/components/FAQ";
import ClinicInfo from "@/components/ClinicInfo";
import Footer from "@/components/Footer";

export default function Home() {
  // Handle hash scrolling from navigation
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      // Small delay to ensure the page is fully rendered
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Services />
      <GallerySection />
      <Testimonials />
      <AppointmentForm />
      <FAQ />
      <ClinicInfo />
      <Footer />
    </main>
  );
}
