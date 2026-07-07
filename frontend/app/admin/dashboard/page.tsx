"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Stethoscope,
  Users,
  Sparkles,
  CalendarClock,
  Newspaper,
  MessageSquareQuote,
  Mail,
  Clock,
} from "lucide-react";
import Topbar from "../components/Topbar";
import StatusBadge from "../components/StatusBadge";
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

const TONE_STYLES: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  accent: "bg-accent/15 text-accent-dark",
  slate: "bg-slate-100 text-slate-500",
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
    <div>
      <Topbar title="Dashboard" />
      <div className="p-6 md:p-10 flex flex-col gap-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 font-sans text-sm">{error}</div>
        )}

        {/* KPI stat tiles */}
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-4">
          {TILES.map((tile) => {
            const Icon = tile.icon;
            const value = summary?.counts[tile.key];
            return (
              <Link
                key={tile.key}
                href={tile.href}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all p-5 flex flex-col gap-3"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${TONE_STYLES[tile.tone]}`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="font-sans text-[15px] font-semibold text-text-primary tabular-nums">
                    {loading ? <span className="inline-block h-5 w-10 bg-slate-100 rounded animate-pulse" /> : (value ?? 0).toLocaleString()}
                  </p>
                  <p className="font-sans text-[11px] text-text-secondary mt-0.5">{tile.label}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Recent activity panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <h3 className="font-poppins font-bold text-base text-text-primary mb-4">Recent Appointments</h3>
            {loading && <p className="text-sm text-text-secondary font-sans">Loading...</p>}
            {!loading && (summary?.recentAppointments.length ?? 0) === 0 && (
              <p className="text-sm text-text-secondary font-sans">No appointments booked yet.</p>
            )}
            <div className="flex flex-col divide-y divide-slate-50">
              {summary?.recentAppointments.map((a) => (
                <div key={a.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-sans text-sm font-semibold text-text-primary truncate">
                      {a.Patient ? `${a.Patient.first_name} ${a.Patient.last_name}` : "Unknown patient"}
                    </p>
                    <p className="font-sans text-xs text-text-secondary truncate">
                      {a.Treatment?.treatment_name} &middot; Dr. {a.Doctor?.name}
                    </p>
                    <p className="font-sans text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" /> {a.appointment_date} at {a.appointment_time}
                    </p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
            <h3 className="font-poppins font-bold text-base text-text-primary mb-4">Recent Patients</h3>
            {loading && <p className="text-sm text-text-secondary font-sans">Loading...</p>}
            {!loading && (summary?.recentPatients.length ?? 0) === 0 && (
              <p className="text-sm text-text-secondary font-sans">No patients registered yet.</p>
            )}
            <div className="flex flex-col divide-y divide-slate-50">
              {summary?.recentPatients.map((p) => (
                <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-sans text-sm font-semibold text-text-primary truncate">
                      {p.first_name} {p.last_name}
                    </p>
                    <p className="font-sans text-xs text-text-secondary truncate">{p.phone || p.email || "No contact on file"}</p>
                  </div>
                  <span className="font-sans text-[11px] text-slate-400 shrink-0">{p.patient_code}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
