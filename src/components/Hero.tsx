"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { fadeInUp, fadeIn } from "@/lib/animations";
import { DOCTOR_INFO } from "@/lib/constants";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-pastel-hero min-h-screen flex items-center py-20 pt-32">
      <div className="container-main grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeIn}
          className="space-y-6"
        >
          <motion.div variants={fadeInUp} className="space-y-2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-dark leading-tight">
              Skin Concerns?
              <br />
              <span className="text-rose">Expert Help Here</span>
            </h1>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-3">
            <div className="space-y-1">
              <h2 className="text-2xl md:text-3xl font-bold text-text-dark">{DOCTOR_INFO.name}</h2>
              <p className="text-rose font-semibold">{DOCTOR_INFO.title}</p>
              <p className="text-text-gray text-sm">{DOCTOR_INFO.credentials} | {DOCTOR_INFO.experience}</p>
            </div>
            
            <p className="text-lg text-text-gray leading-relaxed">
              {DOCTOR_INFO.shortBio}
            </p>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-text-dark">
                <MapPin className="w-5 h-5 text-rose" />
                <span className="font-medium">{DOCTOR_INFO.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 w-2.5 h-2.5 bg-green-500 rounded-full animate-ping opacity-75"></div>
                </div>
                <span className="text-text-gray">Available for Consultations</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <a
              href="#appointment"
              className="inline-flex items-center justify-center gap-2 bg-rose text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all hover:scale-105 shadow-lg"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-white text-rose px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all hover:scale-105 shadow-md"
            >
              Our Services
            </a>
          </motion.div>
        </motion.div>

        {/* Right Content - Doctor Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex items-center justify-center w-full"
        >
          <div className="relative w-full max-w-md mx-auto">
            {/* Decorative background circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-lavender/30 to-peach/30 rounded-full blur-3xl"></div>
            
            {/* Main image container */}
            <div className="relative">
              <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60 backdrop-blur-sm">
                <Image
                  src="/profile.jpeg"
                  alt={DOCTOR_INFO.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-top"
                  priority
                  quality={85}
                />
              </div>
              
              {/* Decorative corner accents */}
              <div className="absolute -top-3 -right-3 w-12 h-12 md:w-16 md:h-16 border-4 border-rose/40 rounded-tl-3xl rounded-br-3xl"></div>
              <div className="absolute -bottom-3 -left-3 w-12 h-12 md:w-16 md:h-16 border-4 border-lavender/40 rounded-tr-3xl rounded-bl-3xl"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

