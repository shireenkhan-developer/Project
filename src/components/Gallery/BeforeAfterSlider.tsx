"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BeforeAfterItem {
  id: number;
  title: string;
  before: string;
  after: string;
}

export default function BeforeAfterSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const items: BeforeAfterItem[] = [
    {
      id: 1,
      title: "Acne Treatment Results",
      before: "Before",
      after: "After 3 Months",
    },
    {
      id: 2,
      title: "Anti-Aging Therapy",
      before: "Before",
      after: "After 6 Weeks",
    },
    {
      id: 3,
      title: "Laser Resurfacing",
      before: "Before",
      after: "After Treatment",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const currentItem = items[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto">
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        <h3 className="text-2xl font-bold text-text-dark text-center">
          {currentItem.title}
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Before */}
          <div className="space-y-2">
            <div className="bg-gradient-to-br from-pink to-rose rounded-2xl aspect-square flex items-center justify-center shadow-lg">
              <div className="text-center space-y-2">
                <span className="text-6xl">🔍</span>
                <p className="text-white font-semibold text-lg">Before</p>
              </div>
            </div>
            <p className="text-center text-text-gray font-medium">{currentItem.before}</p>
          </div>

          {/* After */}
          <div className="space-y-2">
            <div className="bg-gradient-to-br from-lavender to-peach rounded-2xl aspect-square flex items-center justify-center shadow-lg">
              <div className="text-center space-y-2">
                <span className="text-6xl">✨</span>
                <p className="text-white font-semibold text-lg">After</p>
              </div>
            </div>
            <p className="text-center text-text-gray font-medium">{currentItem.after}</p>
          </div>
        </div>
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={prevSlide}
          className="bg-white p-3 rounded-full shadow-md hover:bg-pink transition-colors"
          aria-label="Previous"
        >
          <ChevronLeft className="w-6 h-6 text-rose" />
        </button>

        <div className="flex gap-2">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex ? "bg-rose w-8" : "bg-pink"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="bg-white p-3 rounded-full shadow-md hover:bg-pink transition-colors"
          aria-label="Next"
        >
          <ChevronRight className="w-6 h-6 text-rose" />
        </button>
      </div>
    </div>
  );
}



