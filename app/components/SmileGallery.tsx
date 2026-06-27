"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Eye, ArrowLeftRight, HelpCircle } from "lucide-react";
import Image from "next/image";

export default function SmileGallery() {
  const categories = ["Aligners", "Whitening", "Veneers", "Implants"];
  const [activeCategory, setActiveCategory] = useState("Aligners");
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  // Transformations Data
  const transformations: Record<
    string,
    {
      before: string;
      after: string;
      beforeLabel: string;
      afterLabel: string;
      desc: string;
      duration: string;
    }
  > = {
    Aligners: {
      before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
      after: "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=800",
      beforeLabel: "Crooked teeth & open bite",
      afterLabel: "Ideal occlusion after 8 months",
      desc: "Patient treated using Clear Aligners to fix overlapping front teeth and close a moderate anterior open bite. Fully completed in 32 active aligner sets.",
      duration: "Duration: 8 Months",
    },
    Whitening: {
      before: "https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=800",
      after: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
      beforeLabel: "Heavy tea & tobacco staining",
      afterLabel: "8 shades lighter post-laser whitening",
      desc: "Advanced laser-activated in-office teeth whitening. Performed in a single 45-minute sitting to lift deep intrinsic yellowing stains safely.",
      duration: "Duration: 45 Minutes",
    },
    Veneers: {
      before: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
      after: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
      beforeLabel: "Chipped incisors & midline gaps",
      afterLabel: "8 Custom E-Max Porcelain Veneers",
      desc: "Cosmetic smile redesign. Placed custom ultra-thin lithium disilicate porcelain veneers to fix dental alignment, color discrepancies, and closing central spacing.",
      duration: "Duration: 2 Sessions",
    },
    Implants: {
      before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
      after: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800",
      beforeLabel: "Congenitally missing upper canine",
      afterLabel: "Premium Nobel Biocare Implant with Zirconia Crown",
      desc: "Single tooth restoration. Integrated a titanium post using computerized 3D surgical guides, crowned with a custom hand-layered premium zirconia crown.",
      duration: "Duration: 3 Months (healing included)",
    },
  };

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  const activeData = transformations[activeCategory];

  return (
    <section id="smile-gallery" className="py-24 bg-white select-none">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Patient Portfolios
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Real Smile Transformations
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            Browse before/after clinical records showcasing our implant, aligner, orthodontic, and aesthetic cosmetic casework.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-3 mb-10 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSliderPosition(50); // Reset position on switch
              }}
              className={`px-6 py-2.5 rounded-full font-poppins text-sm font-semibold transition-all shrink-0 ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-md shadow-primary/10"
                  : "bg-slate-50 border border-slate-100 hover:border-slate-200 text-text-secondary hover:text-text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main interactive display area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Slider */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* Instruction Badge */}
            <div className="flex items-center gap-1.5 text-xs text-text-secondary font-medium mb-3">
              <Eye className="w-4 h-4 text-secondary" />
              <span>Drag the slider handle to compare before and after</span>
            </div>

            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative w-full aspect-[4/3] max-w-[640px] rounded-3xl overflow-hidden shadow-2xl border border-slate-100 cursor-ew-resize select-none"
            >
              {/* BEFORE IMAGE (Bottom Layer) */}
              <div className="absolute inset-0">
                <Image
                  src={activeData.before}
                  alt="Smile Before Treatment"
                  fill
                  priority
                  className="object-cover pointer-events-none filter grayscale-[20%]"
                />
                {/* Before Label */}
                <div className="absolute left-6 bottom-6 bg-slate-900/75 backdrop-blur-md text-white font-sans text-xs px-3 py-1.5 rounded-xl border border-white/10">
                  Before: {activeData.beforeLabel}
                </div>
              </div>

              {/* AFTER IMAGE (Top Layer, clipped) */}
              <div
                className="absolute inset-y-0 left-0 right-0 overflow-hidden"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <Image
                  src={activeData.after}
                  alt="Smile After Treatment"
                  fill
                  priority
                  className="object-cover pointer-events-none"
                />
                {/* After Label */}
                <div className="absolute right-6 bottom-6 bg-primary/85 backdrop-blur-md text-white font-sans text-xs px-3 py-1.5 rounded-xl border border-primary/20">
                  After: {activeData.afterLabel}
                </div>
              </div>

              {/* SLIDER LINE & HANDLE */}
              <div
                className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20 flex items-center justify-center"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-10 h-10 rounded-full bg-primary hover:bg-primary-dark text-white border-2 border-white flex items-center justify-center shadow-lg transition-transform active:scale-95">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Treatment Details */}
          <div className="lg:col-span-5 flex flex-col items-start bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <span className="font-poppins font-bold text-xs text-secondary bg-secondary/10 px-3 py-1 rounded-full uppercase tracking-wider">
              Casework Analysis
            </span>
            <h3 className="font-poppins font-bold text-2xl text-text-primary mt-4">
              {activeCategory} Smile Makeover
            </h3>
            
            <div className="inline-flex items-center gap-1.5 font-sans font-bold text-sm text-accent mt-2">
              <span>{activeData.duration}</span>
            </div>

            <p className="font-sans text-text-secondary text-sm md:text-base mt-4 leading-relaxed">
              {activeData.desc}
            </p>

            {/* Quality list */}
            <div className="flex flex-col gap-3 mt-6 w-full border-t border-slate-200/60 pt-6">
              <div className="flex items-center gap-2.5 text-xs text-text-primary font-bold">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>Computed 3D Surgical Pre-Planning</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-text-primary font-bold">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>Custom CAD/CAM Ceramic Prosthesis</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-text-primary font-bold">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>100% Pain-Free Dental Treatment Guarantee</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
