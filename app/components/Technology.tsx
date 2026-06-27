"use client";

import { motion } from "framer-motion";
import { Sparkles, Cpu, Award, Zap, Laptop, BrainCircuit } from "lucide-react";
import Image from "next/image";

export default function Technology() {
  const techList = [
    {
      title: "Intraoral 3D Scanner",
      desc: "Produces high-definition digital 3D models of your teeth in under 2 minutes. Eliminates the need for messy, uncomfortable tray impressions.",
      benefit: "Extremely comfortable & highly precise crown fitting.",
      icon: <Laptop className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1513224502586-d1e655cfdeee?auto=format&fit=crop&q=80&w=400", // Wait, let's use a valid dental scanner mockup or tool
      fallbackImg: "https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=400",
    },
    {
      title: "In-House CAD/CAM Milling",
      desc: "Computer-aided design and milling. Allows us to design, fabricate, and fit custom ceramic crowns, bridges, and veneers in a single visit.",
      benefit: "Complete crown placement in a single appointment.",
      icon: <Cpu className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400",
    },
    {
      title: "Soft-Tissue Dental Lasers",
      desc: "Utilizes targeted laser wavelengths for gum therapy, sterilization, and contouring. Replaces dental scalpels for bleeding-free, stitch-free gum surgeries.",
      benefit: "Virtually pain-free procedure with instant recovery.",
      icon: <Zap className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400",
    },
    {
      title: "AI-Powered Diagnostics",
      desc: "Algorithms scan radiographic images to detect microscopic bone loss, dental decay, and structural abnormalities that may bypass the human eye.",
      benefit: "Accurate, objective, early-stage cavity detection.",
      icon: <BrainCircuit className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=400",
    },
    {
      title: "Digital Smile Design (DSD)",
      desc: "Enables clinical cosmetic planning. We take facial metrics and simulate your customized post-treatment smile outcome before starting any work.",
      benefit: "Pre-visualize and co-design your final smile.",
      icon: <Sparkles className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=400",
    },
    {
      title: "Low-Radiation Cone Beam CT",
      desc: "Produces comprehensive 3D dental X-Rays of jaw bones, nerve pathways, and sinuses. Provides 90% less radiation exposure than medical CT machines.",
      benefit: "Ensures precise implant and wisdom tooth pre-surgery planning.",
      icon: <Award className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400",
    },
  ];

  return (
    <section id="technology" className="py-24 bg-bg-alt">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Modern Operatory
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Advanced Tech For Better Clinical Outcomes
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            We invest in the latest global clinical innovations to guarantee faster treatments, higher success rates, and optimal patient comfort.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techList.map((tech, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.05 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Image */}
              <div className="relative h-[200px] w-full bg-slate-50">
                <Image
                  src={tech.img}
                  alt={tech.title}
                  fill
                  className="object-cover group-hover:scale-103 transition-transform duration-500"
                />
                {/* Floating Icon */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg">
                  {tech.icon}
                </div>
              </div>

              {/* Info */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-poppins font-bold text-lg text-text-primary group-hover:text-primary transition-colors">
                  {tech.title}
                </h3>
                <p className="font-sans text-xs text-text-secondary mt-3 leading-relaxed flex-1">
                  {tech.desc}
                </p>
                {/* Benefit Alert */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-start gap-2 text-xs text-text-primary font-semibold">
                  <div className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-success font-bold">Benefit: </strong>
                    {tech.benefit}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
