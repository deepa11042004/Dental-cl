import { MapPin, Phone, Mail, Clock, ShieldAlert } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-widest font-bold text-secondary">
            Get In Touch
          </span>
          <h2 className="font-poppins font-bold text-3xl md:text-[40px] leading-tight text-text-primary mt-2">
            Visit Our Luxury Clinic
          </h2>
          <p className="font-sans text-text-secondary text-base mt-4">
            We are conveniently located in the heart of South Delhi, featuring valet parking and clean, safe clinical spaces.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Google Maps */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden shadow-md border border-slate-200/50 h-[380px] md:h-[480px] lg:h-auto min-h-[380px] relative">
            <iframe
              title="Aura Dental Luxury Studio Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.5161048633346!2d77.2409!3d28.5342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3d2aaaaaaaaaaaa%3A0x123456789abcdef!2sM-Block%20Market%2C%20Greater%20Kailash%20II%2C%20New%20Delhi%2C%20Delhi%20110048!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Right Column: Contact Details */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-slate-50 p-8 md:p-10 rounded-3xl border border-slate-100">
            
            <div className="flex flex-col gap-6">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-poppins font-bold text-sm text-text-primary">Clinic Address</h4>
                  <p className="font-sans text-xs md:text-sm text-text-secondary mt-1 leading-relaxed">
                    M-45, Greater Kailash II, M Block Market,<br />
                    New Delhi, Delhi 110048, India
                  </p>
                </div>
              </div>

              {/* Call */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-poppins font-bold text-sm text-text-primary">Phone Numbers</h4>
                  <p className="font-sans text-xs md:text-sm text-text-secondary mt-1 leading-relaxed">
                    <a href="tel:+919999988888" className="hover:text-primary">+91 99999 88888</a> (Helpdesk)<br />
                    <a href="tel:+911144556677" className="hover:text-primary">+91 11 4455 6677</a> (Reception)
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-poppins font-bold text-sm text-text-primary">Email Support</h4>
                  <p className="font-sans text-xs md:text-sm text-text-secondary mt-1 leading-relaxed">
                    <a href="mailto:info@auradentaldelhi.in" className="hover:text-primary">info@auradentaldelhi.in</a><br />
                    <a href="mailto:appointments@auradentaldelhi.in" className="hover:text-primary">appointments@auradentaldelhi.in</a>
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-200/60 flex items-center justify-center text-slate-600 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <h4 className="font-poppins font-bold text-sm text-text-primary">Working Hours</h4>
                  <p className="font-sans text-xs md:text-sm text-text-secondary mt-1 leading-relaxed">
                    Monday – Saturday: 09:00 AM – 09:00 PM<br />
                    Sunday: 10:00 AM – 05:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Social details */}
            <div className="mt-8 pt-8 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-1 text-xs text-red-500 font-bold">
                <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
                <span>24/7 Dental Trauma Support</span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white hover:bg-primary text-slate-500 hover:text-white border border-slate-200 flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white hover:bg-primary text-slate-500 hover:text-white border border-slate-200 flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white hover:bg-primary text-slate-500 hover:text-white border border-slate-200 flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white hover:bg-primary text-slate-500 hover:text-white border border-slate-200 flex items-center justify-center transition-colors"
                  aria-label="YouTube"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
