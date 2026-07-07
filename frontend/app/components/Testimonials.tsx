"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { usePublicDataStore } from "@/store/publicDataStore";
import { resolveImageUrl } from "@/lib/imageUrl";

export default function Testimonials() {
  const { testimonials, loading } = usePublicDataStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => {
    if (!isPlaying || testimonials.length === 0) return;
    resetTimeout();
    timeoutRef.current = setTimeout(
      () => setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1)),
      6000
    );
    return () => resetTimeout();
  }, [currentIndex, isPlaying, testimonials.length]);

  const handlePrev = () => setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const handleNext = () => setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  if (!loading && testimonials.length === 0) return null;
  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-white select-none">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">

        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Verified Reviews
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            What Our Patients Say
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            Hear from our patients who have experienced our world-class digital treatments and luxury hospitality.
          </p>
        </div>

        {loading || !current ? (
          <div className="max-w-4xl mx-auto h-[280px] rounded-[32px] bg-slate-100 animate-pulse" />
        ) : (
          <div
            className="relative max-w-4xl mx-auto"
            onMouseEnter={() => setIsPlaying(false)}
            onMouseLeave={() => setIsPlaying(true)}
          >
            {/* Main Card */}
            <div className="overflow-hidden bg-slate-50 border border-slate-100 rounded-[32px] p-8 md:p-12 shadow-sm relative">

              <Quote className="absolute right-8 top-8 w-24 h-24 text-slate-200/50 -rotate-12 pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-start"
                >
                  {/* Stars */}
                  <div className="flex items-center gap-1 text-accent mb-6">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  {current.review_text && (
                    <blockquote className="font-sans text-text-primary text-base md:text-lg leading-relaxed font-medium italic">
                      &ldquo;{current.review_text}&rdquo;
                    </blockquote>
                  )}

                  {/* Patient Profile */}
                  <div className="flex items-center gap-4 mt-8">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-md bg-slate-200 flex items-center justify-center">
                      {resolveImageUrl(current.patient_image) ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={resolveImageUrl(current.patient_image)!}
                          alt={current.patient_name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-poppins font-bold text-slate-500">{current.patient_name.charAt(0)}</span>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-poppins font-bold text-base text-text-primary">
                        {current.patient_name}
                      </span>
                      {current.treatment_received && (
                        <span className="font-poppins text-xs text-secondary font-bold uppercase mt-1 tracking-wider">
                          {current.treatment_received}
                        </span>
                      )}
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>

            {/* Slider Arrows */}
            {testimonials.length > 1 && (
              <div className="flex justify-center md:justify-between items-center gap-4 mt-8 md:absolute md:top-1/2 md:-translate-y-1/2 md:left-[-60px] md:right-[-60px] md:mt-0 px-4">
                <button
                  onClick={handlePrev}
                  className="p-3 bg-white border border-slate-100 hover:border-slate-200 rounded-full text-slate-600 hover:text-primary transition-all shadow-md active:scale-95"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-3 bg-white border border-slate-100 hover:border-slate-200 rounded-full text-slate-600 hover:text-primary transition-all shadow-md active:scale-95"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Dots Indicator */}
            {testimonials.length > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      currentIndex === i ? "bg-primary w-6" : "bg-slate-200 hover:bg-slate-350"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
