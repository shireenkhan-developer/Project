"use client";

import { Heart, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Blog", href: "#blog" },
  ];

  const services = [
    "Acne Treatment",
    "Anti-Aging",
    "Laser Therapy",
    "Chemical Peels",
    "Skin Analysis",
    "Sun Damage Repair",
  ];

  return (
    <footer className="bg-pink py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-text-dark">
              Dr. Sahira Gul
            </h3>
            <p className="text-text-gray leading-relaxed">
              Consultant Dermatologist & Aesthetic Medicine Expert providing personalized 
              care for all your skin health needs.
            </p>
            <div className="flex items-center gap-2 text-rose">
              <Heart className="w-5 h-5 fill-rose" />
              <span className="font-semibold">Trusted Care</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-text-dark mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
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
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#services"
                    className="text-text-gray hover:text-rose transition-colors"
                  >
                    {service}
                  </a>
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
                <span className="text-text-gray">
                  Islamabad<br />
                  Pakistan
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-rose flex-shrink-0" />
                <a href="tel:5551234567" className="text-text-gray hover:text-rose transition-colors">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-rose flex-shrink-0" />
                <a href="mailto:contact@drsahiragul.com" className="text-text-gray hover:text-rose transition-colors">
                  contact@drsahiragul.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-rose pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-gray text-sm">
            © {currentYear} Dr. Sahira Gul - Dermatology. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-text-gray hover:text-rose transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-text-gray hover:text-rose transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-text-gray hover:text-rose transition-colors">
              HIPAA Notice
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

