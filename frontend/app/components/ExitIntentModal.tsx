"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Phone, Award } from "lucide-react";

interface ExitIntentModalProps {
  onOpenBooking: () => void;
}

export default function ExitIntentModal({ onOpenBooking }: ExitIntentModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Check if user has already seen this promo modal using a persistent cookie
    const match = document.cookie.match(new RegExp('(^| )promo_popup_seen=([^;]+)'));
    const hasSeen = match ? match[2] : null;
    if (hasSeen === "true") return;

    // Show the popup after 10 seconds of navigating/staying on the site
    const timer = setTimeout(() => {
      setIsOpen(true);
      // Immediately set the cookie so it doesn't show again in future sessions or visits
      document.cookie = "promo_popup_seen=true; max-age=31536000; path=/; SameSite=Lax";
    }, 10000);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setSubmitted(true);
    // After 2s, close
    setTimeout(() => {
      setIsOpen(false);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg overflow-hidden bg-white rounded-3xl shadow-2xl shadow-slate-950/20 border border-slate-100 p-8 md:p-10 z-10"
        >
          {/* Header background glow */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-secondary to-accent" />

          {/* Close button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 p-2 text-text-secondary hover:text-primary transition-colors rounded-full hover:bg-slate-50"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <div className="flex flex-col text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent mb-4">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-poppins font-bold text-2xl md:text-3xl text-text-primary">
                Wait! Before You Leave
              </h3>
              <p className="font-sans text-sm text-text-secondary mt-2 max-w-sm mx-auto">
                Get an exclusive <strong className="text-primary">₹1,000 Voucher</strong> for your first premium consultation + a free digital dental scan.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
                <input
                  type="tel"
                  placeholder="Enter Mobile Number"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-secondary/55 text-sm font-sans"
                />
                <input
                  type="email"
                  placeholder="Enter Email Address (Optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-secondary/55 text-sm font-sans"
                />
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary hover:from-primary-dark hover:to-secondary-dark text-white font-poppins font-bold text-[15px] shadow-lg shadow-primary/25 hover:shadow-xl transition-all"
                >
                  Claim My ₹1,000 Voucher
                </button>
              </form>

              <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-slate-100 text-xs text-text-secondary font-medium">
                <span className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-accent" /> Premium Dental Specialists
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-4 h-4 text-primary animate-bounce" /> Call Support
                </span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col text-center items-center py-6">
              <div className="w-16 h-16 rounded-full bg-success/15 text-success flex items-center justify-center mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-poppins font-bold text-2xl text-text-primary">
                Voucher Claimed!
              </h3>
              <p className="font-sans text-sm text-text-secondary mt-2">
                We have sent your exclusive coupon details via SMS.
              </p>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking();
                }}
                className="mt-6 px-6 py-2.5 bg-primary text-white rounded-full font-sans text-sm font-semibold shadow-md shadow-primary/10"
              >
                Book consultation now
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
