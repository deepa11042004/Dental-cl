"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, ImageOff } from "lucide-react";
import AnimatedTopbar from "../components/AnimatedTopbar";
import DataTable, { Column } from "../components/DataTable";
import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../components/ToastProvider";
import { GalleryItem, galleryApi } from "@/lib/api/gallery";
import { getErrorMessage } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/imageUrl";
import GalleryFormModal from "./GalleryFormModal";

export default function GalleryPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const result = await galleryApi.list({ page, limit: 10 });
      setItems(result.items);
      setTotalPages(result.pagination.totalPages);
      setTotalItems(result.pagination.totalItems);
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, showToast]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await galleryApi.remove(deleteTarget.id);
      showToast("success", "Gallery item deleted successfully");
      setDeleteTarget(null);
      fetchItems();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns: Column<GalleryItem>[] = [
    {
      key: "images",
      header: "Before / After",
      render: (g) => (
        <div className="flex items-center gap-1.5">
          <Thumb url={resolveImageUrl(g.before_image)} />
          <Thumb url={resolveImageUrl(g.after_image)} />
        </div>
      ),
    },
    {
      key: "title",
      header: "Title",
      render: (g) => (
        <div className="flex flex-col">
          <p className="font-semibold">{g.title}</p>
          <p className="text-xs text-text-secondary">{g.Treatment?.treatment_name}</p>
        </div>
      ),
    },
    { key: "description", header: "Description", render: (g) => <span className="line-clamp-2 text-xs">{g.description || "-"}</span> },
    {
      key: "actions",
      header: "Actions",
      render: (g) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setEditingItem(g);
              setModalOpen(true);
            }}
            className="p-2 rounded-lg bg-slate-50 hover:bg-primary/10 text-slate-500 hover:text-primary transition-colors"
            aria-label="Edit gallery item"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteTarget(g)}
            className="p-2 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors"
            aria-label="Delete gallery item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col">
      <AnimatedTopbar  title="Smile Gallery" />
      <div className="p-6 md:p-10 flex flex-col gap-5">
        <div className="flex justify-end">
          <button
            onClick={() => {
              setEditingItem(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-poppins font-bold text-sm shadow-md shadow-primary/20 transition-colors w-fit"
          >
            <Plus className="w-4 h-4" /> Add Gallery Item
          </button>
        </div>

        <DataTable
          columns={columns}
          rows={items}
          loading={loading}
          keyExtractor={(g) => g.id}
          emptyMessage="No before/after cases added yet."
          pagination={{ totalItems, totalPages, currentPage: page, pageSize: 10 }}
          onPageChange={setPage}
        />
      </div>

      <GalleryFormModal open={modalOpen} item={editingItem} onClose={() => setModalOpen(false)} onSaved={fetchItems} />

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete this gallery item?"
        description={`This will permanently remove "${deleteTarget?.title}" and its images. This action cannot be undone.`}
        loading={deleteLoading}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

function Thumb({ url }: { url: string | null }) {
  return url ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt="" className="w-10 h-10 rounded-lg object-cover border border-slate-100" />
  ) : (
    <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
      <ImageOff className="w-3.5 h-3.5" />
    </div>
  );
}



