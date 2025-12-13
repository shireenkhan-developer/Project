"use client";

import { Briefcase } from "lucide-react";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import AnimatedContainer from "./ui/AnimatedContainer";
import { fadeInUp, staggerChildren, staggerItem } from "@/lib/animations";
import { CREDENTIALS, EXPERIENCE } from "@/lib/constants";

export default function Education() {

  return (
    <Section className="bg-white" id="education">
      <AnimatedContainer variants={fadeInUp}>
        <SectionTitle
          title="Education & Experience"
          subtitle="A strong academic foundation combined with extensive clinical experience"
        />
      </AnimatedContainer>

      {/* Credentials Cards */}
      <AnimatedContainer variants={staggerChildren}>
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {CREDENTIALS.map((cred, index) => (
            <AnimatedContainer key={index} variants={staggerItem}>
              <div className="bg-gradient-to-br from-pink/50 to-lavender/50 rounded-2xl p-1 h-full">
                <div className="bg-white rounded-2xl p-6 h-full space-y-3">
                  <span className="text-4xl">{cred.icon}</span>
                  <h3 className="text-xl font-bold text-text-dark">{cred.title}</h3>
                  <p className="text-rose font-semibold text-sm">{cred.institution}</p>
                  <p className="text-text-gray text-sm">{cred.description}</p>
                </div>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </AnimatedContainer>

      {/* Experience Timeline */}
      <AnimatedContainer variants={fadeInUp}>
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Briefcase className="w-6 h-6 text-rose" />
            <h3 className="text-2xl font-bold text-text-dark">Professional Journey</h3>
          </div>
          
          <div className="relative">
            {/* Timeline Line - visible on all screens */}
            <div className="absolute left-[15px] md:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink via-lavender to-peach"></div>
            
            <div className="space-y-4">
              {EXPERIENCE.map((exp, index) => (
                <AnimatedContainer key={index} variants={staggerItem}>
                  <div className="flex gap-4 md:gap-8 items-start">
                    {/* Timeline Dot - visible on all screens */}
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-pink border-4 border-white shadow-md flex-shrink-0 z-10">
                      <div className="w-2 h-2 bg-rose rounded-full"></div>
                    </div>
                    
                    {/* Experience Card */}
                    <div className="flex-grow bg-cream rounded-xl p-4 md:p-5 shadow-sm hover:shadow-md transition-shadow border-l-4 border-rose">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-text-dark text-sm md:text-base">{exp.role}</h4>
                          <p className="text-text-gray text-sm">{exp.place}</p>
                        </div>
                        {exp.isCurrent && (
                          <span className="text-rose font-semibold text-xs md:text-sm bg-pink/50 px-3 py-1 rounded-full w-fit">
                            Current
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </AnimatedContainer>
              ))}
            </div>
          </div>
        </div>
      </AnimatedContainer>
    </Section>
  );
}
