"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, ImageOff } from "lucide-react";
import AnimatedTopbar from "../components/AnimatedTopbar";
import SearchInput from "../components/SearchInput";
import DataTable, { Column } from "../components/DataTable";
import AnimatedStatusBadge from "../components/AnimatedStatusBadge";
import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../components/ToastProvider";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { Treatment, treatmentsApi } from "@/lib/api/treatments";
import { getErrorMessage } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/imageUrl";
import TreatmentFormModal from "./TreatmentFormModal";

export default function TreatmentsPage() {
  const { showToast } = useToast();
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTreatment, setEditingTreatment] = useState<Treatment | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Treatment | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchTreatments = useCallback(async () => {
    setLoading(true);
    try {
      const result = await treatmentsApi.list({ page, limit: 10, search: debouncedSearch });
      setTreatments(result.items);
      setTotalPages(result.pagination.totalPages);
      setTotalItems(result.pagination.totalItems);
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, showToast]);

  useEffect(() => {
    fetchTreatments();
  }, [fetchTreatments]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await treatmentsApi.remove(deleteTarget.id);
      showToast("success", "Treatment deleted successfully");
      setDeleteTarget(null);
      fetchTreatments();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns: Column<Treatment>[] = [
    {
      key: "photo",
      header: "Image",
      render: (t) => {
        const url = resolveImageUrl(t.treatment_image);
        return url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt={t.treatment_name} className="w-12 h-12 rounded-xl object-cover border border-slate-100" />
        ) : (
          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
            <ImageOff className="w-4 h-4" />
          </div>
        );
      },
    },
    {
      key: "treatment_name",
      header: "Name",
      render: (t) => (
        <div className="flex flex-col">
          <p className="font-semibold">{t.treatment_name}</p>
          <p className="text-xs text-text-secondary line-clamp-1">{t.short_description}</p>
        </div>
      ),
    },
    { key: "duration", header: "Duration", render: (t) => t.duration || "-" },
    { key: "price", header: "Price", render: (t) => (t.price ? `₹${Number(t.price).toLocaleString("en-IN")}` : "-") },
    { key: "status", header: "Status", render: (t) => <AnimatedStatusBadge status={t.status} /> },
    {
      key: "actions",
      header: "Actions",
      render: (t) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setEditingTreatment(t);
              setModalOpen(true);
            }}
            className="p-2 rounded-lg bg-slate-50 hover:bg-primary/10 text-slate-500 hover:text-primary transition-colors"
            aria-label="Edit treatment"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteTarget(t)}
            className="p-2 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors"
            aria-label="Delete treatment"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col">
      <AnimatedTopbar  title="Treatments" />
      <div className="p-6 md:p-10 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <SearchInput value={search} onChange={setSearch} placeholder="Search treatments..." />
          <button
            onClick={() => {
              setEditingTreatment(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-poppins font-bold text-sm shadow-md shadow-primary/20 transition-colors w-fit"
          >
            <Plus className="w-4 h-4" /> Add Treatment
          </button>
        </div>

        <DataTable
          columns={columns}
          rows={treatments}
          loading={loading}
          keyExtractor={(t) => t.id}
          emptyMessage="No treatments added yet."
          pagination={{ totalItems, totalPages, currentPage: page, pageSize: 10 }}
          onPageChange={setPage}
        />
      </div>

      <TreatmentFormModal open={modalOpen} treatment={editingTreatment} onClose={() => setModalOpen(false)} onSaved={fetchTreatments} />

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete this treatment?"
        description={`This will permanently remove "${deleteTarget?.treatment_name}". Any linked gallery/appointment records referencing it may be affected.`}
        loading={deleteLoading}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}




