"use client";

import { ReactNode } from "react";
import { ChevronLeft, ChevronRight, Inbox } from "lucide-react";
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

// Generic, reusable admin table: handles loading skeletons, empty state, and pagination
// controls so every module page (Doctors, Patients, Treatments, ...) shares one implementation.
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
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-5 py-3.5 font-poppins text-[11px] font-bold uppercase tracking-wider text-text-secondary ${col.className || ""}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading &&
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={`skeleton-${i}`} className="border-b border-slate-50">
                  {columns.map((col) => (
                    <td key={col.key} className="px-5 py-4">
                      <div className="h-4 bg-slate-100 rounded-full animate-pulse w-3/4" />
                    </td>
                  ))}
                </tr>
              ))}

            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-5 py-16">
                  <div className="flex flex-col items-center justify-center text-center gap-3 text-text-secondary">
                    <Inbox className="w-10 h-10 text-slate-300" />
                    <p className="font-sans text-sm">{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            )}

            {!loading &&
              rows.map((row) => (
                <tr key={keyExtractor(row)} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className={`px-5 py-4 font-sans text-sm text-text-primary align-middle ${col.className || ""}`}>
                      {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? "-")}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100">
          <span className="font-sans text-xs text-text-secondary">
            Page {pagination.currentPage} of {pagination.totalPages} &middot; {pagination.totalItems} total
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange?.(pagination.currentPage - 1)}
              disabled={pagination.currentPage <= 1}
              className="p-2 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => onPageChange?.(pagination.currentPage + 1)}
              disabled={pagination.currentPage >= pagination.totalPages}
              className="p-2 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function TableLoadingOverlay() {
  return (
    <div className="flex items-center justify-center py-10">
      <Spinner className="w-6 h-6 text-primary" />
    </div>
  );
}
