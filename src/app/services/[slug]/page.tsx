"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, CheckCircle, ChevronDown } from "lucide-react";
import { useState } from "react";
import { fadeInUp } from "@/lib/animations";
import { SERVICE_DETAILS, SERVICE_SLUG_MAP, CLINIC_INFO } from "@/lib/constants";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// All service data is imported from constants
// To update service content, edit src/lib/constants.ts

export default function ServicePage() {
  const params = useParams();
  const slug = params.slug as string;
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const serviceKey = SERVICE_SLUG_MAP[slug];
  const service = serviceKey ? SERVICE_DETAILS[serviceKey] : null;

  if (!service) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-text-dark mb-4">Service Not Found</h1>
          <Link href="/#services" className="text-rose hover:underline">
            ← Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Banner with Background Image */}
      <section className="relative h-[50vh] md:h-[60vh] w-full pt-20">
        {/* Background Image */}
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>

        {/* Title Overlay */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center px-6"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-2xl" style={{ color: '#FFFFFF' }}>
              {service.title}
            </h1>
            <p className="text-lg md:text-xl font-medium max-w-2xl mx-auto drop-shadow-lg" style={{ color: 'rgba(255,255,255,0.95)' }}>
              {service.subtitle}
            </p>
            {/* Breadcrumb */}
            <div className="mt-6 text-sm drop-shadow-md" style={{ color: 'rgba(255,255,255,0.85)' }}>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/#services" className="hover:text-white transition-colors">Our Services</Link>
              <span className="mx-2">/</span>
              <span style={{ color: '#FFFFFF' }}>{service.title}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 px-4 md:px-8 lg:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Service Image Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-pink/20">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Description & Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl md:text-3xl font-bold text-text-dark mb-4">
                {service.title}
              </h2>
              <p className="text-text-gray leading-relaxed mb-8">{service.description}</p>
              
              {/* Quick Info */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-pink/30 rounded-xl p-4 text-center border border-pink/20">
                  <p className="text-xs text-rose mb-1 font-medium">Duration</p>
                  <p className="font-semibold text-text-dark text-sm">{service.duration}</p>
                </div>
                <div className="bg-peach/30 rounded-xl p-4 text-center border border-peach/20">
                  <p className="text-xs text-rose mb-1 font-medium">Sessions</p>
                  <p className="font-semibold text-text-dark text-sm">{service.sessions}</p>
                </div>
                <div className="bg-cream rounded-xl p-4 text-center border border-pink/20">
                  <p className="text-xs text-rose mb-1 font-medium">Recovery</p>
                  <p className="font-semibold text-text-dark text-sm">{service.recovery}</p>
                </div>
              </div>

              <Link
                href="/#appointment"
                className="inline-flex items-center gap-2 bg-rose text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all hover:scale-105 shadow-lg"
              >
                <Calendar className="w-5 h-5" />
                Book This Treatment
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 md:px-8 lg:px-12 bg-cream">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold text-text-dark text-center mb-12">
              Benefits of {service.title}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-5 flex items-start gap-3 shadow-sm hover:shadow-md transition-shadow border border-pink/20"
                >
                  <CheckCircle className="w-5 h-5 text-rose flex-shrink-0 mt-0.5" />
                  <span className="text-text-dark">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 px-4 md:px-8 lg:px-12 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold text-text-dark text-center mb-12">
              The Treatment Process
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.process.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-pink/30 to-peach/30 rounded-2xl p-6 shadow-sm relative hover:shadow-md transition-shadow"
                >
                  <div className="absolute -top-4 left-6 bg-rose text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-md">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-text-dark mt-4 mb-2">{step.title}</h3>
                  <p className="text-text-gray text-sm">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 md:px-8 lg:px-12 bg-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold text-text-dark text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`rounded-xl overflow-hidden shadow-sm transition-all duration-300 border ${
                    openFaq === index 
                      ? "bg-white border-rose/30 shadow-md" 
                      : "bg-white border-pink/20 hover:border-rose/30 hover:shadow-md"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left group cursor-pointer hover:bg-pink/10 transition-colors rounded-xl"
                  >
                    <span className={`font-semibold transition-colors ${
                      openFaq === index ? "text-rose" : "text-text-dark group-hover:text-rose"
                    }`}>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-rose transition-transform flex-shrink-0 ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-4">
                      <p className="text-text-gray">{faq.answer}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 md:px-8 lg:px-12 bg-pastel-hero">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl font-bold text-text-dark mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-text-gray mb-8 max-w-2xl mx-auto">
              Book a consultation with Dr. Sahira Gul to discuss if {service.title.toLowerCase()} is right for you. 
              Get personalized advice and a customized treatment plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/#appointment"
                className="inline-flex items-center justify-center gap-2 bg-rose text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all hover:scale-105 shadow-lg"
              >
                <Calendar className="w-5 h-5" />
                Book Appointment
              </Link>
              <Link
                href={CLINIC_INFO.whatsappLink}
                target="_blank"
                className="inline-flex items-center justify-center gap-2 bg-white text-rose px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all hover:scale-105 shadow-md border border-rose/20"
              >
                WhatsApp Inquiry
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
