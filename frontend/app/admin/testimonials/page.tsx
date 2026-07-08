"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Star, ImageOff } from "lucide-react";
import AnimatedTopbar from "../components/AnimatedTopbar";
import DataTable, { Column } from "../components/DataTable";
import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../components/ToastProvider";
import { Testimonial, testimonialsApi } from "@/lib/api/testimonials";
import { getErrorMessage } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/imageUrl";
import TestimonialFormModal from "./TestimonialFormModal";

export default function TestimonialsPage() {
  const { showToast } = useToast();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchTestimonials = useCallback(async () => {
    setLoading(true);
    try {
      const result = await testimonialsApi.list({ page, limit: 10 });
      setTestimonials(result.items);
      setTotalPages(result.pagination.totalPages);
      setTotalItems(result.pagination.totalItems);
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, showToast]);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await testimonialsApi.remove(deleteTarget.id);
      showToast("success", "Testimonial deleted successfully");
      setDeleteTarget(null);
      fetchTestimonials();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns: Column<Testimonial>[] = [
    {
      key: "photo",
      header: "Photo",
      render: (t) => {
        const url = resolveImageUrl(t.patient_image);
        return url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt={t.patient_name} className="w-10 h-10 rounded-full object-cover border border-slate-100" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <ImageOff className="w-4 h-4" />
          </div>
        );
      },
    },
    {
      key: "patient_name",
      header: "Patient",
      render: (t) => (
        <div className="flex flex-col">
          <p className="font-semibold">{t.patient_name}</p>
          <p className="text-xs text-text-secondary">{t.treatment_received}</p>
        </div>
      ),
    },
    {
      key: "rating",
      header: "Rating",
      render: (t) => (
        <div className="flex items-center gap-0.5 text-accent">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={`w-3.5 h-3.5 ${i < t.rating ? "fill-accent" : "fill-none text-slate-200"}`} />
          ))}
        </div>
      ),
    },
    { key: "review_text", header: "Review", render: (t) => <span className="line-clamp-2 text-xs max-w-xs block">{t.review_text || "-"}</span> },
    {
      key: "actions",
      header: "Actions",
      render: (t) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setEditingTestimonial(t);
              setModalOpen(true);
            }}
            className="p-2 rounded-lg bg-slate-50 hover:bg-primary/10 text-slate-500 hover:text-primary transition-colors"
            aria-label="Edit testimonial"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteTarget(t)}
            className="p-2 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors"
            aria-label="Delete testimonial"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col">
      <AnimatedTopbar  title="Testimonials" />
      <div className="p-6 md:p-10 flex flex-col gap-5">
        <div className="flex justify-end">
          <button
            onClick={() => {
              setEditingTestimonial(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-poppins font-bold text-sm shadow-md shadow-primary/20 transition-colors w-fit"
          >
            <Plus className="w-4 h-4" /> Add Testimonial
          </button>
        </div>

        <DataTable
          columns={columns}
          rows={testimonials}
          loading={loading}
          keyExtractor={(t) => t.id}
          emptyMessage="No testimonials added yet."
          pagination={{ totalItems, totalPages, currentPage: page, pageSize: 10 }}
          onPageChange={setPage}
        />
      </div>

      <TestimonialFormModal
        open={modalOpen}
        testimonial={editingTestimonial}
        onClose={() => setModalOpen(false)}
        onSaved={fetchTestimonials}
      />

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete this testimonial?"
        description={`This will permanently remove the testimonial from "${deleteTarget?.patient_name}". This action cannot be undone.`}
        loading={deleteLoading}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}



