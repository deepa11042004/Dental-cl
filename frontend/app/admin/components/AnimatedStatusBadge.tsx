"use client";

import { motion, Variants } from "framer-motion";

const STYLES: Record<string, { bg: string; text: string; border: string }> = {
  active: { bg: "from-emerald-50 to-teal-50", text: "text-emerald-700", border: "border-emerald-200/80" },
  published: { bg: "from-emerald-50 to-teal-50", text: "text-emerald-700", border: "border-emerald-200/80" },
  confirmed: { bg: "from-emerald-50 to-teal-50", text: "text-emerald-700", border: "border-emerald-200/80" },
  completed: { bg: "from-emerald-50 to-teal-50", text: "text-emerald-700", border: "border-emerald-200/80" },
  resolved: { bg: "from-emerald-50 to-teal-50", text: "text-emerald-700", border: "border-emerald-200/80" },
  inactive: { bg: "from-slate-100 to-slate-50", text: "text-slate-600", border: "border-slate-200/80" },
  draft: { bg: "from-slate-100 to-slate-50", text: "text-slate-600", border: "border-slate-200/80" },
  pending: { bg: "from-amber-50 to-orange-50", text: "text-amber-700", border: "border-amber-200/80" },
  new: { bg: "from-purple-50 to-pink-50", text: "text-purple-700", border: "border-purple-200/80" },
  cancelled: { bg: "from-red-50 to-rose-50", text: "text-red-700", border: "border-red-200/80" },
  rejected: { bg: "from-red-50 to-rose-50", text: "text-red-700", border: "border-red-200/80" },
  contacted: { bg: "from-purple-50 to-pink-50", text: "text-purple-700", border: "border-purple-200/80" },
};

const pulseVariants: Variants = {
  pulse: {
    opacity: [1, 0.8, 1],
    scale: [1, 1.05, 1],
    transition: {
      duration: 2.5,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
};

export default function AnimatedStatusBadge({ status }: { status: string }) {
  const style = STYLES[status?.toLowerCase()] || STYLES["inactive"];
  const shouldPulse =
    ["pending", "new", "contacted"].includes(status?.toLowerCase() || "");

  return (
    <motion.div
      variants={shouldPulse ? pulseVariants : {}}
      animate={shouldPulse ? "pulse" : ""}
      whileHover={{ scale: 1.08 }}
      className="inline-flex"
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={`relative inline-flex items-center px-3 py-1.5 rounded-full font-poppins text-[11px] font-bold capitalize bg-gradient-to-r ${style.bg} ${style.text} border ${style.border} backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow`}
      >
        <motion.span
          className="absolute inset-0 rounded-full opacity-0"
          whileHover={{ boxShadow: "0 0 12px rgba(0, 0, 0, 0.1)" }}
        />
        <span className="relative z-10">{status}</span>
        {shouldPulse && (
          <motion.span
            className="absolute inset-0 rounded-full"
            animate={{ boxShadow: ["0 0 0 0 rgba(59, 130, 246, 0.7)", "0 0 0 6px rgba(59, 130, 246, 0)"] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.span>
    </motion.div>
  );
}
