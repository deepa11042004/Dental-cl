"use client";

import { ReactNode } from "react";
import { ChevronLeft, ChevronRight, Inbox } from "lucide-react";
import { motion } from "framer-motion";
import { PaginationMeta } from "@/lib/api/types";
import Spinner from "./Spinner";

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  loading: boolean;
  keyExtractor: (row: T) => string;
  emptyMessage?: string;
  pagination?: PaginationMeta;
  onPageChange?: (page: number) => void;
}

export default function DataTable<T>({
  columns,
  rows,
  loading,
  keyExtractor,
  emptyMessage = "No records found.",
  pagination,
  onPageChange,
}: DataTableProps<T>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50/50 to-slate-100/30 rounded-3xl" />
      <div className="relative bg-gradient-to-br from-white/90 via-white/80 to-slate-50/60 backdrop-blur-xl rounded-3xl border border-white/60 shadow-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/2 via-transparent to-secondary/2 opacity-0 hover:opacity-100 transition-opacity duration-500" />

        <div className="overflow-x-auto relative z-10">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-gradient-to-r from-slate-50/80 to-slate-100/50 border-b border-slate-200/60 backdrop-blur-sm">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={`px-6 py-4 font-poppins text-xs font-bold uppercase tracking-widest text-text-secondary ${
                      col.className || ""
                    }`}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading &&
                Array.from({ length: 5 }).map((_, i) => (
                  <motion.tr
                    key={`skeleton-${i}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    className="border-b border-slate-100/60"
                  >
                    {columns.map((col) => (
                      <td key={col.key} className="px-6 py-4">
                        <motion.div
                          animate={{ backgroundPosition: ["0% 0%", "100% 0%"] }}
                          transition={{ duration: 1.5, ease: "linear", repeat: Infinity }}
                          className="h-4 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-full w-3/4"
                          style={{ backgroundSize: "200% 100%" }}
                        />
                      </td>
                    ))}
                  </motion.tr>
                ))}

              {!loading && rows.length === 0 && (
                <tr>
                  <td colSpan={columns.length} className="px-6 py-20">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col items-center justify-center text-center gap-4 text-text-secondary"
                    >
                      <motion.div
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        <Inbox className="w-12 h-12 text-slate-300" />
                      </motion.div>
                      <p className="font-sans text-sm font-medium">{emptyMessage}</p>
                    </motion.div>
                  </td>
                </tr>
              )}

              {!loading &&
                rows.map((row, idx) => (
                  <motion.tr
                    key={keyExtractor(row)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                    whileHover={{ backgroundColor: "rgba(226, 232, 240, 0.5)" }}
                    className="border-b border-slate-100/60 last:border-0 group cursor-pointer transition-colors"
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`px-6 py-4 font-sans text-sm text-text-primary align-middle group-hover:text-primary transition-colors ${
                          col.className || ""
                        }`}
                      >
                        {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? "-")}
                      </td>
                    ))}
                  </motion.tr>
                ))}
            </tbody>
          </table>
        </div>

        {pagination && pagination.totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.3 }}
            className="relative z-10 flex items-center justify-between px-6 py-4 border-t border-slate-200/60 bg-gradient-to-r from-slate-50/50 to-slate-100/30 backdrop-blur-sm"
          >
            <span className="font-sans text-xs text-text-secondary font-medium">
              Page {pagination.currentPage} of {pagination.totalPages} &middot; {pagination.totalItems} total
            </span>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onPageChange?.(pagination.currentPage - 1)}
                disabled={pagination.currentPage <= 1}
                className="p-2 rounded-lg border border-slate-200/80 disabled:opacity-40 hover:bg-gradient-to-br hover:from-slate-100 hover:to-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow-md"
              >
                <ChevronLeft className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onPageChange?.(pagination.currentPage + 1)}
                disabled={pagination.currentPage >= pagination.totalPages}
                className="p-2 rounded-lg border border-slate-200/80 disabled:opacity-40 hover:bg-gradient-to-br hover:from-slate-100 hover:to-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow-md"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export function TableLoadingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center justify-center py-10"
    >
      <Spinner className="w-8 h-8 text-primary" />
    </motion.div>
  );
}
