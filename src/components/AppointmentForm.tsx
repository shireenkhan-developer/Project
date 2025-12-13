"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Calendar, Send, Loader2, CheckCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import Section from "./ui/Section";
import SectionTitle from "./ui/SectionTitle";
import AnimatedContainer from "./ui/AnimatedContainer";
import { fadeInUp } from "@/lib/animations";
import { APPOINTMENT_SERVICES } from "@/lib/constants";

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = async (data: AppointmentFormData) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      // EmailJS template parameters
      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        phone: data.phone,
        preferred_date: data.date,
        service: data.service,
        message: data.message || "No additional notes provided",
        to_email: "sarahhayat52@gmail.com",
      };

      // Send email using EmailJS
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        templateParams,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      setSubmitStatus("success");
      reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus("idle");
      }, 5000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus("error");
      setErrorMessage("Failed to send message. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <Section className="bg-white" id="appointment">
      <AnimatedContainer variants={fadeInUp}>
        <SectionTitle
          title="Book Your Appointment"
          subtitle="Take the first step towards healthier, more radiant skin"
        />
      </AnimatedContainer>

      <AnimatedContainer variants={fadeInUp} delay={0.2}>
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-pink/40 via-white to-peach/40 rounded-3xl shadow-xl p-8 md:p-12 border border-pink/20">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-white p-3 rounded-xl shadow-sm">
                <Calendar className="w-6 h-6 text-rose" />
              </div>
              <h3 className="text-2xl font-bold text-text-dark">Schedule Your Visit</h3>
            </div>

            {/* Success Message */}
            {submitStatus === "success" && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-semibold text-green-800">Appointment Request Sent!</p>
                  <p className="text-sm text-green-600">We&apos;ll contact you within 24 hours to confirm.</p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {submitStatus === "error" && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-600">{errorMessage}</p>
              </div>
            )}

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
                  placeholder="Your Name"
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
                  placeholder="your@email.com"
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
                  placeholder="0300-1234567"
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
                  className="w-full px-4 py-3 pr-10 border-2 border-pink rounded-xl focus:ring-4 focus:ring-pink focus:border-rose outline-none transition-all bg-white appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns%3d%22http%3a%2f%2fwww.w3.org%2f2000%2fsvg%22%20viewBox%3d%220%200%2024%2024%22%20fill%3d%22none%22%20stroke%3d%22%23B49286%22%20stroke-width%3d%222%22%20stroke-linecap%3d%22round%22%20stroke-linejoin%3d%22round%22%3e%3cpolyline%20points%3d%226%209%2012%2015%2018%209%22%3e%3c%2fpolyline%3e%3c%2fsvg%3e')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat"
                >
                  <option value="">Select a service</option>
                  {APPOINTMENT_SERVICES.map((service) => (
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
                disabled={isSubmitting}
                className="w-full bg-rose text-white py-4 rounded-xl font-semibold hover:bg-opacity-90 transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Request Appointment
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-sm text-text-gray mt-6">
              We&apos;ll contact you within 24 hours to confirm your appointment
            </p>
          </div>
        </div>
      </AnimatedContainer>
    </Section>
  );
}
