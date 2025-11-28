"use client";

import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import PastelCard from "./ui/PastelCard";
import AnimatedContainer from "./ui/AnimatedContainer";
import { staggerChildren, staggerItem } from "@/lib/animations";

export default function ClinicInfo() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: ["Islamabad", "Pakistan"],
      link: "https://maps.google.com",
      color: "text-rose",
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["(555) 123-4567", "Call or Text"],
      link: "tel:5551234567",
      color: "text-purple-600",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["contact@drsahiragul.com", "Quick Response"],
      link: "mailto:contact@drsahiragul.com",
      color: "text-orange-600",
    },
  ];

  const hours = [
    { day: "Monday - Friday", time: "9:00 AM - 6:00 PM" },
    { day: "Saturday", time: "10:00 AM - 4:00 PM" },
    { day: "Sunday", time: "Closed" },
  ];

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
  ];

  return (
    <Section className="bg-pastel-lavender" id="contact">
      <AnimatedContainer variants={staggerChildren}>
        <SectionTitle
          title="Get in Touch"
          subtitle="Schedule your consultation and start your journey to healthier skin"
        />

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <AnimatedContainer key={index} variants={staggerItem}>
              <a href={info.link} target="_blank" rel="noopener noreferrer">
                <PastelCard className="text-center hover:scale-105 transition-transform h-full">
                  <div className={`${info.color} mx-auto mb-4 bg-white p-4 rounded-xl w-fit`}>
                    <info.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-text-dark mb-2">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-text-gray">
                      {detail}
                    </p>
                  ))}
                </PastelCard>
              </a>
            </AnimatedContainer>
          ))}
        </div>

        {/* Hours & Map */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Office Hours */}
          <AnimatedContainer variants={staggerItem}>
            <PastelCard variant="peach" className="h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-white p-3 rounded-xl">
                  <Clock className="w-6 h-6 text-rose" />
                </div>
                <h3 className="text-2xl font-bold text-text-dark">Office Hours</h3>
              </div>
              <div className="space-y-4">
                {hours.map((schedule, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-3 border-b border-white last:border-0"
                  >
                    <span className="font-semibold text-text-dark">{schedule.day}</span>
                    <span className="text-text-gray">{schedule.time}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-text-gray">
                *Emergency appointments available upon request
              </p>
            </PastelCard>
          </AnimatedContainer>

          {/* Map Placeholder */}
          <AnimatedContainer variants={staggerItem}>
            <PastelCard className="h-full">
              <div className="bg-gradient-to-br from-pink via-lavender to-peach rounded-xl h-64 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <MapPin className="w-16 h-16 text-white mx-auto" />
                  <p className="text-white font-semibold text-lg">Interactive Map</p>
                  <p className="text-white text-sm">Click to view in Google Maps</p>
                </div>
              </div>
              <div className="mt-4 text-center">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose font-semibold hover:underline"
                >
                  Get Directions →
                </a>
              </div>
            </PastelCard>
          </AnimatedContainer>
        </div>

        {/* Social Media */}
        <AnimatedContainer variants={staggerItem}>
          <div className="text-center mt-12">
            <h3 className="text-2xl font-bold text-text-dark mb-6">Follow Us</h3>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-white p-4 rounded-full shadow-md hover:scale-110 transition-transform hover:bg-pink"
                >
                  <social.icon className="w-6 h-6 text-rose" />
                </a>
              ))}
            </div>
          </div>
        </AnimatedContainer>
      </AnimatedContainer>
    </Section>
  );
}

