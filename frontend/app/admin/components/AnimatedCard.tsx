"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedCardProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  onClick?: () => void;
}

export default function AnimatedCard({
  children,
  delay = 0,
  className = "",
  onClick,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{
        opacity: { duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] },
        y: { duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] },
        scale: { duration: 0.3, ease: "easeOut" },
      }}
      viewport={{ once: true, amount: 0.3 }}
      onClick={onClick}
      className={`relative group ${className}`}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-transparent opacity-0 group-hover:opacity-50 blur-xl transition-opacity duration-300" />
      {children}
    </motion.div>
  );
}
