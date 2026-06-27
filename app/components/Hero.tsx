"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, ArrowRight, Play, Calendar, UserCheck } from "lucide-react";
import Image from "next/image";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center bg-gradient-to-br from-white via-slate-50/50 to-secondary/5 overflow-hidden"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-0 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-0 translate-x-1/4 w-[450px] h-[450px] bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column (Text & CTAs) */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            
            {/* Small Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-sans text-xs md:text-sm font-bold uppercase tracking-wider mb-6"
            >
              <ShieldCheck className="w-4 h-4 text-secondary" />
              <span>Delhi NCR&apos;s Trusted Dental Experts</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-poppins text-4xl md:text-5xl lg:text-[62px] leading-tight lg:leading-[1.1] font-bold text-text-primary tracking-tight"
            >
              Transform Your Smile With{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Advanced Dental Care
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-text-secondary text-base md:text-lg lg:text-[19px] leading-relaxed mt-6 max-w-xl"
            >
              Experience world-class dental treatments, smile makeovers, implants, aligners, cosmetic dentistry, and family dental care delivered by experienced specialists using modern technology.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8 w-full sm:w-auto"
            >
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 rounded-2xl bg-primary hover:bg-primary-dark text-white font-poppins font-bold text-base transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 text-center"
              >
                Book Free Consultation
              </button>
              <a
                href="#treatments"
                className="px-8 py-4 rounded-2xl border border-slate-200 hover:border-slate-350 hover:bg-slate-50 text-text-primary font-poppins font-semibold text-base transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Explore Treatments</span>
                <ArrowRight className="w-5 h-5 text-secondary" />
              </a>
            </motion.div>

            {/* Trust Indicators (Small Icons) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-slate-100 w-full"
            >
              <div className="flex flex-col">
                <span className="font-poppins font-extrabold text-xl md:text-2xl text-primary">15+</span>
                <span className="font-sans text-xs text-text-secondary mt-1">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="font-poppins font-extrabold text-xl md:text-2xl text-primary">50k+</span>
                <span className="font-sans text-xs text-text-secondary mt-1">Happy Patients</span>
              </div>
              <div className="flex flex-col">
                <span className="font-poppins font-extrabold text-xl md:text-2xl text-primary">100k+</span>
                <span className="font-sans text-xs text-text-secondary mt-1">Successful Cases</span>
              </div>
              <div className="flex flex-col">
                <span className="font-poppins font-extrabold text-xl md:text-2xl text-primary flex items-center gap-1">
                  4.9 <Star className="w-4 h-4 fill-accent stroke-accent" />
                </span>
                <span className="font-sans text-xs text-text-secondary mt-1">Google Rating</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column (Premium Image & Floating Cards) */}
          <div className="lg:col-span-6 relative flex justify-center items-center h-[450px] md:h-[550px] lg:h-[650px] w-full">
            
            {/* Background shape */}
            <div className="absolute w-[80%] h-[80%] rounded-[40px] bg-gradient-to-tr from-primary/10 to-secondary/10 -rotate-6 scale-95" />

            {/* Main Premium Dentist Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-[90%] h-[90%] rounded-[32px] overflow-hidden shadow-2xl shadow-slate-900/10 border-4 border-white"
            >
              <Image
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                alt="Premium Indian Dental Clinic - Experienced Dentists"
                fill
                priority
                className="object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
            </motion.div>

            {/* Floating Card 1: Google Rating */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute left-0 bottom-12 bg-white/95 backdrop-blur shadow-xl border border-slate-100 p-4 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center text-accent">
                <Star className="w-5 h-5 fill-accent" />
              </div>
              <div className="flex flex-col">
                <span className="font-poppins font-bold text-sm text-text-primary">4.9/5 Rating</span>
                <span className="font-sans text-[10px] text-text-secondary">Over 1,800+ Google Reviews</span>
              </div>
            </motion.div>

            {/* Floating Card 2: Satisfied Patients */}
            <motion.div
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute right-0 top-1/4 bg-white/95 backdrop-blur shadow-xl border border-slate-100 p-4 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <UserCheck className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-poppins font-bold text-sm text-text-primary">50,000+</span>
                <span className="font-sans text-[10px] text-text-secondary">Satisfied Patients Served</span>
              </div>
            </motion.div>

            {/* Floating Card 3: Same Day Appointment */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              className="absolute right-8 bottom-1/4 bg-white/95 backdrop-blur shadow-xl border border-slate-100 p-4 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-poppins font-bold text-sm text-text-primary">Same Day</span>
                <span className="font-sans text-[10px] text-text-secondary">Appointments Available</span>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
