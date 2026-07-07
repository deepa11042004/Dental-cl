"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Pencil, Trash2, ImageOff } from "lucide-react";
import Topbar from "../components/Topbar";
import SearchInput from "../components/SearchInput";
import DataTable, { Column } from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../components/ToastProvider";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { Doctor, doctorsApi } from "@/lib/api/doctors";
import { getErrorMessage } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/imageUrl";
import DoctorFormModal from "./DoctorFormModal";

export default function DoctorsPage() {
  const { showToast } = useToast();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Doctor | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchDoctors = useCallback(async () => {
    setLoading(true);
    try {
      const result = await doctorsApi.list({ page, limit: 10, search: debouncedSearch });
      setDoctors(result.items);
      setTotalPages(result.pagination.totalPages);
      setTotalItems(result.pagination.totalItems);
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, showToast]);

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await doctorsApi.remove(deleteTarget.id);
      showToast("success", "Doctor deleted successfully");
      setDeleteTarget(null);
      fetchDoctors();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns: Column<Doctor>[] = [
    {
      key: "photo",
      header: "Photo",
      render: (d) => {
        const url = resolveImageUrl(d.profile_image);
        return url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt={d.name} className="w-10 h-10 rounded-full object-cover border border-slate-100" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <ImageOff className="w-4 h-4" />
          </div>
        );
      },
    },
    {
      key: "name",
      header: "Name",
      render: (d) => (
        <div>
          <p className="font-semibold">{d.name}</p>
          <p className="text-xs text-text-secondary">{d.specialization}</p>
        </div>
      ),
    },
    { key: "experience_years", header: "Experience", render: (d) => (d.experience_years ? `${d.experience_years} yrs` : "-") },
    {
      key: "contact",
      header: "Contact",
      render: (d) => (
        <div>
          <p>{d.phone || "-"}</p>
          <p className="text-xs text-text-secondary">{d.email || "-"}</p>
        </div>
      ),
    },
    { key: "status", header: "Status", render: (d) => <StatusBadge status={d.status} /> },
    {
      key: "actions",
      header: "Actions",
      render: (d) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setEditingDoctor(d);
              setModalOpen(true);
            }}
            className="p-2 rounded-lg bg-slate-50 hover:bg-primary/10 text-slate-500 hover:text-primary transition-colors"
            aria-label="Edit doctor"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteTarget(d)}
            className="p-2 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors"
            aria-label="Delete doctor"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Topbar title="Doctors" />
      <div className="p-6 md:p-10 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <SearchInput value={search} onChange={setSearch} placeholder="Search by name, specialization, email..." />
          <button
            onClick={() => {
              setEditingDoctor(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-poppins font-bold text-sm shadow-md shadow-primary/20 transition-colors w-fit"
          >
            <Plus className="w-4 h-4" /> Add Doctor
          </button>
        </div>

        <DataTable
          columns={columns}
          rows={doctors}
          loading={loading}
          keyExtractor={(d) => d.id}
          emptyMessage="No doctors added yet. Click 'Add Doctor' to create one."
          pagination={{ totalItems, totalPages, currentPage: page, pageSize: 10 }}
          onPageChange={setPage}
        />
      </div>

      <DoctorFormModal
        open={modalOpen}
        doctor={editingDoctor}
        onClose={() => setModalOpen(false)}
        onSaved={fetchDoctors}
      />

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete this doctor?"
        description={`This will permanently remove "${deleteTarget?.name}" from the system. This action cannot be undone.`}
        loading={deleteLoading}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
