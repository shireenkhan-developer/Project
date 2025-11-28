"use client";

import { Award, Users, Clock } from "lucide-react";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import PastelCard from "./ui/PastelCard";
import AnimatedContainer from "./ui/AnimatedContainer";
import { fadeInUp, staggerChildren, staggerItem } from "@/lib/animations";

export default function About() {
  const stats = [
    {
      icon: Clock,
      number: "15+",
      label: "Years Experience",
      color: "text-rose",
    },
    {
      icon: Users,
      number: "10,000+",
      label: "Happy Patients",
      color: "text-purple-600",
    },
    {
      icon: Award,
      number: "50+",
      label: "Awards & Recognition",
      color: "text-orange-600",
    },
  ];

  return (
    <Section className="bg-cream" id="about">
      <AnimatedContainer variants={fadeInUp}>
        <SectionTitle
          title="Meet Your Dermatologist"
          subtitle="Dedicated to your skin health and beauty with evidence-based treatments and personalized care"
        />
      </AnimatedContainer>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <AnimatedContainer variants={fadeInUp}>
          <div className="space-y-4 text-lg">
            <p className="text-text-gray leading-relaxed">
              Dr. Sahira Gul is a highly qualified Consultant Dermatologist and Aesthetic 
              Medicine Expert with extensive experience in medical and cosmetic dermatology. 
              With her M.B.B.S and F.C.P.S (Dermatology) credentials, she brings expert 
              knowledge and compassionate care to every patient.
            </p>
            <p className="text-text-gray leading-relaxed">
              Her approach combines cutting-edge treatments with a gentle, patient-centered 
              philosophy. Whether you're dealing with acne, seeking anti-aging solutions, 
              or need comprehensive skin care, Dr. Gul and her team are here to help 
              you achieve your healthiest, most radiant skin.
            </p>
          </div>
        </AnimatedContainer>

        <AnimatedContainer variants={fadeInUp} delay={0.2}>
          <div className="bg-gradient-to-br from-pink to-lavender rounded-3xl p-8 text-center shadow-lg">
            <div className="bg-white rounded-2xl p-6 space-y-3">
              <h3 className="text-2xl font-bold text-text-dark">Education & Credentials</h3>
              <div className="space-y-2 text-left">
                <p className="text-text-gray">🎓 M.B.B.S (Bachelor of Medicine)</p>
                <p className="text-text-gray">🏥 F.C.P.S (Dermatology)</p>
                <p className="text-text-gray">🔬 Consultant Dermatologist</p>
                <p className="text-text-gray">✨ Aesthetic Medicine Expert</p>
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

