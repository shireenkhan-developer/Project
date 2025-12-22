"use client";

import Link from "next/link";
import { Heart, Mail, Phone, MapPin, Instagram } from "lucide-react";
import { FacebookIcon, WhatsAppIcon } from "./ui/SocialIcons";
import { FOOTER_QUICK_LINKS, FOOTER_SERVICES, DOCTOR_INFO, CLINIC_INFO, SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinksArray = [
    { Icon: FacebookIcon, label: "Facebook", href: SOCIAL_LINKS.facebook },
    { Icon: Instagram, label: "Instagram", href: SOCIAL_LINKS.instagram },
    { Icon: WhatsAppIcon, label: "WhatsApp", href: SOCIAL_LINKS.whatsapp },
  ];

  return (
    <footer className="bg-pastel-hero py-16">
      <div className="container-main">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-text-dark">
              {DOCTOR_INFO.name}
            </h3>
            <p className="text-text-gray leading-relaxed">
              {DOCTOR_INFO.title} with {DOCTOR_INFO.experience}. 
              {DOCTOR_INFO.credentials}. Specialized in medical, surgical & cosmetic dermatology.
            </p>
            <div className="flex items-center gap-2 text-rose">
              <Heart className="w-5 h-5 fill-rose" />
              <span className="font-semibold">{DOCTOR_INFO.experience} Trusted Care</span>
            </div>
            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              {socialLinksArray.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="bg-white p-2 rounded-full hover:bg-rose hover:text-white transition-all text-rose"
                >
                  <social.Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-text-dark mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {FOOTER_QUICK_LINKS.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-text-gray hover:text-rose transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold text-text-dark mb-4">Services</h4>
            <ul className="space-y-2">
              {FOOTER_SERVICES.map((service, index) => (
                <li key={index}>
                  <Link
                    href="/#services"
                    className="text-text-gray hover:text-rose transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-text-dark mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-rose flex-shrink-0 mt-0.5" />
                <a 
                  href={CLINIC_INFO.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-gray hover:text-rose transition-colors"
                >
                  {CLINIC_INFO.name}<br />
                  {CLINIC_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-rose flex-shrink-0" />
                <a href={CLINIC_INFO.phoneLink} className="text-text-gray hover:text-rose transition-colors">
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-rose flex-shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="text-text-gray hover:text-rose transition-colors">
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-rose pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-gray text-sm">
            © {currentYear} {DOCTOR_INFO.name} - Dermatology. All rights reserved.
          </p>
          <p className="text-text-gray text-sm">
            Website Developer:{" "}
            <a 
              href="https://iamshireen.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-rose underline font-medium hover:text-rose/80"
            >
              Shireen Khan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
