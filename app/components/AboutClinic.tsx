"use client";

import { motion } from "framer-motion";
import { Award, Compass, ShieldAlert, UsersRound, Star } from "lucide-react";
import Image from "next/image";

export default function AboutClinic() {
  const timeline = [
    { year: "2011", title: "Founded", desc: "Started as a boutique single-chair implant studio in Greater Kailash, Delhi." },
    { year: "2016", title: "Expansion", desc: "Opened two multi-operatory dental hospitals in Gurugram and Noida." },
    { year: "2021", title: "Digital Shift", desc: "Fully integrated 3D scanners, CAD/CAM in-house dental labs, and AI imaging." },
    { year: "2025", title: "National Acclaim", desc: "Awarded 'Best Premium Dental Clinic in Delhi NCR' for sterilization & patient care." },
  ];

  return (
    <section id="about" className="py-24 bg-bg-alt">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Founder / Doctor Image */}
          <div className="lg:col-span-5 relative h-[500px] md:h-[600px] w-full">
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-secondary/10 rounded-[32px] rotate-3 scale-95" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="relative w-full h-[95%] rounded-[32px] overflow-hidden shadow-xl border border-slate-200"
            >
              <Image
                src="https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=800"
                alt="Dr. Rohan Chandra - Founder of Aura Dental Luxury Studio"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex flex-col justify-end p-8">
                <span className="font-sans text-xs uppercase tracking-widest font-semibold text-accent">
                  Founder & Clinical Director
                </span>
                <h4 className="font-poppins font-bold text-2xl text-white mt-1">
                  Dr. Rohan Chandra, MDS
                </h4>
                <p className="font-sans text-xs text-slate-350 mt-1">
                  Maxillofacial Implantologist & Cosmetic Expert • 18+ Yrs Exp
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Story, Mission & Timeline */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
              Our Legacy of Care
            </span>
            <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
              About Our Dental Clinic
            </h2>
            <p className="font-sans text-text-secondary text-base mt-4 leading-relaxed">
              Established in the heart of South Delhi, Aura Dental Luxury Studio has spent over a decade delivering patient-first dental care. We specialize in complex full-mouth rehabilitation, premium dental implants, aesthetic smile corrections, and invisible aligners.
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 w-full">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <h4 className="font-poppins font-semibold text-[15px] text-text-primary">Our Mission</h4>
                  <p className="font-sans text-xs text-text-secondary mt-1 leading-relaxed">
                    To merge top-tier clinical dentistry with absolute safety, digital precision, and unmatched comfort.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <UsersRound className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <h4 className="font-poppins font-semibold text-[15px] text-text-primary">Patient-Centric Values</h4>
                  <p className="font-sans text-xs text-text-secondary mt-1 leading-relaxed">
                    Prioritizing patient comfort, clear diagnoses, transparent pricing, and gentle dental procedures.
                  </p>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="mt-10 w-full pt-8 border-t border-slate-200">
              <h4 className="font-poppins font-bold text-base text-text-primary mb-6">
                Our Journey of Milestones
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {timeline.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex gap-4 items-start"
                  >
                    <span className="font-poppins font-extrabold text-lg text-accent leading-none">
                      {item.year}
                    </span>
                    <div className="flex flex-col">
                      <h5 className="font-poppins font-semibold text-sm text-text-primary">
                        {item.title}
                      </h5>
                      <p className="font-sans text-[11px] text-text-secondary mt-1 leading-relaxed">
                        {item.desc}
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
