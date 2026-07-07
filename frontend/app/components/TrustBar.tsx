"use client";

import { motion } from "framer-motion";
import { Users, Calendar, Award, ClipboardCheck, Star, ShieldCheck } from "lucide-react";

export default function TrustBar() {
  const trustItems = [
    { icon: <Users className="w-5 h-5" />, value: "50,000+", label: "Happy Patients" },
    { icon: <Calendar className="w-5 h-5" />, value: "15+", label: "Years Experience" },
    { icon: <Award className="w-5 h-5" />, value: "25+", label: "Expert Dentists" },
    { icon: <ClipboardCheck className="w-5 h-5" />, value: "100,000+", label: "Procedures Done" },
    { icon: <Star className="w-5 h-5 fill-accent stroke-accent" />, value: "4.9/5", label: "Google Reviews" },
    { icon: <ShieldCheck className="w-5 h-5" />, value: "100%", label: "Sterilized Protocol" },
  ];

  return (
    <section className="relative z-20 -mt-8 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] p-6 md:p-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 divide-y md:divide-y-0 lg:divide-x divide-slate-100">
          {trustItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`flex flex-col items-center text-center p-3 ${
                idx >= 2 ? "pt-6 md:pt-3" : ""
              } ${idx >= 3 ? "lg:pt-3" : ""}`}
            >
              <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-secondary mb-3">
                {item.icon}
              </div>
              <span className="font-poppins font-extrabold text-lg md:text-xl text-primary leading-tight">
                {item.value}
              </span>
              <span className="font-sans text-xs text-text-secondary mt-1 font-medium tracking-wide">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
