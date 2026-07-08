"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import ToastProvider from "./components/ToastProvider";
import AnimatedSidebar from "./components/AnimatedSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { token, hasHydrated } = useAuthStore();
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (!hasHydrated) return;
    if (!token && !isLoginPage) {
      router.replace("/admin/login");
    }
    if (token && isLoginPage) {
      router.replace("/admin/dashboard");
    }
  }, [hasHydrated, token, isLoginPage, router]);

  if (isLoginPage) {
    return <ToastProvider>{children}</ToastProvider>;
  }

  if (!hasHydrated || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-alt">
        <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <ToastProvider>
      <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
        <div className="absolute inset-0 bg-grid-slate-100/50 [mask-image:linear-gradient(0deg,transparent,black)] opacity-40 pointer-events-none" />
        <AnimatedSidebar />
        <main className="flex-1 min-w-0 relative z-10">{children}</main>
      </div>
    </ToastProvider>
  );
}
