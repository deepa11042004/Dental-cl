"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, User, Heart, Sparkles, Star } from "lucide-react";
import Image from "next/image";

export default function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const videos = [
    {
      id: "implants-journey",
      name: "Rohan Mathur",
      loc: "Greater Kailash, Delhi",
      treatment: "Full-Mouth Dental Implants",
      title: "How I Restored My Bite & Confidence",
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Royalty free test video
      desc: "Rohan lost multiple teeth due to an accident. Dr. Rohan Chandra performed full mouth rehabilitation with immediate loading implants.",
    },
    {
      id: "veneers-makeover",
      name: "Meenakshi Roy",
      loc: "Vasant Vihar, Delhi",
      treatment: "Smile Design (8 Veneers)",
      title: "Transforming My Smile for My Wedding",
      thumbnail: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      desc: "Meenakshi wanted to fix midline gaps and yellowing before her wedding. Her smile makeover took only two sessions.",
    },
    {
      id: "aligners-review",
      name: "Dr. Kavita Sharma",
      loc: "Gurugram, NCR",
      treatment: "Clear Aligners",
      title: "Invisalign Treatment Honest Review",
      thumbnail: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=800",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      desc: "Kavita is a clinical practitioner who wanted alignment without the aesthetic distraction of metallic braces. She chose clear aligners.",
    },
  ];

  return (
    <section id="video-testimonials" className="py-24 bg-bg-alt">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Patient Stories
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Real Video Patient Testimonials
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            Watch firsthand accounts of patients sharing their dental journeys and treatment reviews.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videos.map((vid, idx) => (
            <motion.div
              key={vid.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => setActiveVideo(vid.videoUrl)}
            >
              {/* Thumbnail Container */}
              <div className="relative h-[240px] w-full bg-slate-900 overflow-hidden">
                <Image
                  src={vid.thumbnail}
                  alt={vid.name}
                  fill
                  className="object-cover group-hover:scale-103 transition-transform duration-500 filter brightness-[85%]"
                />

                {/* Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-16 h-16 rounded-full bg-white text-primary flex items-center justify-center shadow-lg shadow-black/20"
                  >
                    <Play className="w-6 h-6 fill-primary ml-1" />
                  </motion.div>
                </div>

                {/* Rating Strip */}
                <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-white font-sans text-[10px] font-bold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-accent stroke-accent" /> 5.0 Google Verified
                </div>

                {/* Treatment Banner */}
                <div className="absolute bottom-4 left-4 bg-primary/90 backdrop-blur-md px-3 py-1 rounded-lg text-white font-poppins text-xs font-bold">
                  {vid.treatment}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-poppins font-bold text-lg text-text-primary group-hover:text-primary transition-colors">
                    {vid.title}
                  </h4>
                  <p className="font-sans text-xs text-text-secondary mt-2.5 leading-relaxed">
                    {vid.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-text-primary font-bold">
                  <User className="w-4 h-4 text-secondary" />
                  <span>{vid.name} • {vid.loc}</span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm"
          >
            {/* Click backdrop to close */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setActiveVideo(null)} />

            {/* Video Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl aspect-video rounded-3xl bg-black overflow-hidden shadow-2xl border border-white/10 z-10"
            >
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black/90 text-white rounded-full transition-colors z-20"
                aria-label="Close video player"
              >
                <X className="w-6 h-6" />
              </button>

              <video
                src={activeVideo}
                autoPlay
                controls
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
