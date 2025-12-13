"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import AnimatedContainer from "./ui/AnimatedContainer";
import { fadeInUp, staggerChildren, staggerItem } from "@/lib/animations";
import { motion, AnimatePresence } from "framer-motion";
import { FAQS } from "@/lib/constants";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section className="bg-cream" id="faq">
      <AnimatedContainer variants={fadeInUp}>
        <SectionTitle
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our services and treatments"
        />
      </AnimatedContainer>

      <AnimatedContainer variants={staggerChildren}>
        <div className="max-w-4xl mx-auto space-y-4">
          {FAQS.map((faq, index) => (
            <AnimatedContainer key={index} variants={staggerItem}>
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-pink transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-lg text-text-dark pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-6 h-6 text-rose flex-shrink-0" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-text-gray leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </AnimatedContainer>
    </Section>
  );
}



