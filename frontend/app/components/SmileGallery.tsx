"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { Eye, ArrowLeftRight } from "lucide-react";
import { usePublicDataStore } from "@/store/publicDataStore";
import { GalleryItem } from "@/lib/api/gallery";
import { resolveImageUrl } from "@/lib/imageUrl";

export default function SmileGallery() {
  const { gallery: items, loading } = usePublicDataStore();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (items.length > 0 && !activeId) {
      setActiveId(items[0].id);
    }
  }, [items, activeId]);

  // One tab per distinct treatment — the most recent gallery entry for that treatment.
  const categories = useMemo(() => {
    const seen = new Set<string>();
    const result: GalleryItem[] = [];
    for (const item of items) {
      const key = item.Treatment?.treatment_name || item.title;
      if (!seen.has(key)) {
        seen.add(key);
        result.push(item);
      }
    }
    return result;
  }, [items]);

  const activeItem = categories.find((c) => c.id === activeId) || categories[0];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  if (!loading && categories.length === 0) return null;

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

        {loading || !activeItem ? (
          <div className="h-[420px] rounded-3xl bg-slate-100 animate-pulse max-w-[640px] mx-auto" />
        ) : (
          <>
            {/* Filters */}
            <div className="flex justify-center gap-3 mb-10 overflow-x-auto pb-2 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveId(cat.id);
                    setSliderPosition(50);
                  }}
                  className={`px-6 py-2.5 rounded-full font-poppins text-sm font-semibold transition-all shrink-0 ${
                    activeItem.id === cat.id
                      ? "bg-primary text-white shadow-md shadow-primary/10"
                      : "bg-slate-50 border border-slate-100 hover:border-slate-200 text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {cat.Treatment?.treatment_name || cat.title}
                </button>
              ))}
            </div>

            {/* Main interactive display area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              {/* Left Column: Interactive Slider */}
              <div className="lg:col-span-7 flex flex-col items-center">

                <div className="flex items-center gap-1.5 text-xs text-text-secondary font-medium mb-3">
                  <Eye className="w-4 h-4 text-secondary" />
                  <span>Drag the slider handle to compare before and after</span>
                </div>

                <div
                  ref={containerRef}
                  onMouseMove={handleMouseMove}
                  onTouchMove={handleTouchMove}
                  className="relative w-full aspect-[4/3] max-w-[640px] rounded-3xl overflow-hidden shadow-2xl border border-slate-100 cursor-ew-resize select-none bg-slate-100"
                >
                  {/* BEFORE IMAGE */}
                  <div className="absolute inset-0">
                    {resolveImageUrl(activeItem.before_image) && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={resolveImageUrl(activeItem.before_image)!}
                        alt="Smile Before Treatment"
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none filter grayscale-[20%]"
                      />
                    )}
                    <div className="absolute left-6 bottom-6 bg-slate-900/75 backdrop-blur-md text-white font-sans text-xs px-3 py-1.5 rounded-xl border border-white/10">
                      Before
                    </div>
                  </div>

                  {/* AFTER IMAGE (clipped) */}
                  <div
                    className="absolute inset-y-0 left-0 right-0 overflow-hidden"
                    style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                  >
                    {resolveImageUrl(activeItem.after_image) && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={resolveImageUrl(activeItem.after_image)!}
                        alt="Smile After Treatment"
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                      />
                    )}
                    <div className="absolute right-6 bottom-6 bg-primary/85 backdrop-blur-md text-white font-sans text-xs px-3 py-1.5 rounded-xl border border-primary/20">
                      After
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
                  {activeItem.title}
                </h3>

                {activeItem.Treatment?.duration && (
                  <div className="inline-flex items-center gap-1.5 font-sans font-bold text-sm text-accent mt-2">
                    <span>Duration: {activeItem.Treatment.duration}</span>
                  </div>
                )}

                {activeItem.description && (
                  <p className="font-sans text-text-secondary text-sm md:text-base mt-4 leading-relaxed">
                    {activeItem.description}
                  </p>
                )}
              </div>

            </div>
          </>
        )}

      </div>
    </section>
  );
}
