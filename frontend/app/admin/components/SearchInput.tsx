"use client";

import { Search } from "lucide-react";
import { motion } from "framer-motion";

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="relative w-full max-w-xs group"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-300" />

      <motion.div
        className="absolute left-4 top-1/2 -translate-y-1/2"
        animate={{ scale: value ? 1.1 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <Search className="w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
      </motion.div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="relative w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-50/50 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all shadow-sm focus:shadow-md focus:bg-white backdrop-blur-sm"
      />
    </motion.div>
  );
}
