"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Eye } from "lucide-react";
import AnimatedTopbar from "../components/AnimatedTopbar";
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
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50/50">
      <AnimatedTopbar title="Patients" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex-1 px-6 md:px-10 py-8 md:py-12 flex flex-col gap-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <SearchInput value={search} onChange={setSearch} placeholder="Search by name, phone, email, code..." />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setEditingPatient(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg text-white font-poppins font-bold text-sm shadow-md shadow-primary/20 transition-all w-fit"
          >
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
              <Plus className="w-4 h-4" />
            </motion.div>
            Add Patient
          </motion.button>
        </motion.div>

        <DataTable
          columns={columns}
          rows={patients}
          loading={loading}
          keyExtractor={(p) => p.id}
          emptyMessage="No patients registered yet."
          pagination={{ totalItems, totalPages, currentPage: page, pageSize: 10 }}
          onPageChange={setPage}
        />
      </motion.div>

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


