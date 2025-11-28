"use client";

import { Sparkles, Zap, Droplets, Shield, Scan, Sun } from "lucide-react";
import Section from "../ui/Section";
import SectionTitle from "../ui/SectionTitle";
import ServiceCard from "./ServiceCard";
import AnimatedContainer from "../ui/AnimatedContainer";
import { staggerChildren, staggerItem } from "@/lib/animations";

export default function Services() {
  const services = [
    {
      icon: Shield,
      title: "Acne Treatment",
      description: "Comprehensive acne solutions tailored to your skin type, from topical treatments to advanced therapies.",
      category: "pink" as const,
      categoryLabel: "Medical",
    },
    {
      icon: Sparkles,
      title: "Anti-Aging Solutions",
      description: "Reduce fine lines and wrinkles with Botox, fillers, and non-invasive rejuvenation treatments.",
      category: "lavender" as const,
      categoryLabel: "Cosmetic",
    },
    {
      icon: Zap,
      title: "Laser Therapy",
      description: "State-of-the-art laser treatments for hair removal, pigmentation, and skin resurfacing.",
      category: "peach" as const,
      categoryLabel: "Advanced",
    },
    {
      icon: Droplets,
      title: "Chemical Peels",
      description: "Customized peels to improve texture, tone, and clarity for a radiant complexion.",
      category: "pink" as const,
      categoryLabel: "Medical",
    },
    {
      icon: Scan,
      title: "Skin Analysis",
      description: "Comprehensive skin health evaluations using advanced diagnostic technology.",
      category: "lavender" as const,
      categoryLabel: "Diagnostic",
    },
    {
      icon: Sun,
      title: "Sun Damage Repair",
      description: "Treatments to reverse sun damage, hyperpigmentation, and restore your skin's natural beauty.",
      category: "peach" as const,
      categoryLabel: "Restorative",
    },
  ];

  return (
    <Section className="bg-white" id="services">
      <AnimatedContainer variants={staggerChildren}>
        <SectionTitle
          title="Our Services"
          subtitle="Comprehensive dermatology solutions combining medical expertise with aesthetic excellence"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <AnimatedContainer key={index} variants={staggerItem}>
              <ServiceCard {...service} />
            </AnimatedContainer>
          ))}
        </div>
      </AnimatedContainer>
    </Section>
  );
}



