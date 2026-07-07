"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Eye } from "lucide-react";
import Topbar from "../components/Topbar";
import SearchInput from "../components/SearchInput";
import DataTable, { Column } from "../components/DataTable";
import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../components/ToastProvider";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { Patient, patientsApi } from "@/lib/api/patients";
import { getErrorMessage } from "@/lib/api/types";
import PatientFormModal from "./PatientFormModal";
import PatientProfileModal from "./PatientProfileModal";

export default function PatientsPage() {
  const { showToast } = useToast();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [profilePatient, setProfilePatient] = useState<Patient | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Patient | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      const result = await patientsApi.list({ page, limit: 10, search: debouncedSearch });
      setPatients(result.items);
      setTotalPages(result.pagination.totalPages);
      setTotalItems(result.pagination.totalItems);
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, showToast]);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await patientsApi.remove(deleteTarget.id);
      showToast("success", "Patient deleted successfully");
      setDeleteTarget(null);
      fetchPatients();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns: Column<Patient>[] = [
    { key: "patient_code", header: "Code", className: "font-mono text-xs" },
    {
      key: "name",
      header: "Name",
      render: (p) => (
        <button onClick={() => setProfilePatient(p)} className="font-semibold text-left hover:text-primary transition-colors">
          {p.first_name} {p.last_name}
        </button>
      ),
    },
    {
      key: "contact",
      header: "Contact",
      render: (p) => (
        <div>
          <p>{p.phone || "-"}</p>
          <p className="text-xs text-text-secondary">{p.email || "-"}</p>
        </div>
      ),
    },
    { key: "gender", header: "Gender", render: (p) => <span className="capitalize">{p.gender || "-"}</span> },
    {
      key: "actions",
      header: "Actions",
      render: (p) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setProfilePatient(p)}
            className="p-2 rounded-lg bg-slate-50 hover:bg-secondary/10 text-slate-500 hover:text-secondary transition-colors"
            aria-label="View profile"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setEditingPatient(p);
              setModalOpen(true);
            }}
            className="p-2 rounded-lg bg-slate-50 hover:bg-primary/10 text-slate-500 hover:text-primary transition-colors"
            aria-label="Edit patient"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteTarget(p)}
            className="p-2 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors"
            aria-label="Delete patient"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Topbar title="Patients" />
      <div className="p-6 md:p-10 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <SearchInput value={search} onChange={setSearch} placeholder="Search by name, phone, email, code..." />
          <button
            onClick={() => {
              setEditingPatient(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-poppins font-bold text-sm shadow-md shadow-primary/20 transition-colors w-fit"
          >
            <Plus className="w-4 h-4" /> Add Patient
          </button>
        </div>

        <DataTable
          columns={columns}
          rows={patients}
          loading={loading}
          keyExtractor={(p) => p.id}
          emptyMessage="No patients registered yet."
          pagination={{ totalItems, totalPages, currentPage: page, pageSize: 10 }}
          onPageChange={setPage}
        />
      </div>

      <PatientFormModal open={modalOpen} patient={editingPatient} onClose={() => setModalOpen(false)} onSaved={fetchPatients} />
      <PatientProfileModal patient={profilePatient} onClose={() => setProfilePatient(null)} />

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete this patient?"
        description={`This will permanently remove "${deleteTarget?.first_name} ${deleteTarget?.last_name}" and their records. This action cannot be undone.`}
        loading={deleteLoading}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
