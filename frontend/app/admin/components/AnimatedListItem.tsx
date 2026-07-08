"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedListItemProps {
  children: ReactNode;
  delay?: number;
  index?: number;
  total?: number;
}

export default function AnimatedListItem({
  children,
  delay = 0,
  index = 0,
}: AnimatedListItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -25, y: 10 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      whileHover={{ x: 6, backgroundColor: "rgba(226, 232, 240, 0.5)", scale: 1.01 }}
      transition={{
        opacity: { delay: (index || 0) * 0.08, duration: 0.5, ease: "easeOut" },
        x: { delay: (index || 0) * 0.08, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
        y: { delay: (index || 0) * 0.08, duration: 0.5, ease: "easeOut" },
        backgroundColor: { duration: 0.3, ease: "easeOut" },
        scale: { duration: 0.3, ease: "easeOut" },
      }}
      viewport={{ once: true, amount: 0.3 }}
      className="py-4 px-3 -mx-3 flex items-center justify-between gap-3 rounded-xl hover:rounded-2xl transition-all cursor-pointer group"
    >
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 transition-opacity duration-300" />
      <div className="relative z-10 flex-1 min-w-0">{children}</div>
    </motion.div>
  );
}
