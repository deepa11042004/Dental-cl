"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { usePublicDataStore } from "@/store/publicDataStore";
import { resolveImageUrl } from "@/lib/imageUrl";

interface DoctorsProps {
  onOpenBooking: () => void;
}

export default function Doctors({ onOpenBooking }: DoctorsProps) {
  const { doctors: doctorsList, loading } = usePublicDataStore();

  if (!loading && doctorsList.length === 0) return null;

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
          {loading &&
            Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="bg-white rounded-3xl overflow-hidden border border-slate-100/80 shadow-sm h-[480px] animate-pulse">
                <div className="h-[280px] w-full bg-slate-100" />
                <div className="p-6 flex flex-col gap-3">
                  <div className="h-3 bg-slate-100 rounded-full w-1/2" />
                  <div className="h-4 bg-slate-100 rounded-full w-3/4" />
                  <div className="h-3 bg-slate-100 rounded-full w-full" />
                </div>
              </div>
            ))}

          {!loading &&
            doctorsList.map((doc, idx) => {
              const imgUrl = resolveImageUrl(doc.profile_image);
              return (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-100/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group"
                >
                  {/* Doctor Image */}
                  <div className="relative h-[280px] w-full bg-slate-100 overflow-hidden">
                    {imgUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element -- backend-uploaded image, not next/image (see next.config.ts)
                      <img
                        src={imgUrl}
                        alt={doc.name}
                        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300 font-poppins font-bold text-4xl">
                        {doc.name.charAt(0)}
                      </div>
                    )}
                    {doc.experience_years && (
                      <div className="absolute top-4 left-4 bg-primary text-white font-sans text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-sm">
                        {doc.experience_years}+ Years Experience
                      </div>
                    )}
                  </div>

                  {/* Doctor Details */}
                  <div className="p-6 flex flex-col flex-1">
                    <span className="font-sans text-xs text-secondary font-bold uppercase tracking-wider">
                      {doc.specialization}
                    </span>

                    <h4 className="font-poppins font-bold text-lg text-text-primary mt-1">
                      {doc.name}
                    </h4>

                    {doc.qualification && (
                      <span className="font-sans text-xs text-text-secondary mt-1 font-medium italic">
                        {doc.qualification}
                      </span>
                    )}

                    {doc.description && (
                      <p className="font-sans text-xs text-text-secondary mt-4 leading-relaxed line-clamp-3">
                        {doc.description}
                      </p>
                    )}

                    {/* Footer Button */}
                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 mt-auto">
                      <button
                        onClick={onOpenBooking}
                        className="flex-1 py-2 px-4 rounded-xl bg-primary/5 hover:bg-primary text-primary hover:text-white font-poppins font-bold text-xs transition-all text-center flex items-center justify-center gap-1.5"
                      >
                        <Award className="w-3.5 h-3.5" />
                        Consult Dr.
                      </button>
                    </div>
                  </div>

                </motion.div>
              );
            })}
        </div>

      </div>
    </section>
  );
}
