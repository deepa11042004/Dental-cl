"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import AnimatedCounter from "./AnimatedCounter";

interface AnimatedStatisticCardProps {
  href: string;
  icon: ReactNode;
  label: string;
  value: number;
  tone: "primary" | "secondary" | "accent" | "slate";
  delay?: number;
  loading?: boolean;
}

const TONE_STYLES: Record<string, string> = {
  primary: "bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-600",
  secondary: "bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-600",
  accent: "bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-600",
  slate: "bg-gradient-to-br from-slate-500/20 to-slate-400/20 text-slate-600",
};

const GRADIENT_STYLES: Record<string, string> = {
  primary: "from-blue-50/80 via-white/50 to-cyan-50/50",
  secondary: "from-purple-50/80 via-white/50 to-pink-50/50",
  accent: "from-amber-50/80 via-white/50 to-orange-50/50",
  slate: "from-slate-50/80 via-white/50 to-slate-50/50",
};

const BORDER_STYLES: Record<string, string> = {
  primary: "border-blue-200/50",
  secondary: "border-purple-200/50",
  accent: "border-amber-200/50",
  slate: "border-slate-200/50",
};

export default function AnimatedStatisticCard({
  href,
  icon,
  label,
  value,
  tone,
  delay = 0,
  loading = false,
}: AnimatedStatisticCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{
        opacity: { duration: 0.5, delay, ease: "easeOut" },
        y: { duration: 0.5, delay, ease: [0.34, 1.56, 0.64, 1] },
        scale: { duration: 0.4, ease: "easeOut" },
      }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <Link
        href={href}
        className={`relative block rounded-3xl overflow-hidden group`}
      >
        <motion.div
          className={`relative bg-gradient-to-br ${GRADIENT_STYLES[tone]} backdrop-blur-xl border ${BORDER_STYLES[tone]} shadow-lg hover:shadow-2xl transition-all p-6 flex flex-col gap-4 h-full`}
          whileHover={{ borderColor: "rgba(255,255,255,0.8)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-white/30 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />

          <motion.div
            className={`relative w-12 h-12 rounded-2xl flex items-center justify-center ${TONE_STYLES[tone]} shadow-lg`}
            whileHover={{ rotate: 15, scale: 1.15 }}
            whileInView={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 border-2 border-current"
            />
            {icon}
          </motion.div>

          <div className="relative z-10 flex flex-col gap-1.5">
            <p className="font-sans text-[18px] font-bold text-text-primary tabular-nums tracking-tight">
              {loading ? (
                <motion.span
                  animate={{ backgroundPosition: ["0% 0%", "100% 0%"] }}
                  transition={{
                    duration: 1.5,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                  className="inline-block h-6 w-12 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-lg"
                  style={{ backgroundSize: "200% 100%" }}
                />
              ) : (
                <AnimatedCounter to={value} duration={1.2} delay={delay} />
              )}
            </p>
            <p className="font-sans text-[12px] text-text-secondary font-medium tracking-wide">{label}</p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
