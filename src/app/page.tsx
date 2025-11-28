import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services/Services";
import GallerySection from "@/components/Gallery/GallerySection";
import Testimonials from "@/components/Testimonials";
import AppointmentForm from "@/components/AppointmentForm";
import FAQ from "@/components/FAQ";
import BlogPreview from "@/components/BlogPreview";
import ClinicInfo from "@/components/ClinicInfo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <GallerySection />
      <Testimonials />
      <AppointmentForm />
      <FAQ />
      <BlogPreview />
      <ClinicInfo />
      <Footer />
    </main>
  );
}
