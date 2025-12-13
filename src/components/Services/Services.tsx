"use client";

import Image from "next/image";
import Link from "next/link";
import Section from "../ui/Section";
import AnimatedContainer from "../ui/AnimatedContainer";
import { staggerChildren, staggerItem } from "@/lib/animations";
import { SERVICES } from "@/lib/constants";

export default function Services() {

  return (
    <Section className="bg-cream" id="services">
      <AnimatedContainer variants={staggerChildren}>
        <div className="text-center mb-12">
          <span className="text-rose font-semibold uppercase tracking-wider text-sm">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold text-text-dark mt-2">
            Medical Aesthetic<br />Procedures
          </h2>
        </div>

        <div className="space-y-6">
          {/* Services in rows of 2 on desktop, 1 on mobile */}
          {Array.from({ length: Math.ceil(SERVICES.length / 2) }).map((_, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SERVICES.slice(rowIndex * 2, rowIndex * 2 + 2).map((service, index) => {
                const isLeftCard = index % 2 === 0;
                return (
                  <AnimatedContainer key={service.title} variants={staggerItem}>
                    {/* Mobile Card */}
                    <div className="md:hidden bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border-l-4 border-rose">
                      <div className="flex flex-col">
                        {/* Image on top for mobile */}
                        <div className="w-full h-48 relative bg-pink/20 overflow-hidden">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        {/* Text Content */}
                        <div className="p-5">
                          <h3 className="text-lg font-bold text-text-dark mb-2 group-hover:text-rose transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-text-gray text-sm leading-relaxed mb-4">
                            {service.description}
                          </p>
                          <Link 
                            href={`/services/${service.slug}`}
                            className="bg-rose text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-rose/90 transition-all inline-block"
                          >
                            Detail
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Desktop Card */}
                    <div className={`hidden md:block bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer hover:bg-rose/5 h-[200px] ${isLeftCard ? 'border-r-4' : 'border-l-4'} border-rose`}>
                      <div className={`flex ${isLeftCard ? 'flex-row' : 'flex-row-reverse'} h-full`}>
                        {/* Text Content */}
                        <div className="flex-1 p-6 flex flex-col justify-center">
                          <h3 className="text-xl font-bold text-text-dark mb-2 group-hover:text-rose transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-text-gray text-sm leading-relaxed mb-4 line-clamp-3">
                            {service.description}
                          </p>
                          <Link 
                            href={`/services/${service.slug}`}
                            className="bg-rose text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-rose/90 transition-all w-fit inline-block"
                          >
                            Detail
                          </Link>
                        </div>
                        
                        {/* Image */}
                        <div className="w-44 h-full relative bg-pink/20 flex-shrink-0 overflow-hidden">
                          <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      </div>
                    </div>
                  </AnimatedContainer>
                );
              })}
            </div>
          ))}
        </div>
      </AnimatedContainer>
    </Section>
  );
}
