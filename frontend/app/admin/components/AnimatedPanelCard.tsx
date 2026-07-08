"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedPanelCardProps {
  title: string;
  children: ReactNode;
  delay?: number;
}

export default function AnimatedPanelCard({
  title,
  children,
  delay = 0,
}: AnimatedPanelCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      viewport={{ once: true, amount: 0.2 }}
      className="relative group overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-white via-slate-50/50 to-slate-100/30 rounded-3xl"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
      />

      <div className="relative bg-gradient-to-br from-white/90 via-white/80 to-slate-50/60 backdrop-blur-xl rounded-3xl border border-white/60 shadow-xl hover:shadow-2xl transition-all p-8 overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-secondary/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/10 to-secondary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500" />

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{
            delay: delay + 0.1,
            duration: 0.5,
          }}
          viewport={{ once: true, amount: 0.5 }}
          className="relative z-10 mb-6"
        >
          <h3 className="font-poppins font-bold text-lg text-text-primary tracking-tight">{title}</h3>
          <motion.div
            className="h-1 mt-3 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            transition={{ delay: delay + 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            delay: delay + 0.2,
            duration: 0.4,
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-10 flex flex-col divide-y divide-slate-100/80"
        >
          {children}
        </motion.div>
      </div>
    </motion.div>
  );
}
