"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Amit Verma",
      role: "Business Director",
      loc: "Gurugram",
      treatment: "Full-Mouth Dental Implants",
      rating: 5,
      text: "The All-on-4 dental implants procedure at Aura was absolutely seamless. I was terrified of dental surgery, but Dr. Rohan and his surgical team made it completely pain-free. The post-operative care was exemplary, and the new zirconia teeth function exactly like natural ones. Truly Delhi's best.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Priya Nair",
      role: "Creative Designer",
      loc: "South Delhi",
      treatment: "Clear Aligners / Invisalign",
      rating: 5,
      text: "I completed my Invisalign treatment in just 8 months here! The 3D digital scanner took perfect measurements without that awful gag-inducing putty. The transparent pricing and zero hidden costs made them my choice. My teeth are perfectly straight now, and I couldn't be happier.",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Vikram Malhotra",
      role: "Senior Advocate",
      loc: "New Delhi",
      treatment: "Porcelain Veneers & Smile Makeover",
      rating: 5,
      text: "Aura Dental is like a high-end luxury resort that happens to do elite dentistry. I got 8 porcelain veneers done for my chipped, discolored front teeth. The digital smile design pre-visualization was spot on. Highly recommend for cosmetic makeovers.",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Sunita Gupta",
      role: "Homemaker",
      loc: "Noida",
      treatment: "Laser Teeth Whitening",
      rating: 5,
      text: "Got laser whitening before my daughter's wedding. Done in 45 minutes, no sensitivity issues at all, and my teeth look so bright and clean! The clinic is exceptionally sterile and follows strict safety protocols. Exceptional care.",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    },
    {
      name: "Dr. Rahul Sen",
      role: "Associate Professor",
      loc: "Delhi NCR",
      treatment: "Single-Sitting Microscopic RCT",
      rating: 5,
      text: "As an academician, I appreciate precision. Their single-sitting root canal treatment under dental operating microscope is exceptional. Fast, pain-free, and clean. Dr. Kabir is a master endodontist. Highly recommended.",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    if (!isPlaying) return;
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setCurrentIndex((prevIndex) =>
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        ),
      6000
    );

    return () => {
      resetTimeout();
    };
  }, [currentIndex, isPlaying, testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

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

        {/* Carousel Container */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          {/* Main Card */}
          <div className="overflow-hidden bg-slate-50 border border-slate-100 rounded-[32px] p-8 md:p-12 shadow-sm relative">
            
            {/* Quote Icon Background */}
            <Quote className="absolute right-8 top-8 w-24 h-24 text-slate-200/50 -rotate-12 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-start"
              >
                {/* Stars */}
                <div className="flex items-center gap-1 text-accent mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="font-sans text-text-primary text-base md:text-lg leading-relaxed font-medium italic">
                  &ldquo;{testimonials[currentIndex].text}&rdquo;
                </blockquote>

                {/* Patient Profile */}
                <div className="flex items-center gap-4 mt-8">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-md">
                    <Image
                      src={testimonials[currentIndex].img}
                      alt={testimonials[currentIndex].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-poppins font-bold text-base text-text-primary">
                      {testimonials[currentIndex].name}
                    </span>
                    <span className="font-sans text-[11px] text-text-secondary">
                      {testimonials[currentIndex].role} • {testimonials[currentIndex].loc}
                    </span>
                    <span className="font-poppins text-xs text-secondary font-bold uppercase mt-1 tracking-wider">
                      {testimonials[currentIndex].treatment}
                    </span>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Slider Arrows */}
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

          {/* Dots Indicator */}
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

        </div>

      </div>
    </section>
  );
}
