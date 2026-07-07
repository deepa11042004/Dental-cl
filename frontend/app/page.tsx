"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, MessageCircle } from "lucide-react";
import { usePublicDataStore } from "@/store/publicDataStore";

// Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import WhyChooseUs from "./components/WhyChooseUs";
import AboutClinic from "./components/AboutClinic";
import Services from "./components/Services";
import FeaturedTreatment from "./components/FeaturedTreatment";
import Doctors from "./components/Doctors";
import SmileGallery from "./components/SmileGallery";
import Technology from "./components/Technology";
import Testimonials from "./components/Testimonials";
import VideoTestimonials from "./components/VideoTestimonials";
import Process from "./components/Process";
import EmergencyBanner from "./components/EmergencyBanner";
import PricingPlans from "./components/PricingPlans";
import ClinicGallery from "./components/ClinicGallery";
import FAQSection from "./components/FAQSection";
import BlogSection from "./components/BlogSection";
import AppointmentForm from "./components/AppointmentForm";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ExitIntentModal from "./components/ExitIntentModal";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const { fetched, fetchAllData } = usePublicDataStore();

  useEffect(() => {
    fetchAllData();
  }, []);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  return (
    <div className="relative min-h-screen bg-white">

      {/* Header Sticky Navigation */}
      <Header onOpenBooking={openBooking} />

      {/* Main Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero onOpenBooking={openBooking} />

        {/* 2. Trust Counters Bar */}
        <TrustBar />

        {/* 3. Why Choose Us Feature Grid */}
        <WhyChooseUs />

        {/* 4. About founders & Timeline */}
        <AboutClinic />

        {/* 5. Comprehensive Services Grid */}
        <Services onOpenBooking={openBooking} />

        {/* 6. Featured Treatment Spotlight: Dental Implants */}
        <FeaturedTreatment onOpenBooking={openBooking} />

        {/* 7. Senior Doctors Section */}
        <Doctors onOpenBooking={openBooking} />

        {/* 8. Interactive Before/After Gallery */}
        <SmileGallery />

        {/* 9. Advanced Clinic Technology */}
        <Technology />

        {/* 10. Patient Testimonials Carousel */}
        <Testimonials />

        {/* 11. Patient Video Testimonials */}
        <VideoTestimonials />

        {/* 12. 6-Step Patient Path Journey */}
        <Process />

        {/* 13. Urgent Emergency Help Banner */}
        <EmergencyBanner onOpenBooking={openBooking} />

        {/* 14. Modern Pricing Packages & EMI */}
        <PricingPlans onOpenBooking={openBooking} />

        {/* 15. Masnory Spaces Gallery */}
        <ClinicGallery />

        {/* 16. FAQ Accordion */}
        <FAQSection />

        {/* 17. Dental Blog Cards */}
        <BlogSection />

        {/* 18. Inline Booking Form section */}
        <section id="booking-section" className="py-24 bg-bg-alt border-t border-slate-200/50">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 max-w-3xl">
            <AppointmentForm />
          </div>
        </section>

        {/* 19. Contact Section with map */}
        <ContactSection />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Floating Conversion CTAs */}

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/918076729789?text=Hi,%20I'd%20like%20to%20book%2520an%2520appointment."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-success hover:bg-success/90 text-white rounded-full flex items-center justify-center shadow-lg shadow-success/20 hover:scale-105 transition-all animate-float-slow cursor-pointer"
        title="WhatsApp Us"
      >
        <MessageCircle className="w-7 h-7 fill-white text-success" />
      </a>

      {/* Floating Call Button */}
      <a
        href="tel:+918076729789"
        className="fixed bottom-24 right-6 z-40 w-14 h-14 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 transition-all animate-float-medium cursor-pointer"
        title="Call Support"
      >
        <Phone className="w-6 h-6 animate-pulse" />
      </a>

      {/* Exit Intent Popup Lead Capture */}
      <ExitIntentModal onOpenBooking={openBooking} />

      {/* Pop-up Booking Form Dialog Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

            {/* Dark Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeBooking}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl overflow-y-auto max-h-[90vh] bg-white rounded-[32px] shadow-2xl z-10 no-scrollbar border border-slate-100"
            >
              {/* Close Button */}
              <button
                onClick={closeBooking}
                className="absolute top-4 right-4 p-2 text-slate-500 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors z-20"
                aria-label="Close booking form"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Form rendering */}
              <AppointmentForm onClose={closeBooking} />
            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
