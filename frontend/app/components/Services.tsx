"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { usePublicDataStore } from "@/store/publicDataStore";
import { resolveImageUrl } from "@/lib/imageUrl";

interface ServicesProps {
  onOpenBooking: () => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const { treatments, loading } = usePublicDataStore();

  if (!loading && treatments.length === 0) return null;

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
          {loading &&
            Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="h-[360px] rounded-3xl bg-slate-200/60 animate-pulse" />
            ))}

          {!loading &&
            treatments.map((service, idx) => {
              const imgUrl = resolveImageUrl(service.treatment_image);
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: (idx % 4) * 0.05 }}
                  className="group relative h-[360px] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 bg-white border border-slate-100/50 flex flex-col justify-end"
                >
                  {/* Image background */}
                  <div className="absolute inset-0 z-0 bg-slate-800">
                    {imgUrl && (
                      // eslint-disable-next-line @next/next/no-img-element -- backend-uploaded image, not next/image (see next.config.ts)
                      <img
                        src={imgUrl}
                        alt={service.treatment_name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    {/* Premium gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent group-hover:from-slate-950/90 group-hover:via-slate-900/60 transition-all duration-350" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 p-6 flex flex-col items-start text-white">
                    {/* Floating Icon */}
                    <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center text-white mb-4 shadow-lg shadow-secondary/20">
                      <Sparkles className="w-5 h-5" />
                    </div>

                    <h3 className="font-poppins font-bold text-lg leading-snug">
                      {service.treatment_name}
                    </h3>

                    {service.short_description && (
                      <p className="font-sans text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed opacity-85 group-hover:opacity-100 transition-opacity">
                        {service.short_description}
                      </p>
                    )}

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
              );
            })}
        </div>

      </div>
    </section>
  );
}
