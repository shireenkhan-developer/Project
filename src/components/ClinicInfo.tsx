"use client";

import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import PastelCard from "./ui/PastelCard";
import AnimatedContainer from "./ui/AnimatedContainer";
import { FacebookIcon, WhatsAppIcon } from "./ui/SocialIcons";
import { staggerChildren, staggerItem } from "@/lib/animations";
import { CLINIC_INFO, SOCIAL_LINKS } from "@/lib/constants";

export default function ClinicInfo() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: [CLINIC_INFO.name, CLINIC_INFO.address],
      link: CLINIC_INFO.mapLink,
      color: "text-rose",
    },
    {
      icon: Phone,
      title: "Phone",
      details: [CLINIC_INFO.phone],
      link: CLINIC_INFO.phoneLink,
      color: "text-purple-600",
    },
    {
      icon: Mail,
      title: "Email",
      details: [CLINIC_INFO.email, "Quick Response"],
      link: `mailto:${CLINIC_INFO.email}`,
      color: "text-orange-600",
    },
  ];

  const socialLinks = [
    { 
      Icon: FacebookIcon, 
      label: "Facebook", 
      href: SOCIAL_LINKS.facebook,
      iconClass: "w-6 h-6"
    },
    { 
      Icon: Instagram, 
      label: "Instagram", 
      href: SOCIAL_LINKS.instagram,
      iconClass: "w-6 h-6"
    },
    { 
      Icon: WhatsAppIcon, 
      label: "WhatsApp", 
      href: SOCIAL_LINKS.whatsapp,
      iconClass: "w-6 h-6"
    },
  ];

  return (
    <Section className="bg-pastel-hero" id="contact">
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

        {/* Google Maps - Full Width */}
        <AnimatedContainer variants={staggerItem}>
          <div className="rounded-3xl overflow-hidden shadow-lg">
            <iframe
              src={CLINIC_INFO.mapEmbed}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="p-4 text-center bg-white">
              <a
                href={CLINIC_INFO.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose font-semibold hover:underline inline-flex items-center gap-2"
              >
                <MapPin className="w-4 h-4" />
                Get Directions →
              </a>
            </div>
          </div>
        </AnimatedContainer>

        {/* Social Media */}
        <AnimatedContainer variants={staggerItem}>
          <div className="text-center mt-12">
            <h3 className="text-2xl font-bold text-text-dark mb-6">Follow Us</h3>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="bg-white p-4 rounded-full shadow-md hover:scale-110 transition-transform hover:bg-pink cursor-pointer"
                >
                  <span className="text-rose">
                    <social.Icon className={social.iconClass} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </AnimatedContainer>
      </AnimatedContainer>
    </Section>
  );
}
