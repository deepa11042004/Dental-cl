"use client";

import { motion } from "framer-motion";
import {
  Cpu,
  Heart,
  Award,
  Globe,
  Coins,
  Clock,
  Smile,
  Laptop,
} from "lucide-react";
import Image from "next/image";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Cpu className="w-5 h-5" />,
      title: "Advanced Technology",
      desc: "3D scanners, CAD/CAM printing, and AI-assisted treatment diagnostics.",
    },
    {
      icon: <Heart className="w-5 h-5" />,
      title: "Pain-Free Dentistry",
      desc: "Sedation dentistry, soft-tissue lasers, and micro-needling anesthesia.",
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: "Experienced Specialists",
      desc: "Expert consultants trained at top national and international institutions.",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      title: "International Standards",
      desc: "100% adherence to ISO sterilization, OSHA standards & FDA-approved components.",
    },
    {
      icon: <Coins className="w-5 h-5" />,
      title: "Transparent Pricing",
      desc: "Zero hidden charges. Itemized digital quotes with flexible monthly EMI plans.",
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Emergency Support",
      desc: "24/7 emergency dentist on-call for immediate pain relief and repairs.",
    },
    {
      icon: <Smile className="w-5 h-5" />,
      title: "Family-Friendly Care",
      desc: "Dedicated child-care wings designed to make pediatric treatments fun.",
    },
    {
      icon: <Laptop className="w-5 h-5" />,
      title: "Digital Dentistry",
      desc: "Same-day dental restorations, virtual smile mockups, and computerized scans.",
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column (Image) */}
          <div className="lg:col-span-5 relative h-[500px] md:h-[600px] w-full">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10 rounded-[32px] -rotate-3 scale-95" />
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="relative w-full h-[95%] rounded-[32px] overflow-hidden shadow-xl border border-slate-100"
            >
              <Image
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=800"
                alt="Modern Premium Dental Clinic Environment Delhi NCR"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent flex items-end p-8">
                <div className="text-white">
                  <span className="font-sans text-xs uppercase tracking-widest font-semibold text-accent">
                    World-Class Infrastructure
                  </span>
                  <h4 className="font-poppins font-bold text-xl mt-1">
                    Premium Sterilized Dental Care Operatory
                  </h4>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column (Feature Grid) */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
              The Aura Distinction
            </span>
            <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
              Why Patients Trust Our Clinic
            </h2>
            <p className="font-sans text-text-secondary text-base mt-4 max-w-xl">
              We redefine traditional clinical care by providing an exceptional experience that blends advanced medical standards with luxury hospitality.
            </p>

            {/* Features list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 w-full">
              {features.map((feat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="p-5 rounded-2xl border border-slate-100 hover:border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-lg transition-all duration-300 group flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white flex items-center justify-center transition-all duration-300 shrink-0">
                    {feat.icon}
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-poppins font-semibold text-[15px] text-text-primary group-hover:text-primary transition-colors">
                      {feat.title}
                    </h4>
                    <p className="font-sans text-xs text-text-secondary mt-1.5 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
