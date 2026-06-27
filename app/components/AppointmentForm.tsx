"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Smile, CheckCircle2, ChevronRight, User, Phone, Mail, FileText } from "lucide-react";
import confetti from "canvas-confetti";

interface AppointmentFormProps {
  onClose?: () => void;
}

export default function AppointmentForm({ onClose }: AppointmentFormProps) {
  const treatments = [
    "Dental Implants",
    "Clear Aligners / Invisalign",
    "Smile Designing / Veneers",
    "Root Canal Treatment",
    "Teeth Whitening",
    "Pediatric Dental Care",
    "General Consultation & Scaling",
  ];

  const timeSlots = [
    "09:00 AM - 11:00 AM",
    "11:00 AM - 01:00 PM",
    "02:00 PM - 04:00 PM",
    "04:00 PM - 06:00 PM",
    "06:00 PM - 08:00 PM",
  ];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    treatment: "",
    date: "",
    timeSlot: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required";
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      tempErrors.phone = "Please enter a valid 10-digit Indian phone number";
    }
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.treatment) tempErrors.treatment = "Please select a treatment";
    if (!formData.date) tempErrors.date = "Please select a preferred date";
    if (!formData.timeSlot) tempErrors.timeSlot = "Please select a preferred time slot";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate clinical API network call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Fire confetti celebration
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#0F4C81", "#2FA7B8", "#D6B25E", "#22C55E"],
      });
    }, 1800);
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 md:p-10 border border-slate-100 shadow-[0_10px_50px_rgba(0,0,0,0.02)]">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="form-fields"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-2 text-secondary mb-3">
              <Smile className="w-5 h-5 animate-bounce" />
              <span className="font-poppins font-bold text-xs uppercase tracking-widest">
                Priority Booking System
              </span>
            </div>
            <h3 className="font-poppins font-bold text-2xl md:text-3xl text-text-primary">
              Book Your Appointment
            </h3>
            <p className="font-sans text-xs md:text-sm text-text-secondary mt-1.5 mb-8">
              Fill in the details below. Our relationship coordinator will confirm your session within 15 minutes.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col relative">
                  <label htmlFor="name" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-450" />
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm focus:outline-none focus:ring-2 ${
                        errors.name
                          ? "border-red-400 focus:ring-red-200"
                          : "border-slate-200 focus:ring-secondary/55"
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.name}</span>
                  )}
                </div>

                <div className="flex flex-col relative">
                  <label htmlFor="phone" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 w-4 h-4 text-slate-450" />
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? "border-red-400 focus:ring-red-200"
                          : "border-slate-200 focus:ring-secondary/55"
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.phone}</span>
                  )}
                </div>
              </div>

              {/* Row 2: Email & Treatment */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="email" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Email Address <span className="text-slate-400 font-medium">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-450" />
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. rahul@gmail.com"
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm focus:outline-none focus:ring-2 ${
                        errors.email
                          ? "border-red-400 focus:ring-red-200"
                          : "border-slate-200 focus:ring-secondary/55"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.email}</span>
                  )}
                </div>

                <div className="flex flex-col">
                  <label htmlFor="treatment" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Select Treatment *
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-4 top-3.5 w-4 h-4 text-slate-450 pointer-events-none" />
                    <select
                      id="treatment"
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-secondary/55 appearance-none ${
                        errors.treatment ? "border-red-400" : "border-slate-200"
                      }`}
                    >
                      <option value="">Select Treatment Type</option>
                      {treatments.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.treatment && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.treatment}</span>
                  )}
                </div>
              </div>

              {/* Row 3: Date & Time slot */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="date" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-3.5 w-4 h-4 text-slate-450 pointer-events-none" />
                    <input
                      id="date"
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary/55 ${
                        errors.date ? "border-red-400" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.date && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.date}</span>
                  )}
                </div>

                <div className="flex flex-col">
                  <label htmlFor="timeSlot" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Preferred Time Slot *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-3.5 w-4 h-4 text-slate-450 pointer-events-none" />
                    <select
                      id="timeSlot"
                      name="timeSlot"
                      value={formData.timeSlot}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-secondary/55 appearance-none ${
                        errors.timeSlot ? "border-red-400" : "border-slate-200"
                      }`}
                    >
                      <option value="">Select Preferred Time</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.timeSlot && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.timeSlot}</span>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label htmlFor="message" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                  Message / Special Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="e.g. Any symptoms, dental anxiety, or past treatments"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-secondary/55 font-sans text-xs md:text-sm resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 w-full py-4 bg-primary hover:bg-primary-dark disabled:bg-primary/70 text-white font-poppins font-bold text-sm rounded-2xl shadow-lg shadow-primary/20 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Requesting Slot...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Appointment Request</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center py-10"
          >
            <div className="w-16 h-16 rounded-full bg-success/15 text-success flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-poppins font-bold text-2xl md:text-3xl text-text-primary">
              Request Received!
            </h3>
            
            <p className="font-sans text-xs md:text-sm text-text-secondary mt-3 max-w-sm leading-relaxed">
              Thank you, <strong className="text-primary">{formData.name}</strong>. Our relations desk is checking slot availability for <strong className="text-primary">{formData.date}</strong> around <strong className="text-primary">{formData.timeSlot}</strong>.
            </p>

            <div className="mt-8 p-4 bg-slate-50 border border-slate-100 rounded-2xl w-full text-left max-w-sm text-xs font-sans text-text-secondary flex flex-col gap-2">
              <div><strong>Patient Name:</strong> {formData.name}</div>
              <div><strong>Treatment:</strong> {formData.treatment}</div>
              <div><strong>Phone Number:</strong> {formData.phone}</div>
              <div><strong>Reference ID:</strong> Aura-{Math.floor(100000 + Math.random() * 900000)}</div>
            </div>

            <div className="flex gap-4 mt-8 w-full max-w-sm">
              <a
                href="https://wa.me/919999988888?text=Hi,%20I'd%20like%20to%20verify%20my%20dental%20appointment%20request."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-success hover:bg-success/90 text-white font-poppins font-bold text-xs rounded-xl shadow-md text-center"
              >
                Verify on WhatsApp
              </a>
              {onClose && (
                <button
                  onClick={onClose}
                  className="flex-1 py-3 border border-slate-200 hover:border-slate-350 bg-white text-text-primary font-poppins font-bold text-xs rounded-xl transition-all"
                >
                  Close Window
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
