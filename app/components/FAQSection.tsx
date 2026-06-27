"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

export default function FAQSection() {
  const faqs = [
    {
      q: "Are dental implants painful?",
      a: "No. The procedure is performed under computerized local anesthesia, meaning you won't feel any pain during surgery. Post-procedure, we use soft-tissue healing lasers to minimize swelling and provide targeted medication. Most patients return to light work the very next day.",
    },
    {
      q: "How much does a root canal cost in Delhi NCR?",
      a: "At Aura Dental, single-sitting microscopic root canal treatments start from ₹4,500. The cost varies based on the tooth structure, infection complexity, and choice of CAD/CAM dental crowns (like high-strength Zirconia or porcelain laminates). All costs are quoted upfront.",
    },
    {
      q: "How long do clear aligners take to align teeth?",
      a: "Depending on individual alignment issues, treatment ranges between 6 to 14 months. We leverage 3D scans and computerized simulations to provide a precise timeline. Patients change aligner trays every 7 to 10 days from the comfort of their home.",
    },
    {
      q: "Can I book my dental appointment online?",
      a: "Yes, you can easily schedule your slot using our interactive digital appointment system on this website, or connect directly with our relationship desk on WhatsApp for immediate priority scheduling.",
    },
    {
      q: "Do you accept medical insurance for dental treatments?",
      a: "Yes. We accept leading dental corporate insurances and have tie-ups with key providers. Certain surgical and emergency procedures (such as maxillofacial surgery or trauma relief) qualify for cashless processing. Please check with our front desk to verify your policy.",
    },
    {
      q: "Do you provide same-day emergency dental appointments?",
      a: "Absolutely. We reserve priority emergency clinical slots daily. If you are experiencing acute pain, a knocked-out tooth, or a broken crown, call our 24/7 emergency hotline at +91 99999 88888 for immediate assistance.",
    },
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Common Inquiries
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            Find answers to common clinical queries regarding treatments, financing, and recovery.
          </p>
        </div>

        {/* Accordions */}
        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200/60 rounded-2xl overflow-hidden hover:border-slate-350 transition-colors bg-slate-50/50"
              >
                {/* Header Toggle button */}
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-poppins font-bold text-[15px] md:text-base text-text-primary flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-secondary shrink-0" />
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center shrink-0 text-slate-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                    {isOpen ? <Minus className="w-4 h-4 text-primary" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Animated Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 font-sans text-xs md:text-sm text-text-secondary leading-relaxed border-t border-slate-100/50 bg-white/70">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
