"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import AnimatedTopbar from "./AnimatedTopbar";

interface PageWrapperProps {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}

export default function PageWrapper({ title, children, actions }: PageWrapperProps) {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50/50">
      <AnimatedTopbar title={title} />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.05,
              delayChildren: 0.1,
            },
          },
        }}
        className="flex-1 px-6 md:px-10 py-8 md:py-12 flex flex-col gap-6"
      >
        {actions && (
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
            className="flex items-center justify-between"
          >
            {actions}
          </motion.div>
        )}

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
