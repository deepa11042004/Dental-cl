"use client";

import { useRouter } from "next/navigation";
import { LogOut, UserCircle } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/lib/api/auth";
import { useToast } from "./ToastProvider";

export default function Topbar({ title }: { title: string }) {
  const router = useRouter();
  const { admin, logout } = useAuthStore();
  const { showToast } = useToast();

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Logout is stateless server-side; ignore network errors and clear the client anyway.
    } finally {
      logout();
      showToast("success", "Logged out successfully");
      router.push("/admin/login");
    }
  };

  return (
    <header className="flex items-center justify-between px-6 md:px-10 py-5 border-b border-slate-100 bg-white sticky top-0 z-30">
      <h1 className="font-poppins font-bold text-xl md:text-2xl text-text-primary">{title}</h1>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 text-text-secondary">
          <UserCircle className="w-5 h-5" />
          <span className="font-sans text-sm font-medium">{admin?.fullName}</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 hover:border-red-300 hover:bg-red-50 hover:text-red-600 text-text-secondary font-sans text-xs font-bold transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </header>
  );
}
