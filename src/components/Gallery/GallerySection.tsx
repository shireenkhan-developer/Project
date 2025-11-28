"use client";

import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import BeforeAfterSlider from "./BeforeAfterSlider";
import AnimatedContainer from "../ui/AnimatedContainer";
import { fadeInUp } from "@/lib/animations";

export default function GallerySection() {
  return (
    <Section className="bg-pastel-lavender" id="gallery">
      <AnimatedContainer variants={fadeInUp}>
        <SectionTitle
          title="Results That Speak"
          subtitle="See the transformative results our patients have achieved"
        />
      </AnimatedContainer>

      <AnimatedContainer variants={fadeInUp} delay={0.2}>
        <BeforeAfterSlider />
      </AnimatedContainer>

      <AnimatedContainer variants={fadeInUp} delay={0.3}>
        <p className="text-center text-text-gray mt-12 max-w-2xl mx-auto">
          *Individual results may vary. Photos are of actual patients with their consent. 
          Treatments were performed by Dr. Sahira Gul, Consultant Dermatologist.
        </p>
      </AnimatedContainer>
    </Section>
  );
}

