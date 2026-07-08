"use client";

import { useEffect, useState } from "react";
import {
  Stethoscope,
  Users,
  Sparkles,
  CalendarClock,
  Newspaper,
  MessageSquareQuote,
  Mail,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import AnimatedTopbar from "../components/AnimatedTopbar";
import AnimatedStatisticCard from "../components/AnimatedStatisticCard";
import AnimatedPanelCard from "../components/AnimatedPanelCard";
import AnimatedListItem from "../components/AnimatedListItem";
import AnimatedStatusBadge from "../components/AnimatedStatusBadge";
import { dashboardApi, DashboardSummary } from "@/lib/api/dashboard";
import { getErrorMessage } from "@/lib/api/types";

const TILES: {
  key: keyof DashboardSummary["counts"];
  label: string;
  icon: typeof Stethoscope;
  href: string;
  tone: "primary" | "secondary" | "accent" | "slate";
}[] = [
  { key: "totalDoctors", label: "Total doctors", icon: Stethoscope, href: "/admin/doctors", tone: "primary" },
  { key: "totalPatients", label: "Total patients", icon: Users, href: "/admin/patients", tone: "primary" },
  { key: "totalTreatments", label: "Total treatments", icon: Sparkles, href: "/admin/treatments", tone: "secondary" },
  { key: "totalAppointments", label: "Total appointments", icon: CalendarClock, href: "/admin/appointments", tone: "accent" },
  { key: "totalBlogs", label: "Total blogs", icon: Newspaper, href: "/admin/blogs", tone: "slate" },
  { key: "totalTestimonials", label: "Total testimonials", icon: MessageSquareQuote, href: "/admin/testimonials", tone: "slate" },
  { key: "totalContactInquiries", label: "Contact inquiries", icon: Mail, href: "/admin/inquiries", tone: "slate" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const errorVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    dashboardApi
      .getSummary()
      .then((data) => {
        if (active) setSummary(data);
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50/50">
      <AnimatedTopbar title="Dashboard" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="flex-1 px-6 md:px-10 py-8 md:py-12 flex flex-col gap-8"
      >
        {error && (
          <motion.div
            variants={errorVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative overflow-hidden rounded-3xl px-6 py-4 text-red-700 font-sans text-sm backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-50/90 to-red-100/50 border border-red-200/60" />
            <motion.div
              className="absolute -top-20 -right-20 w-40 h-40 bg-red-300/20 rounded-full blur-3xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <div className="relative z-10">{error}</div>
          </motion.div>
        )}

        {/* Statistics Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 md:gap-5"
        >
          {TILES.map((tile, index) => {
            const Icon = tile.icon;
            const value = summary?.counts[tile.key] ?? 0;
            return (
              <AnimatedStatisticCard
                key={tile.key}
                href={tile.href}
                icon={<Icon className="w-5 h-5" />}
                label={tile.label}
                value={value}
                tone={tile.tone}
                delay={index * 0.08}
                loading={loading}
              />
            );
          })}
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
        />

        {/* Recent Activity Section */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
        >
          {/* Recent Appointments */}
          <AnimatedPanelCard title="Recent Appointments" delay={0.4}>
            {loading ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-8 flex justify-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full"
                />
              </motion.div>
            ) : (summary?.recentAppointments.length ?? 0) === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-8 text-center"
              >
                <p className="text-sm text-text-secondary font-sans">No appointments booked yet.</p>
              </motion.div>
            ) : (
              summary?.recentAppointments.map((appointment, idx) => (
                <AnimatedListItem key={appointment.id} index={idx}>
                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-sm font-semibold text-text-primary truncate">
                      {appointment.Patient
                        ? `${appointment.Patient.first_name} ${appointment.Patient.last_name}`
                        : "Unknown patient"}
                    </p>
                    <p className="font-sans text-xs text-text-secondary truncate">
                      {appointment.Treatment?.treatment_name} &middot; Dr. {appointment.Doctor?.name}
                    </p>
                    <p className="font-sans text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" /> {appointment.appointment_date} at{" "}
                      {appointment.appointment_time}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <AnimatedStatusBadge status={appointment.status} />
                  </div>
                </AnimatedListItem>
              ))
            )}
          </AnimatedPanelCard>

          {/* Recent Patients */}
          <AnimatedPanelCard title="Recent Patients" delay={0.5}>
            {loading ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-8 flex justify-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full"
                />
              </motion.div>
            ) : (summary?.recentPatients.length ?? 0) === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-8 text-center"
              >
                <p className="text-sm text-text-secondary font-sans">No patients registered yet.</p>
              </motion.div>
            ) : (
              summary?.recentPatients.map((patient, idx) => (
                <AnimatedListItem key={patient.id} index={idx}>
                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-sm font-semibold text-text-primary truncate">
                      {patient.first_name} {patient.last_name}
                    </p>
                    <p className="font-sans text-xs text-text-secondary truncate">
                      {patient.phone || patient.email || "No contact on file"}
                    </p>
                  </div>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.06 + 0.5 }}
                    className="font-sans text-[11px] text-slate-400 shrink-0 font-medium"
                  >
                    {patient.patient_code}
                  </motion.span>
                </AnimatedListItem>
              ))
            )}
          </AnimatedPanelCard>
        </motion.div>
      </motion.div>
    </div>
  );
}
