import ContactSection from "@/app/components/ContactSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Aura Dental Clinic",
  description: "Get in touch with Aura Dental Clinic. Book appointments, send inquiries, or reach us via phone and email.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-primary to-secondary">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center">
            <h1 className="font-poppins font-bold text-4xl md:text-5xl text-white leading-tight">
              Get In Touch With Us
            </h1>
            <p className="font-sans text-white/90 text-base md:text-lg mt-4 max-w-2xl mx-auto">
              Have a question about our services or want to book an appointment? We're here to help. Reach out to us anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* FAQ Section */}
      <section className="py-24 bg-bg-alt">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-poppins font-bold text-3xl md:text-[40px] text-text-primary">
              Frequently Asked Questions
            </h2>
            <p className="font-sans text-text-secondary text-base mt-4">
              Can't find the answer you're looking for? Contact us directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                q: "How do I book an appointment?",
                a: "You can book an appointment online using our appointment form, or call us at +91 99999 88888.",
              },
              {
                q: "Do you accept walk-ins?",
                a: "We accept walk-ins based on availability. However, pre-booking is recommended to avoid wait times.",
              },
              {
                q: "What are your working hours?",
                a: "We're open Monday–Saturday, 9 AM–9 PM, and Sunday, 10 AM–5 PM.",
              },
              {
                q: "Do you provide emergency services?",
                a: "Yes, we provide 24/7 dental trauma support. Contact our helpdesk for urgent cases.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept cash, card, UPI, and popular digital payment methods.",
              },
              {
                q: "Do you offer payment plans?",
                a: "Yes, we offer flexible payment options for major treatments. Ask our reception desk for details.",
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="font-poppins font-bold text-lg text-text-primary mb-2">{item.q}</h3>
                <p className="font-sans text-text-secondary text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
