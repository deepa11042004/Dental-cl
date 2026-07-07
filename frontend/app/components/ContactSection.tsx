"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, ShieldAlert, Send } from "lucide-react";
import { contactInquiriesApi } from "@/lib/api/contactInquiries";
import { getErrorMessage } from "@/lib/api/types";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setServerError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setServerError("");
    try {
      await contactInquiriesApi.submit(formData);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">

        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Get In Touch
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Visit Our Luxury Clinic
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            We are conveniently located in the heart of South Delhi, featuring valet parking and clean, safe clinical spaces.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left: Map + Info Stack */}
          <div className="flex flex-col gap-8">
            {/* Google Maps */}
            <div className="rounded-3xl overflow-hidden shadow-md border border-slate-200/50 h-[380px] md:h-[420px] relative">
              <iframe
                title="Aura Dental Clinic Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.5161048633346!2d77.2409!3d28.5342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3d2aaaaaaaaaaaa%3A0x123456789abcdef!2sM-Block%20Market%2C%20Greater%20Kailash%20II%2C%20New%20Delhi%2C%20Delhi%20110048!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>

            {/* Contact Details */}
            <div className="bg-slate-50 p-8 md:p-8 rounded-3xl border border-slate-100 flex flex-col gap-6">
            
            <div className="flex flex-col gap-6">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-poppins font-bold text-sm text-text-primary">Clinic Address</h4>
                  <p className="font-sans text-xs md:text-sm text-text-secondary mt-1 leading-relaxed">
                    M-45, Greater Kailash II, M Block Market,<br />
                    New Delhi, Delhi 110048, India
                  </p>
                </div>
              </div>

              {/* Call */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-poppins font-bold text-sm text-text-primary">Phone Numbers</h4>
                  <p className="font-sans text-xs md:text-sm text-text-secondary mt-1 leading-relaxed">
                    <a href="tel:+918076729789" className="hover:text-primary">+91 99999 88888</a> (Helpdesk)<br />
                    <a href="tel:+911144556677" className="hover:text-primary">+91 11 4455 6677</a> (Reception)
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-poppins font-bold text-sm text-text-primary">Email Support</h4>
                  <p className="font-sans text-xs md:text-sm text-text-secondary mt-1 leading-relaxed">
                    <a href="mailto:info@auradentaldelhi.in" className="hover:text-primary">info@auradentaldelhi.in</a><br />
                    <a href="mailto:appointments@auradentaldelhi.in" className="hover:text-primary">appointments@auradentaldelhi.in</a>
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-200/60 flex items-center justify-center text-slate-600 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-poppins font-bold text-sm text-text-primary">Working Hours</h4>
                  <p className="font-sans text-xs md:text-sm text-text-secondary mt-1 leading-relaxed">
                    Monday – Saturday: 09:00 AM – 09:00 PM<br />
                    Sunday: 10:00 AM – 05:00 PM
                  </p>
                </div>
              </div>
            </div>

            </div>

            {/* Trauma Support */}
            <div className="flex items-center gap-2 text-xs text-red-500 font-bold">
              <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
              <span>24/7 Dental Trauma Support</span>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-secondary p-6 md:p-8">
              <h3 className="font-poppins font-bold text-xl md:text-2xl text-white">Send us a Message</h3>
              <p className="font-sans text-sm text-white/85 mt-1">We'll respond within 2 hours during business hours</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4">
              {submitSuccess && (
                <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-green-700 font-sans text-sm font-medium">
                  Thank you! Your message has been sent. We'll be in touch soon.
                </div>
              )}

              {serverError && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 font-sans text-xs font-medium">
                  {serverError}
                </div>
              )}

              <div>
                <label className="font-poppins font-bold text-xs text-text-primary block mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  placeholder="Your name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-poppins font-bold text-xs text-text-primary block mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="font-poppins font-bold text-xs text-text-primary block mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50"
                    placeholder="9876543210"
                  />
                </div>
              </div>

              <div>
                <label className="font-poppins font-bold text-xs text-text-primary block mb-2">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  placeholder="e.g., Implant Consultation"
                />
              </div>

              <div>
                <label className="font-poppins font-bold text-xs text-text-primary block mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                  placeholder="Tell us how we can help..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-primary hover:bg-primary-dark disabled:opacity-70 text-white font-poppins font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 mt-6"
              >
                {isSubmitting ? "Sending..." : <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>}
              </button>

              <p className="text-center text-xs text-text-secondary font-sans">
                We respect your privacy. Your info is secure with us.
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
