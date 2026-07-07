"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Cpu, Calendar, Star, ShieldCheck, HeartPulse } from "lucide-react";

interface FeaturedTreatmentProps {
  onOpenBooking: () => void;
}

export default function FeaturedTreatment({ onOpenBooking }: FeaturedTreatmentProps) {
  const steps = [
    { duration: "Day 1", title: "Virtual 3D Scan & Plan", desc: "No putty impressions. Digital scanners mapping jaw structures in minutes." },
    { duration: "Week 1", title: "Guided Placement", desc: "Pain-free surgical precision guide inserting titanium posts." },
    { duration: "Months 2-3", title: "Osseointegration", desc: "Implant naturally fuses with the jawbone for solid support." },
    { duration: "Week 12+", title: "Crown Attachment", desc: "Placing customized CAD/CAM zirconia crown for your permanent new smile." },
  ];

  const benefits = [
    "Looks, feels, and functions exactly like natural teeth",
    "Preserves jawbone density and facial structure",
    "98.6% clinically proven lifetime success rate",
    "US-FDA approved materials & titanium bases used",
    "Does not require grinding adjacent teeth",
  ];

  return (
    <section id="featured-treatment" className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="bg-gradient-to-br from-primary via-slate-900 to-slate-950 rounded-[40px] overflow-hidden shadow-2xl relative text-white p-8 md:p-12 lg:p-16">
          {/* Subtle Background Glows */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-3xl" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
            
            {/* Left Column: Details */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <span className="font-sans text-xs uppercase tracking-widest font-extrabold text-accent">
                Signature Treatment Spotlight
              </span>
              <h2 className="font-poppins font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mt-2 text-white">
                World-Class Dental Implants
              </h2>
              <p className="font-sans text-slate-350 text-sm md:text-base mt-4 leading-relaxed">
                Restore missing teeth permanently with Delhi NCR&apos;s leading implantology experts. We specialize in immediate loading implants, flapless pain-free techniques, and full-mouth All-on-4 / All-on-6 reconstructions.
              </p>

              {/* Benefits list */}
              <div className="flex flex-col gap-3 mt-8">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                    <span className="font-sans text-sm md:text-[15px] text-slate-200">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA and Stats */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 mt-10 w-full">
                <button
                  onClick={onOpenBooking}
                  className="px-8 py-4 bg-accent hover:bg-accent-dark text-primary font-poppins font-extrabold text-base rounded-2xl shadow-lg shadow-accent/15 transition-all text-center"
                >
                  Book Implant Consultation
                </button>
                <div className="flex items-center gap-4 py-2">
                  <div className="flex flex-col border-r border-slate-700 pr-6">
                    <span className="font-poppins font-extrabold text-2xl text-secondary leading-none">98.6%</span>
                    <span className="font-sans text-[10px] text-slate-400 mt-1 uppercase tracking-wider">Success Rate</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-poppins font-extrabold text-2xl text-secondary leading-none">LIFETIME</span>
                    <span className="font-sans text-[10px] text-slate-400 mt-1 uppercase tracking-wider">Warranty Provided</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Timeline / Process */}
            <div className="lg:col-span-6 bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-md">
              <h3 className="font-poppins font-bold text-lg text-white mb-6 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-secondary" />
                Implants Treatment Timeline
              </h3>

              <div className="flex flex-col gap-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
                {steps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="flex gap-4 relative"
                  >
                    {/* Circle Indicator */}
                    <div className="w-6 h-6 rounded-full bg-slate-900 border-2 border-secondary flex items-center justify-center shrink-0 z-10 text-[9px] font-bold text-secondary">
                      {idx + 1}
                    </div>

                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="font-poppins font-bold text-sm text-accent bg-accent/10 px-2 py-0.5 rounded">
                          {step.duration}
                        </span>
                        <h4 className="font-poppins font-bold text-sm md:text-base text-white">
                          {step.title}
                        </h4>
                      </div>
                      <p className="font-sans text-xs text-slate-350 mt-1.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
