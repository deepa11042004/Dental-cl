"use client";

import { motion } from "framer-motion";
import {
  ShieldAlert,
  Sparkles,
  RefreshCw,
  Zap,
  Activity,
  Smile,
  Shield,
  Baby,
  Scissors,
  Crown,
  Link as LinkIcon,
  Layers,
  HeartHandshake,
  Wrench,
  Dna,
  Heart,
} from "lucide-react";
import Image from "next/image";

interface ServicesProps {
  onOpenBooking: () => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const servicesList = [
    {
      title: "Dental Implants",
      desc: "Permanent titanium posts replacing missing teeth with natural look & function.",
      icon: <ShieldAlert className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Root Canal Treatment",
      desc: "Pain-free single-sitting RCT using computer-controlled rotary files.",
      icon: <RefreshCw className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Smile Designing",
      desc: "Custom cosmetic makeovers merging alignment, veneers, and aesthetics.",
      icon: <Sparkles className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Teeth Whitening",
      desc: "Laser-activated whitening giving you up to 8 shades lighter in 45 mins.",
      icon: <Zap className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Clear Aligners",
      desc: "Customized digital invisible trays from leading global brands.",
      icon: <Smile className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Metal Braces",
      desc: "Traditional orthodontic brackets for reliable, classic teeth correction.",
      icon: <Shield className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Ceramic Braces",
      desc: "Tooth-colored aesthetic ceramic brackets for discreet orthodontics.",
      icon: <Layers className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Pediatric Dentistry",
      desc: "Warm child-focused checks, cavity care, and protective sealants.",
      icon: <Baby className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Wisdom Tooth Removal",
      desc: "Pain-free surgical extractions of impacted molars with quick recovery.",
      icon: <Scissors className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Dental Crowns",
      desc: "High-strength CAD/CAM zirconium/porcelain caps to restore weak teeth.",
      icon: <Crown className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Dental Bridges",
      desc: "Fixed prosthetics anchoring to neighboring teeth to bridge missing gaps.",
      icon: <LinkIcon className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Veneers & Laminates",
      desc: "Premium custom porcelain shells bonded to correct chips & gaps.",
      icon: <Layers className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1616391182219-e080b4d1043a?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Dentures",
      desc: "Premium lightweight full & partial removable dental appliances.",
      icon: <HeartHandshake className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Full Mouth Rehabilitation",
      desc: "Comprehensive restoration of chewing bites combining implants & crowns.",
      icon: <Wrench className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1504813184591-015556c5c722?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Gum Treatment",
      desc: "Laser scaling, deep cleaning, and pocket sterilization for pyorrhea.",
      icon: <Dna className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=600",
    },
    {
      title: "Oral Surgery",
      desc: "Maxillofacial jaw corrections, biopsy, and complex facial trauma repairs.",
      icon: <Activity className="w-5 h-5" />,
      img: "https://images.unsplash.com/photo-1579684288025-aa47715fd625?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <section id="treatments" className="py-24 bg-bg-alt">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Clinical Excellence
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Comprehensive Dental Care Under One Roof
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            Our multi-disciplinary team provides customized treatments across all major disciplines of modern, digital dentistry.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.05 }}
              className="group relative h-[360px] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 bg-white border border-slate-100/50 flex flex-col justify-end"
            >
              {/* Image background */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Premium gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent group-hover:from-slate-950/90 group-hover:via-slate-900/60 transition-all duration-350" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 flex flex-col items-start text-white">
                {/* Floating Icon */}
                <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center text-white mb-4 shadow-lg shadow-secondary/20">
                  {service.icon}
                </div>

                <h3 className="font-poppins font-bold text-lg leading-snug">
                  {service.title}
                </h3>

                <p className="font-sans text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed opacity-85 group-hover:opacity-100 transition-opacity">
                  {service.desc}
                </p>

                {/* Learn More / Book Consultation */}
                <button
                  onClick={onOpenBooking}
                  className="mt-4 font-poppins font-bold text-xs text-accent hover:text-white flex items-center gap-1.5 transition-colors group/btn"
                >
                  <span>Book Consultation</span>
                  <span className="translate-x-0 group-hover/btn:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
