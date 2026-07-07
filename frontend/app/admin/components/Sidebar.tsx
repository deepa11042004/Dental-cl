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

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-slate-900 text-white min-h-screen sticky top-0">
      <div className="flex items-center gap-2.5 px-6 py-6 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center">
          <Smile className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-poppins font-bold text-sm leading-tight">Aura Dental</p>
          <p className="font-sans text-[10px] text-slate-400 uppercase tracking-wider">Admin CRM</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 flex flex-col gap-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-sans text-sm font-medium transition-colors ${
                active ? "bg-secondary text-white shadow-md shadow-secondary/20" : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
