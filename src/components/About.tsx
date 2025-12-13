"use client";

import { useState, useEffect } from "react";
import { Award, Users, Clock, Languages } from "lucide-react";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import PastelCard from "./ui/PastelCard";
import AnimatedContainer from "./ui/AnimatedContainer";
import { fadeInUp, staggerChildren, staggerItem } from "@/lib/animations";
import { ABOUT_IMAGES, ABOUT_STATS, SPECIALIZATIONS, DOCTOR_INFO } from "@/lib/constants";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const iconMap = { Clock, Users, Award };

export default function About() {
  const [currentImage, setCurrentImage] = useState(0);

  const stats = ABOUT_STATS.map((stat) => ({
    ...stat,
    icon: iconMap[stat.icon as keyof typeof iconMap],
  }));

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % ABOUT_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Section className="bg-cream" id="about">
      <AnimatedContainer variants={fadeInUp}>
        <SectionTitle
          title="Meet Your Dermatologist"
          subtitle="Dedicated to your skin health and beauty with evidence-based treatments and personalized care"
        />
      </AnimatedContainer>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-stretch mb-16">
        {/* Image Slideshow */}
        <AnimatedContainer variants={fadeInUp}>
          <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <Image
                  src={ABOUT_IMAGES[currentImage].src}
                  alt={ABOUT_IMAGES[currentImage].alt}
                  fill
                  className={ABOUT_IMAGES[currentImage].position}
                  priority
                />
              </motion.div>
            </AnimatePresence>
            
            {/* Subtle gradient overlay at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/20 to-transparent"></div>
            
            {/* Dots indicator on image */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {ABOUT_IMAGES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    index === currentImage ? "bg-white w-6" : "bg-white/50 w-2"
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </AnimatedContainer>

        {/* About Text */}
        <AnimatedContainer variants={fadeInUp} delay={0.2}>
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-text-dark mb-3">{DOCTOR_INFO.name}</h3>
              <p className="text-rose font-semibold mb-4">{DOCTOR_INFO.title}</p>
            </div>

            {DOCTOR_INFO.bio.map((paragraph, index) => (
              <p key={index} className="text-text-gray leading-relaxed">
                {paragraph}
              </p>
            ))}
            
            {/* Languages */}
            <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 shadow-sm w-fit">
              <Languages className="w-5 h-5 text-rose" />
              <span className="text-text-dark font-medium">Languages: </span>
              <span className="text-text-gray">{DOCTOR_INFO.languages.join(", ")}</span>
            </div>

            {/* Specializations Tags */}
            <div>
              <h4 className="text-lg font-semibold text-text-dark mb-3">Specializations</h4>
              <div className="flex flex-wrap gap-2">
                {SPECIALIZATIONS.map((spec, index) => (
                  <span key={index} className="bg-white text-text-dark px-4 py-2 rounded-xl text-sm font-medium shadow-sm border border-lavender/30">
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </AnimatedContainer>
      </div>

      {/* Stats */}
      <AnimatedContainer variants={staggerChildren}>
        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <AnimatedContainer key={index} variants={staggerItem}>
              <PastelCard className="text-center hover:scale-105 transition-transform">
                <stat.icon className={`w-12 h-12 ${stat.color} mx-auto mb-4`} />
                <h3 className="text-4xl font-bold text-text-dark mb-2">{stat.number}</h3>
                <p className="text-text-gray font-medium">{stat.label}</p>
              </PastelCard>
            </AnimatedContainer>
          ))}
        </div>
      </AnimatedContainer>
    </Section>
  );
}

