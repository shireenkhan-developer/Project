"use client";

import { Star } from "lucide-react";
import Section from "./ui/Section";
import AnimatedContainer from "./ui/AnimatedContainer";
import { fadeInUp } from "@/lib/animations";
import { TESTIMONIALS_ROW_1, TESTIMONIALS_ROW_2, Testimonial } from "@/lib/constants";

const Stars = () => (
  <div className="flex gap-0.5 mb-2">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
    ))}
  </div>
);

export default function Testimonials() {

  const TestimonialCard = ({ testimonial }: { testimonial: Testimonial }) => (
    <div className="w-[360px] md:w-[500px] flex-shrink-0 px-2 md:px-3">
      <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow h-[320px] md:h-[340px] border border-gray-100 overflow-hidden">
        <Stars />
        <h4 className="text-rose font-semibold text-base md:text-lg mb-1">
          {testimonial.name}
        </h4>
        <p className="text-text-gray/60 text-xs mb-2 md:mb-3">{testimonial.date}</p>
        <p className="text-text-gray leading-relaxed text-xs md:text-sm line-clamp-[12]">
          {testimonial.text}
        </p>
      </div>
    </div>
  );

  return (
    <Section className="bg-cream overflow-hidden" id="testimonials">
      <AnimatedContainer variants={fadeInUp}>
        <div className="text-center mb-12">
          <span className="text-rose font-semibold tracking-wider uppercase text-sm">
            Client Reviews
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-text-dark mt-3">
            What Are Our Patients Saying?
          </h2>
        </div>
      </AnimatedContainer>

      {/* Row 1 - Sliding Left */}
      <div className="relative mb-6">
        {/* Fade overlays - minimal */}
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none"></div>
        
        <div className="overflow-hidden">
          <div className="flex w-max animate-scroll-left">
            {[...TESTIMONIALS_ROW_1, ...TESTIMONIALS_ROW_1].map((testimonial, index) => (
              <TestimonialCard key={`row1-${index}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 - Sliding Right */}
      <div className="relative">
        {/* Fade overlays - minimal */}
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none"></div>
        
        <div className="overflow-hidden">
          <div className="flex w-max animate-scroll-right">
            {[...TESTIMONIALS_ROW_2, ...TESTIMONIALS_ROW_2].map((testimonial, index) => (
              <TestimonialCard key={`row2-${index}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}



