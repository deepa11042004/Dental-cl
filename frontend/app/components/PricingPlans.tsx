"use client";

import { motion } from "framer-motion";
import { Check, Info, ShieldAlert, CreditCard } from "lucide-react";

interface PricingPlansProps {
  onOpenBooking: () => void;
}

export default function PricingPlans({ onOpenBooking }: PricingPlansProps) {
  const plans = [
    {
      name: "Preventive Care",
      desc: "Perfect for routine annual maintenance and family health checkups.",
      price: "₹1,999",
      period: "per year",
      features: [
        "2 Comprehensive Oral Assessments",
        "2 Scaling & Ultrasonic Polishing",
        "2 Intraoral Digital 3D Scans",
        "Unlimited Digital Bitewing X-Rays",
        "10% discount on Root Canals & Fillings",
      ],
      cta: "Subscribe Plan",
      popular: false,
    },
    {
      name: "Smile Luxury",
      desc: "Designed for individuals looking for implants, whitening, and cosmetics.",
      price: "₹4,999",
      period: "per year",
      features: [
        "Everything in Preventive Care",
        "1 Laser Teeth Whitening session",
        "Comprehensive Smile Design Consultation",
        "Study Models & Orthodontic Analysis",
        "15% discount on Implants & Veneers",
        "Zero-Interest EMI Options available",
      ],
      cta: "Choose Smile Luxury",
      popular: true,
    },
    {
      name: "Family Premium",
      desc: "Complete comprehensive coverage for up to 4 family members.",
      price: "₹7,999",
      period: "per year",
      features: [
        "Preventive Care for up to 4 members",
        "2 Pediatric Dental Fluoride treatments",
        "Emergency consultations included",
        "15% flat discount on RCTs & Crowns",
        "20% discount on Teeth Whitening",
        "Dedicated Relationship Dentist manager",
      ],
      cta: "Subscribe Family",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Flexible Plans
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Affordable Premium Dental Plans
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            Maximize your dental health with clear packages and interest-free EMI options from leading financial providers.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-[32px] p-8 md:p-10 border flex flex-col justify-between relative ${
                plan.popular
                  ? "bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-950/15"
                  : "bg-slate-50 text-text-primary border-slate-200/60"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-accent text-primary font-poppins font-bold text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md shadow-accent/10">
                  Most Popular Choice
                </span>
              )}

              <div>
                <h4 className="font-poppins font-bold text-xl">{plan.name}</h4>
                <p className={`font-sans text-xs mt-2.5 leading-relaxed ${plan.popular ? "text-slate-350" : "text-text-secondary"}`}>
                  {plan.desc}
                </p>

                {/* Price Display */}
                <div className="my-8 flex items-baseline gap-1.5">
                  <span className="font-poppins font-black text-4xl md:text-5xl">{plan.price}</span>
                  <span className={`font-sans text-xs ${plan.popular ? "text-slate-400" : "text-text-secondary"}`}>
                    / {plan.period}
                  </span>
                </div>

                {/* Features Checkbox */}
                <div className="flex flex-col gap-4 border-t border-slate-200/20 pt-6">
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        plan.popular ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"
                      }`}>
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-sans text-xs md:text-sm leading-tight">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={onOpenBooking}
                className={`mt-10 w-full py-4 rounded-2xl font-poppins font-bold text-sm transition-all text-center ${
                  plan.popular
                    ? "bg-accent hover:bg-accent-dark text-primary shadow-lg shadow-accent/15"
                    : "bg-primary hover:bg-primary-dark text-white shadow-md shadow-primary/10"
                }`}
              >
                {plan.cta}
              </button>

            </motion.div>
          ))}
        </div>

        {/* EMI Finance Notice */}
        <div className="mt-16 bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
              <CreditCard className="w-6 h-6" />
            </div>
            <div className="flex flex-col text-left">
              <h4 className="font-poppins font-bold text-base text-text-primary">
                Easy Zero-Interest Monthly EMI
              </h4>
              <p className="font-sans text-xs text-text-secondary mt-1">
                Make clinical payments simple. Starts at just ₹1,500/month with partner providers (Bajaj Finserv, Pine Labs, HDFC).
              </p>
            </div>
          </div>
          <button
            onClick={onOpenBooking}
            className="px-6 py-3 border border-slate-200 hover:border-slate-350 hover:bg-white text-text-primary font-poppins font-bold text-xs rounded-xl transition-all shrink-0"
          >
            Check My EMI Eligibility
          </button>
        </div>

      </div>
    </section>
  );
}
