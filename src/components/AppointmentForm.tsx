"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Calendar, Send } from "lucide-react";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import AnimatedContainer from "./ui/AnimatedContainer";
import { fadeInUp } from "@/lib/animations";

const appointmentSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  date: z.string().min(1, "Please select a date"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

export default function AppointmentForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = (data: AppointmentFormData) => {
    console.log("Appointment data:", data);
    alert("Appointment request submitted! We'll contact you soon.");
    reset();
  };

  const services = [
    "Acne Treatment",
    "Anti-Aging Solutions",
    "Laser Therapy",
    "Chemical Peels",
    "Skin Analysis",
    "Sun Damage Repair",
    "General Consultation",
  ];

  return (
    <Section className="bg-pastel-peach" id="appointment">
      <AnimatedContainer variants={fadeInUp}>
        <SectionTitle
          title="Book Your Appointment"
          subtitle="Take the first step towards healthier, more radiant skin"
        />
      </AnimatedContainer>

      <AnimatedContainer variants={fadeInUp} delay={0.2}>
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-pink p-3 rounded-xl">
                <Calendar className="w-6 h-6 text-rose" />
              </div>
              <h3 className="text-2xl font-bold text-text-dark">Schedule Your Visit</h3>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-text-dark mb-2">
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  {...register("name")}
                  className="w-full px-4 py-3 border-2 border-pink rounded-xl focus:ring-4 focus:ring-pink focus:border-rose outline-none transition-all"
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-text-dark mb-2">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="w-full px-4 py-3 border-2 border-pink rounded-xl focus:ring-4 focus:ring-pink focus:border-rose outline-none transition-all"
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-text-dark mb-2">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  {...register("phone")}
                  className="w-full px-4 py-3 border-2 border-pink rounded-xl focus:ring-4 focus:ring-pink focus:border-rose outline-none transition-all"
                  placeholder="(555) 123-4567"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              {/* Date */}
              <div>
                <label htmlFor="date" className="block text-sm font-semibold text-text-dark mb-2">
                  Preferred Date *
                </label>
                <input
                  id="date"
                  type="date"
                  {...register("date")}
                  className="w-full px-4 py-3 border-2 border-pink rounded-xl focus:ring-4 focus:ring-pink focus:border-rose outline-none transition-all"
                />
                {errors.date && (
                  <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>
                )}
              </div>

              {/* Service */}
              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-text-dark mb-2">
                  Service Type *
                </label>
                <select
                  id="service"
                  {...register("service")}
                  className="w-full px-4 py-3 border-2 border-pink rounded-xl focus:ring-4 focus:ring-pink focus:border-rose outline-none transition-all"
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="text-red-500 text-sm mt-1">{errors.service.message}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-text-dark mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="message"
                  {...register("message")}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-pink rounded-xl focus:ring-4 focus:ring-pink focus:border-rose outline-none transition-all resize-none"
                  placeholder="Tell us about your skin concerns or questions..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-rose text-white py-4 rounded-xl font-semibold hover:bg-opacity-90 transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Request Appointment
              </button>
            </form>

            <p className="text-center text-sm text-text-gray mt-6">
              We'll contact you within 24 hours to confirm your appointment
            </p>
          </div>
        </div>
      </AnimatedContainer>
    </Section>
  );
}



