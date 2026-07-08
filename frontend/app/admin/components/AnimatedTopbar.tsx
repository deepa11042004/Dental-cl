"use client";

import { useRouter } from "next/navigation";
import { LogOut, UserCircle } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/lib/api/auth";
import { useToast } from "./ToastProvider";
import RippleButton from "./RippleButton";
import { motion } from "framer-motion";

export default function AnimatedTopbar({ title }: { title: string }) {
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
    <motion.header
      initial={{ y: -25, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative sticky top-0 z-30 border-b border-slate-100/50"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white via-white/98 to-slate-50/80 backdrop-blur-xl" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/3 via-transparent to-secondary/3 opacity-0 hover:opacity-100 transition-opacity duration-500" />

      <div className="relative flex items-center justify-between px-6 md:px-10 py-6">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="flex flex-col gap-1"
        >
          <h1 className="font-poppins font-bold text-2xl md:text-3xl text-text-primary tracking-tight">{title}</h1>
          <motion.div
            className="h-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
            initial={{ width: 0 }}
            animate={{ width: 40 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
        </motion.div>

        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex items-center gap-4"
        >
          <motion.div
            className="hidden sm:flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-gradient-to-br from-slate-100/80 to-slate-50/80 border border-slate-200/50 backdrop-blur-sm"
            whileHover={{ scale: 1.03, backgroundColor: "rgba(226, 232, 240, 0.95)" }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="opacity-70"
            >
              <UserCircle className="w-5 h-5 text-primary" />
            </motion.div>
            <span className="font-sans text-sm font-semibold text-text-primary">{admin?.fullName}</span>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RippleButton
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-slate-200/80 hover:border-red-300/80 bg-white hover:bg-gradient-to-br hover:from-red-50 hover:to-red-50/50 hover:text-red-600 text-text-secondary font-sans text-xs font-bold transition-all shadow-sm hover:shadow-md"
            >
              <motion.div
                whileHover={{ rotate: -10 }}
                transition={{ duration: 0.3 }}
              >
                <LogOut className="w-4 h-4" />
              </motion.div>
              Logout
            </RippleButton>
          </motion.div>
        </motion.div>
      </div>
    </motion.header>
  );
}
