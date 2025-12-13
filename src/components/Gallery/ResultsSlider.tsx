"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { TREATMENT_RESULTS } from "@/lib/constants";

export default function ResultsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TREATMENT_RESULTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % TREATMENT_RESULTS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + TREATMENT_RESULTS.length) % TREATMENT_RESULTS.length);
  };

  const currentResult = TREATMENT_RESULTS[currentIndex];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Treatment Title */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="text-center mb-6"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-text-dark">
            {currentResult.treatment}
          </h3>
          <p className="text-text-gray mt-2">{currentResult.description}</p>
        </motion.div>
      </AnimatePresence>

      {/* Image Container */}
      <div className="relative">
        <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-pink/30">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Image
                src={currentResult.src}
                alt={currentResult.treatment}
                fill
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 md:-left-14 top-1/2 -translate-y-1/2 bg-white hover:bg-pink p-3 rounded-full shadow-lg transition-all border border-pink/30 cursor-pointer"
          aria-label="Previous result"
        >
          <ChevronLeft className="w-6 h-6 text-rose" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 md:-right-14 top-1/2 -translate-y-1/2 bg-white hover:bg-pink p-3 rounded-full shadow-lg transition-all border border-pink/30 cursor-pointer"
          aria-label="Next result"
        >
          <ChevronRight className="w-6 h-6 text-rose" />
        </button>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center gap-2 mt-6">
        <span className="text-text-gray text-sm font-medium">
          {currentIndex + 1} / {TREATMENT_RESULTS.length}
        </span>
      </div>

      {/* Dots Navigation */}
      <div className="flex justify-center gap-1.5 mt-4 flex-wrap max-w-md mx-auto">
        {TREATMENT_RESULTS.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              index === currentIndex ? "bg-rose w-6" : "bg-pink/50 w-2 hover:bg-pink"
            }`}
            aria-label={`Go to result ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

