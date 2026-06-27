"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function ClinicGallery() {
  const images = [
    {
      title: "Luxury Lounge & Reception",
      img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
      size: "lg:col-span-2 lg:row-span-1",
    },
    {
      title: "Advanced Operatory 1",
      img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
      size: "lg:col-span-1 lg:row-span-1",
    },
    {
      title: "Consultation Suite",
      img: "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=800",
      size: "lg:col-span-1 lg:row-span-2",
    },
    {
      title: "Class-B Autoclave Sterilization Room",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
      size: "lg:col-span-1 lg:row-span-1",
    },
    {
      title: "In-House Digital CAD/CAM Lab",
      img: "https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=800",
      size: "lg:col-span-2 lg:row-span-1",
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-bg-alt">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Visual Tour
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Inside Aura Luxury Studio
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            Take a virtual tour of our premium infrastructure, waiting lounges, surgical suites, and sterilization labs in South Delhi.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[280px]">
          {images.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group border border-slate-200/50 bg-slate-100 ${item.size}`}
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-103 transition-transform duration-750"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

              {/* Title */}
              <div className="absolute bottom-6 left-6 text-white z-10">
                <span className="font-sans text-[10px] uppercase tracking-widest font-semibold text-accent">
                  Aura Infrastructure
                </span>
                <h4 className="font-poppins font-bold text-base md:text-lg mt-0.5">
                  {item.title}
                </h4>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
