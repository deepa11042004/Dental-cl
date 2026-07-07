"use client";

import { motion } from "framer-motion";
import { Phone, MessageSquare, CalendarCheck, ShieldAlert } from "lucide-react";

interface EmergencyBannerProps {
  onOpenBooking: () => void;
}

export default function EmergencyBanner({ onOpenBooking }: EmergencyBannerProps) {
  return (
    <section className="py-16 bg-slate-950 text-white relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-secondary/15 rounded-full blur-3xl" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 md:p-12 backdrop-blur-md flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Details */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-500/10 rounded-full text-red-400 font-sans text-xs font-bold uppercase tracking-wider mb-4">
              <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
              <span>Dental Crisis Support</span>
            </div>
            <h2 className="font-poppins font-bold text-2xl md:text-3xl lg:text-4xl text-white leading-tight">
              Need Immediate Dental Assistance?
            </h2>
            <p className="font-sans text-slate-350 text-sm md:text-base mt-3 leading-relaxed">
              We provide priority emergency relief slots for severe toothaches, broken dental restorations, fractured jawbones, and knocked-out teeth. Available 24/7.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto shrink-0">
            {/* Call button */}
            <a
              href="tel:+918076729789"
              className="px-6 py-4 bg-red-550 hover:bg-red-650 text-white font-poppins font-bold text-[15px] rounded-2xl transition-all shadow-lg shadow-red-500/10 hover:shadow-xl hover:shadow-red-500/20 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5 animate-pulse" />
              <span>Call +91 99999 88888</span>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918076729789?text=EMERGENCY:%20I%20need%20immediate%20dental%20assistance."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 bg-success hover:bg-success/90 text-white font-poppins font-bold text-[15px] rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-success/10 hover:-translate-y-0.5"
            >
              <MessageSquare className="w-5 h-5" />
              <span>WhatsApp Emergency</span>
            </a>

            {/* Form button */}
            <button
              onClick={onOpenBooking}
              className="px-6 py-4 bg-white hover:bg-slate-100 text-slate-900 font-poppins font-bold text-[15px] rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <CalendarCheck className="w-5 h-5 text-primary" />
              <span>Priority Booking</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
