"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Stethoscope,
  Users,
  Sparkles,
  CalendarClock,
  Images,
  MessageSquareQuote,
  Newspaper,
  Mail,
  Settings,
  Smile,
} from "lucide-react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/doctors", label: "Doctors", icon: Stethoscope },
  { href: "/admin/patients", label: "Patients", icon: Users },
  { href: "/admin/treatments", label: "Treatments", icon: Sparkles },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarClock },
  { href: "/admin/gallery", label: "Smile Gallery", icon: Images },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/blogs", label: "Blogs", icon: Newspaper },
  { href: "/admin/inquiries", label: "Contact Inquiries", icon: Mail },
  { href: "/admin/settings", label: "Website Settings", icon: Settings },
];

export default function AnimatedSidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ x: -120, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="hidden lg:flex flex-col w-72 shrink-0 bg-gradient-to-br from-slate-900 via-slate-950 to-black text-white min-h-screen sticky top-0 border-r border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-50" />

      <motion.div
        initial={{ scale: 0.7, opacity: 0, y: -10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "backOut" }}
        className="relative z-10 flex items-center gap-3 px-6 py-8 border-b border-white/10 backdrop-blur-sm"
      >
        <motion.div
          className="w-11 h-11 rounded-2xl bg-gradient-to-br from-secondary via-secondary/80 to-purple-600 flex items-center justify-center shadow-xl shadow-secondary/30"
          whileHover={{ scale: 1.1, rotate: 5 }}
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <Smile className="w-6 h-6 text-white" />
        </motion.div>
        <div className="flex flex-col gap-0.5">
          <motion.p
            className="font-poppins font-bold text-base leading-tight text-white"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            Aura Dental
          </motion.p>
          <motion.p
            className="font-sans text-[11px] text-slate-400 uppercase tracking-widest font-semibold"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            Admin CRM
          </motion.p>
        </div>
      </motion.div>

      <nav className="relative z-10 flex-1 px-3 py-8 flex flex-col gap-2 overflow-y-auto scrollbar-hide">
        {NAV_ITEMS.map((item, index) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);

          return (
            <motion.div
              key={item.href}
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{
                delay: index * 0.06,
                duration: 0.5,
                ease: "easeOut",
              }}
              whileHover={{ x: 6 }}
            >
              <Link
                href={item.href}
                className={`relative flex items-center gap-3 px-4 py-3 rounded-2xl font-sans text-sm font-medium transition-all group overflow-hidden ${
                  active
                    ? "text-white bg-gradient-to-r from-secondary/30 to-secondary/10"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {active && (
                  <>
                    <motion.div
                      layoutId="active-indicator"
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-secondary/40 to-secondary/10 shadow-lg shadow-secondary/20"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                    <motion.div
                      className="absolute -top-20 -right-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl"
                      animate={{ y: [0, 10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </>
                )}

                <motion.div
                  className="relative z-10 flex items-center gap-3 w-full"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.2 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <Icon className={`w-5 h-5 shrink-0 transition-colors ${active ? "text-secondary" : "text-slate-400 group-hover:text-slate-300"}`} />
                  </motion.div>
                  <span className="leading-tight">{item.label}</span>
                </motion.div>

                {active && (
                  <motion.div
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-l-full bg-gradient-to-b from-secondary to-secondary/40 shadow-lg shadow-secondary/30"
                    layoutId="active-border"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="relative z-10 px-6 py-6 border-t border-white/10 backdrop-blur-sm bg-gradient-to-t from-slate-950/80 to-transparent"
      >
        <p className="text-xs text-slate-400 text-center font-sans tracking-wide">
          © 2025 Aura Dental Admin
        </p>
      </motion.div>
    </motion.aside>
  );
}
