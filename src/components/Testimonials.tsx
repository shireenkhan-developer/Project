"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import PastelCard from "./ui/PastelCard";
import AnimatedContainer from "./ui/AnimatedContainer";
import { fadeInUp } from "@/lib/animations";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  treatment: string;
  rating: number;
  text: string;
  date: string;
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Emily Rodriguez",
      treatment: "Acne Treatment",
      rating: 5,
      text: "Dr. Mitchell completely transformed my skin! After struggling with acne for years, her personalized treatment plan gave me the clear, confident skin I always wanted. The entire team is professional and caring.",
      date: "2 weeks ago",
    },
    {
      id: 2,
      name: "Michael Chen",
      treatment: "Laser Hair Removal",
      rating: 5,
      text: "Outstanding experience from start to finish. The laser hair removal treatments were virtually painless and the results exceeded my expectations. Highly recommend!",
      date: "1 month ago",
    },
    {
      id: 3,
      name: "Sarah Johnson",
      treatment: "Anti-Aging Treatment",
      rating: 5,
      text: "I've been seeing Dr. Mitchell for anti-aging treatments and couldn't be happier. She has a gentle touch and really takes time to understand your goals. My skin looks and feels amazing!",
      date: "3 weeks ago",
    },
    {
      id: 4,
      name: "David Thompson",
      treatment: "Skin Analysis",
      rating: 5,
      text: "The comprehensive skin analysis was eye-opening. Dr. Mitchell explained everything clearly and developed a personalized skincare routine that has made a huge difference.",
      date: "1 week ago",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <Section className="bg-white" id="testimonials">
      <AnimatedContainer variants={fadeInUp}>
        <SectionTitle
          title="Patient Stories"
          subtitle="Hear from our satisfied patients about their experiences"
        />
      </AnimatedContainer>

      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <PastelCard variant="pink" className="p-8 md:p-12">
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-rose text-rose" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl text-text-dark text-center mb-8 leading-relaxed">
                "{current.text}"
              </blockquote>

              {/* Author */}
              <div className="text-center space-y-1">
                <p className="font-bold text-lg text-text-dark">{current.name}</p>
                <p className="text-text-gray">{current.treatment}</p>
                <p className="text-sm text-text-gray">{current.date}</p>
              </div>
            </PastelCard>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prevTestimonial}
            className="bg-pink p-3 rounded-full shadow-md hover:bg-rose hover:text-white transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? "bg-rose w-8" : "bg-pink"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="bg-pink p-3 rounded-full shadow-md hover:bg-rose hover:text-white transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </Section>
  );
}



