"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import AnimatedContainer from "./ui/AnimatedContainer";
import { fadeInUp, staggerChildren, staggerItem } from "@/lib/animations";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "What should I expect during my first visit?",
      answer: "During your first visit, Dr. Mitchell will conduct a comprehensive skin evaluation, discuss your concerns and goals, review your medical history, and develop a personalized treatment plan. The consultation typically takes 30-45 minutes.",
    },
    {
      question: "Are the treatments painful?",
      answer: "Most of our treatments are minimally invasive with little to no discomfort. For procedures that may cause sensitivity, we offer various numbing options to ensure your comfort throughout the treatment.",
    },
    {
      question: "How long until I see results?",
      answer: "Results vary depending on the treatment. Some procedures show immediate improvements, while others like acne treatments or anti-aging therapies may take several weeks to months for optimal results. Dr. Mitchell will provide a realistic timeline during your consultation.",
    },
    {
      question: "Do you accept insurance?",
      answer: "We accept most major insurance plans for medical dermatology services. Cosmetic procedures are typically not covered by insurance. Our staff will be happy to verify your coverage and discuss payment options.",
    },
    {
      question: "What is your cancellation policy?",
      answer: "We require 24-hour notice for appointment cancellations or rescheduling. This allows us to offer the time slot to other patients. Late cancellations may be subject to a fee.",
    },
    {
      question: "How often should I schedule follow-up appointments?",
      answer: "Follow-up frequency depends on your specific treatment plan. Some patients need weekly visits initially, while others may only need quarterly check-ins. Dr. Mitchell will create a personalized schedule based on your needs.",
    },
  ];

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
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <AnimatedContainer key={index} variants={staggerItem}>
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-pink transition-colors"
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



