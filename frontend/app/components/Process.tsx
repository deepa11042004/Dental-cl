"use client";

import { motion } from "framer-motion";
import { SearchCheck, Stethoscope, FileCode2, Zap, Smile, CheckCircle2 } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      icon: <SearchCheck className="w-5 h-5" />,
      title: "Consultation",
      desc: "Meet our specialists for an interactive dental assessment & intraoral 3D scans.",
    },
    {
      num: "02",
      icon: <Stethoscope className="w-5 h-5" />,
      title: "Diagnosis",
      desc: "Perform low-radiation digital CBCT scans to analyze bone structure.",
    },
    {
      num: "03",
      icon: <FileCode2 className="w-5 h-5" />,
      title: "Planning",
      desc: "Simulate treatment goals in AI software and receive a transparent pricing quote.",
    },
    {
      num: "04",
      icon: <Zap className="w-5 h-5" />,
      title: "Procedure",
      desc: "Get premium, pain-free treatments from MDS specialists in sterilized setups.",
    },
    {
      num: "05",
      icon: <Smile className="w-5 h-5" />,
      title: "Recovery",
      desc: "Heal quickly using customized laser therapies and follow-up support.",
    },
    {
      num: "06",
      icon: <CheckCircle2 className="w-5 h-5" />,
      title: "Follow Up",
      desc: "Routine wellness hygiene inspections and clinical warranty checks.",
    },
  ];

  return (
    <section id="process" className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Patient Pathway
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Your Journey To A Perfect Smile
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            We simplify clinical pathways into clear, comfort-oriented stages to keep you informed at all times.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[44px] left-[50px] right-[50px] h-[2px] bg-slate-100 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 relative z-10">
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left group"
              >
                {/* Circle Icon and Number */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 group-hover:bg-primary text-secondary group-hover:text-white border-2 border-slate-100 group-hover:border-primary flex items-center justify-center transition-all duration-300 shadow-sm shadow-slate-100">
                    {step.icon}
                  </div>
                  <span className="absolute -bottom-2 -right-2 bg-accent text-primary font-poppins font-black text-xs px-2 py-0.5 rounded-md shadow-sm">
                    {step.num}
                  </span>
                </div>

                {/* Step Details */}
                <h4 className="font-poppins font-bold text-base text-text-primary mt-1 group-hover:text-primary transition-colors">
                  {step.title}
                </h4>
                <p className="font-sans text-xs text-text-secondary mt-2 leading-relaxed max-w-[200px] lg:max-w-none">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
