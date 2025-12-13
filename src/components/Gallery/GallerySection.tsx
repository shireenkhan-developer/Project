"use client";

import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import ResultsSlider from "./ResultsSlider";
import AnimatedContainer from "../ui/AnimatedContainer";
import { fadeInUp } from "@/lib/animations";

export default function GallerySection() {
  return (
    <Section className="bg-white" id="gallery">
      <AnimatedContainer variants={fadeInUp}>
        <SectionTitle
          title="Treatment Results"
          subtitle="Real transformations achieved by Dr. Sahira Gul's patients"
        />
      </AnimatedContainer>

      <AnimatedContainer variants={fadeInUp} delay={0.2}>
        <ResultsSlider />
      </AnimatedContainer>

      <AnimatedContainer variants={fadeInUp} delay={0.3}>
        <p className="text-center text-text-gray mt-8 max-w-2xl mx-auto text-sm">
          *Individual results may vary. Photos are of actual patients with their consent. 
          Treatments were performed by Dr. Sahira Gul, Consultant Dermatologist.
        </p>
      </AnimatedContainer>
    </Section>
  );
}

