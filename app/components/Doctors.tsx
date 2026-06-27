"use client";

import { motion } from "framer-motion";
import { Award, Star, Phone } from "lucide-react";
import Image from "next/image";

interface DoctorsProps {
  onOpenBooking: () => void;
}

export default function Doctors({ onOpenBooking }: DoctorsProps) {
  const doctorsList = [
    {
      name: "Dr. Rohan Chandra",
      qual: "MDS (Prosthodontics & Implantology)",
      exp: "18+ Years Experience",
      spec: "Senior Maxillofacial Implantologist",
      bio: "Trained in immediate loading implant systems in Germany. Completed over 5,000 implants.",
      achievement: "Fellow of ICOI (USA)",
      img: "https://images.unsplash.com/photo-1625498542602-6bd584990960?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Dr. Ananya Sharma",
      qual: "MDS (Orthodontics & Dentofacial Orthopedics)",
      exp: "12+ Years Experience",
      spec: "Certified Clear Aligners & Invisalign Specialist",
      bio: "Aligners expert who has crafted over 1,200 smiles. Awarded top-performing clinical provider.",
      achievement: "Invisalign Diamond Provider",
      img: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Dr. Kabir Malhotra",
      qual: "MDS (Conservative Dentistry & Endodontics)",
      exp: "14+ Years Experience",
      spec: "Root Canal Specialist & Micro-Endodontist",
      bio: "Specializes in single-sitting microscopic root canal therapy and aesthetic tooth restorations.",
      achievement: "Member of IES (India)",
      img: "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Dr. Meera Sen",
      qual: "MDS (Pediatric & Preventive Dentistry)",
      exp: "10+ Years Experience",
      spec: "Consultant Pediatric & Preventive Dentist",
      bio: "Highly experienced in child dental care, special needs kids care, and preventive sealants.",
      achievement: "Author of Pediatric Oral Care guides",
      img: "https://images.unsplash.com/photo-1651008011912-b683e2635d0b?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <section id="doctors" className="py-24 bg-bg-alt">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Our Dental Team
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Meet Our Dental Experts
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            Our specialists are highly qualified MDS degree holders, bringing together national and international clinical expertise.
          </p>
        </div>

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctorsList.map((doc, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group"
            >
              {/* Doctor Image */}
              <div className="relative h-[280px] w-full bg-slate-100 overflow-hidden">
                <Image
                  src={doc.img}
                  alt={doc.name}
                  fill
                  className="object-cover object-top group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary text-white font-sans text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-sm">
                  {doc.exp}
                </div>
              </div>

              {/* Doctor Details */}
              <div className="p-6 flex flex-col flex-1">
                <span className="font-sans text-xs text-secondary font-bold uppercase tracking-wider">
                  {doc.spec}
                </span>
                
                <h4 className="font-poppins font-bold text-lg text-text-primary mt-1">
                  {doc.name}
                </h4>

                <span className="font-sans text-xs text-text-secondary mt-1 font-medium italic">
                  {doc.qual}
                </span>

                <p className="font-sans text-xs text-text-secondary mt-4 leading-relaxed line-clamp-3">
                  {doc.bio}
                </p>

                {/* Achievements Badge */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-text-primary font-bold">
                  <Award className="w-4 h-4 text-accent shrink-0" />
                  <span>{doc.achievement}</span>
                </div>

                {/* Footer Buttons */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4 mt-auto">
                  <button
                    onClick={onOpenBooking}
                    className="flex-1 py-2 px-4 rounded-xl bg-primary/5 hover:bg-primary text-primary hover:text-white font-poppins font-bold text-xs transition-all text-center"
                  >
                    Consult Dr.
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href="#"
                      className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-primary transition-colors rounded-lg flex items-center justify-center"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-primary transition-colors rounded-lg flex items-center justify-center"
                      aria-label="Twitter"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                    </a>
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
