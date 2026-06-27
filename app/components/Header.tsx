"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, CheckCircle, ChevronDown, Menu, X, ArrowRight, ShieldCheck, HeartPulse } from "lucide-react";
import Link from "next/link";

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Treatments", href: "#treatments", hasMega: true },
    { name: "Smile Gallery", href: "#smile-gallery" },
    { name: "Doctors", href: "#doctors" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
  ];

  const treatments = [
    { title: "Dental Implants", desc: "Permanent, premium titanium implants with 98.6% success", href: "#featured-treatment" },
    { title: "Clear Aligners", desc: "Virtually invisible, custom teeth alignment systems", href: "#treatments" },
    { title: "Smile Designing", desc: "Customized cosmetic makeovers for your perfect smile", href: "#treatments" },
    { title: "Teeth Whitening", desc: "Instant clinical brightness with laser technology", href: "#treatments" },
    { title: "Root Canal Treatment", desc: "Pain-free, single-sitting microscopic therapy", href: "#treatments" },
    { title: "Veneers & Laminates", desc: "Ultra-thin luxury porcelain shells for custom smiles", href: "#treatments" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-white/80 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.03)] border-b border-slate-200/50"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-md shadow-primary/20 transition-transform group-hover:scale-105">
              <span className="font-poppins font-bold text-lg">A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-poppins font-bold text-xl leading-none text-primary tracking-wide">
                AURA
              </span>
              <span className="font-sans text-[9px] uppercase tracking-[0.2em] font-semibold text-accent leading-none mt-1">
                Dental Luxury Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.hasMega && setActiveMegaMenu(true)}
                onMouseLeave={() => link.hasMega && setActiveMegaMenu(false)}
              >
                <Link
                  href={link.href}
                  className="font-sans text-sm font-medium text-text-primary hover:text-primary transition-colors flex items-center gap-1 py-2"
                >
                  {link.name}
                  {link.hasMega && (
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeMegaMenu ? "rotate-180 text-primary" : "text-text-secondary"}`} />
                  )}
                </Link>
                {/* Mega Menu Dropdown */}
                {link.hasMega && (
                  <AnimatePresence>
                    {activeMegaMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 w-[560px] bg-white rounded-3xl shadow-xl shadow-slate-900/5 border border-slate-100 p-6 grid grid-cols-2 gap-4 mt-2"
                      >
                        {treatments.map((t) => (
                          <Link
                            key={t.title}
                            href={t.href}
                            onClick={() => setActiveMegaMenu(false)}
                            className="p-3 hover:bg-slate-50 rounded-2xl transition-all duration-300 group flex flex-col"
                          >
                            <span className="font-poppins font-semibold text-[15px] text-text-primary group-hover:text-primary transition-colors flex items-center gap-1">
                              {t.title}
                              <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-secondary" />
                            </span>
                            <span className="font-sans text-xs text-text-secondary mt-1">
                              {t.desc}
                            </span>
                          </Link>
                        ))}
                        <div className="col-span-2 mt-2 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-text-secondary">
                          <span className="flex items-center gap-1 font-medium text-primary">
                            <ShieldCheck className="w-4 h-4 text-secondary" /> 100% Sterilization Protocol
                          </span>
                          <span className="flex items-center gap-1 font-medium text-primary">
                            <HeartPulse className="w-4 h-4 text-accent" /> Pain-Free Dentistry
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            {/* WhatsApp Contact */}
            <a
              href="https://wa.me/919999988888?text=Hi,%20I'd%20like%20to%20book%20a%20dental%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border border-slate-200 hover:border-success/55 rounded-full hover:bg-success/5 transition-all text-text-primary text-sm font-medium"
            >
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span>WhatsApp Us</span>
            </a>

            {/* Main Book CTA */}
            <button
              onClick={onOpenBooking}
              className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white font-sans text-sm font-semibold transition-all shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={onOpenBooking}
              className="px-4 py-2 rounded-full bg-primary text-white text-xs font-bold font-sans shadow-md shadow-primary/15"
            >
              Book
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-text-primary hover:text-primary transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 pb-8 overflow-y-auto flex flex-col justify-between lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <div key={link.name} className="border-b border-slate-100 pb-4">
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-poppins font-semibold text-2xl text-text-primary active:text-primary transition-colors flex justify-between items-center"
                  >
                    {link.name}
                    <ArrowRight className="w-5 h-5 text-slate-350" />
                  </Link>
                  {link.hasMega && (
                    <div className="grid grid-cols-1 gap-2 mt-3 pl-4">
                      {treatments.slice(0, 4).map((t) => (
                        <Link
                          key={t.title}
                          href={t.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="font-sans text-sm text-text-secondary py-1 active:text-primary"
                        >
                          {t.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 mt-8">
              <a
                href="tel:+919999988888"
                className="flex items-center justify-center gap-2 py-4 bg-slate-50 text-text-primary font-poppins font-bold rounded-2xl hover:bg-slate-100 transition-colors"
              >
                <Phone className="w-5 h-5 text-primary animate-pulse" />
                Call +91 99999 88888
              </a>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-4 bg-primary text-white font-poppins font-bold rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all"
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
