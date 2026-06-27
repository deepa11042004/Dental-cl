"use client";

import { useState } from "react";
import { Send, Phone, MapPin, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-slate-950 text-slate-400 font-sans border-t border-slate-900">
      
      {/* Top Footer Section */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12">
          
          {/* Col 1: Logo & Bio */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="#home" className="flex items-center gap-2 group mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-md shadow-primary/20 transition-transform group-hover:scale-105">
                <span className="font-poppins font-bold text-lg">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-poppins font-bold text-xl leading-none text-white tracking-wide">
                  AURA
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-accent leading-none mt-1">
                  Dental Luxury Studio
                </span>
              </div>
            </Link>
            
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-sm text-left">
              Aura Dental Luxury Studio merges state-of-the-art digital dental diagnostics with world-class clinical expertise, delivering pain-free dental treatments in high-end, sterilized clinical environments in New Delhi.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-slate-350 bg-slate-900/50 border border-slate-800/80 px-3.5 py-2 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-secondary shrink-0" />
              <span>100% ISO Sterile & Sanitized Environment</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 flex flex-col items-start text-left">
            <h4 className="font-poppins font-bold text-sm text-white mb-6 uppercase tracking-wider">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3.5 text-xs md:text-sm">
              <Link href="#home" className="hover:text-white transition-colors">Home</Link>
              <Link href="#about" className="hover:text-white transition-colors">About Us</Link>
              <Link href="#doctors" className="hover:text-white transition-colors">Doctors</Link>
              <Link href="#smile-gallery" className="hover:text-white transition-colors">Smile Gallery</Link>
              <Link href="#testimonials" className="hover:text-white transition-colors">Testimonials</Link>
              <Link href="#blog" className="hover:text-white transition-colors">Dental Blog</Link>
            </div>
          </div>

          {/* Col 3: Treatments */}
          <div className="lg:col-span-2 flex flex-col items-start text-left">
            <h4 className="font-poppins font-bold text-sm text-white mb-6 uppercase tracking-wider">
              Treatments
            </h4>
            <div className="flex flex-col gap-3.5 text-xs md:text-sm">
              <Link href="#featured-treatment" className="hover:text-white transition-colors">Dental Implants</Link>
              <Link href="#treatments" className="hover:text-white transition-colors">Clear Aligners</Link>
              <Link href="#treatments" className="hover:text-white transition-colors">Smile Designing</Link>
              <Link href="#treatments" className="hover:text-white transition-colors">Root Canal (RCT)</Link>
              <Link href="#treatments" className="hover:text-white transition-colors">Teeth Whitening</Link>
              <Link href="#treatments" className="hover:text-white transition-colors">Pediatric Care</Link>
            </div>
          </div>

          {/* Col 4: Contact Info */}
          <div className="lg:col-span-2 flex flex-col items-start text-left">
            <h4 className="font-poppins font-bold text-sm text-white mb-6 uppercase tracking-wider">
              Contact
            </h4>
            <div className="flex flex-col gap-4 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>M-45, Greater Kailash II, New Delhi 110048</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>+91 99999 88888</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>info@auradentaldelhi.in</span>
              </div>
            </div>
          </div>

          {/* Col 5: Newsletter */}
          <div className="lg:col-span-2 flex flex-col items-start text-left">
            <h4 className="font-poppins font-bold text-sm text-white mb-6 uppercase tracking-wider">
              Newsletter
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Subscribe to get oral health guides & special offers directly.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col w-full gap-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-secondary/55 pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 p-1 text-slate-400 hover:text-white transition-colors"
                  aria-label="Subscribe email"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <span className="text-success font-sans text-[10px] font-bold mt-1">
                  Subscribed successfully!
                </span>
              )}
            </form>
          </div>

        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="bg-slate-975 py-6 border-t border-slate-900/60">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] md:text-xs text-slate-600">
          
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} Aura Dental Luxury Studio. All Rights Reserved.
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Medical Disclaimer</a>
          </div>

        </div>
        
        {/* Clinical Disclaimer */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 mt-4 text-[8px] md:text-[10px] text-slate-650 leading-relaxed text-center sm:text-left">
          <strong>Medical Disclaimer:</strong> All content, simulations, digital mockups, before/after records, and text on this website are for educational and explanatory purposes. Clinical assessments are required to confirm suitability and results of implants, aligners, and surgeries. Certified dentists perform dental treatments at licensed operational premises.
        </div>
      </div>

    </footer>
  );
}
