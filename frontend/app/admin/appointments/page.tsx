"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Pencil, Trash2, CheckCircle2, XCircle, CalendarCheck } from "lucide-react";
import Topbar from "../components/Topbar";
import DataTable, { Column } from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../components/ToastProvider";
import { Appointment, AppointmentStatus, appointmentsApi } from "@/lib/api/appointments";
import { getErrorMessage } from "@/lib/api/types";
import AppointmentFormModal from "./AppointmentFormModal";

const STATUS_OPTIONS: { label: string; value: string }[] = [
  { label: "All statuses", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

export default function AppointmentsPage() {
  const { showToast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [status, setStatus] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Appointment | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchAppointments = useCallback(async () => {
    setLoading(true);
    try {
      const result = await appointmentsApi.list({ page, limit: 10, status: status || undefined });
      setAppointments(result.items);
      setTotalPages(result.pagination.totalPages);
      setTotalItems(result.pagination.totalItems);
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, status, showToast]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  useEffect(() => {
    setPage(1);
  }, [status]);

  const handleStatusChange = async (appointment: Appointment, newStatus: AppointmentStatus) => {
    try {
      await appointmentsApi.updateStatus(appointment.id, newStatus);
      showToast("success", `Appointment marked as ${newStatus}`);
      fetchAppointments();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await appointmentsApi.remove(deleteTarget.id);
      showToast("success", "Appointment deleted successfully");
      setDeleteTarget(null);
      fetchAppointments();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns: Column<Appointment>[] = [
    {
      key: "patient",
      header: "Patient",
      render: (a) => (
        <div>
          <p className="font-semibold">{a.Patient ? `${a.Patient.first_name} ${a.Patient.last_name}` : "-"}</p>
          <p className="text-xs text-text-secondary">{a.Patient?.phone}</p>
        </div>
      ),
    },
    {
      key: "doctor",
      header: "Doctor / Treatment",
      render: (a) => (
        <div>
          <p>{a.Doctor?.name}</p>
          <p className="text-xs text-text-secondary">{a.Treatment?.treatment_name}</p>
        </div>
      ),
    },
    {
      key: "datetime",
      header: "Date & Time",
      render: (a) => (
        <div>
          <p>{a.appointment_date}</p>
          <p className="text-xs text-text-secondary">{a.appointment_time?.slice(0, 5)}</p>
        </div>
      ),
    },
    { key: "status", header: "Status", render: (a) => <StatusBadge status={a.status} /> },
    {
      key: "actions",
      header: "Actions",
      render: (a) => (
        <div className="flex items-center gap-1.5">
          {a.status === "pending" && (
            <button
              onClick={() => handleStatusChange(a, "confirmed")}
              className="p-2 rounded-lg bg-slate-50 hover:bg-secondary/10 text-slate-500 hover:text-secondary transition-colors"
              aria-label="Confirm appointment"
              title="Confirm"
            >
              <CalendarCheck className="w-4 h-4" />
            </button>
          )}
          {a.status === "confirmed" && (
            <button
              onClick={() => handleStatusChange(a, "completed")}
              className="p-2 rounded-lg bg-slate-50 hover:bg-success/10 text-slate-500 hover:text-success transition-colors"
              aria-label="Mark completed"
              title="Mark completed"
            >
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
          {(a.status === "pending" || a.status === "confirmed") && (
            <button
              onClick={() => handleStatusChange(a, "cancelled")}
              className="p-2 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors"
              aria-label="Cancel appointment"
              title="Cancel"
            >
              <XCircle className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => {
              setEditingAppointment(a);
              setModalOpen(true);
            }}
            className="p-2 rounded-lg bg-slate-50 hover:bg-primary/10 text-slate-500 hover:text-primary transition-colors"
            aria-label="Edit appointment"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteTarget(a)}
            className="p-2 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors"
            aria-label="Delete appointment"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Topbar title="Appointments" />
      <div className="p-6 md:p-10 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm w-fit focus:outline-none focus:ring-2 focus:ring-secondary/50"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setEditingAppointment(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-poppins font-bold text-sm shadow-md shadow-primary/20 transition-colors w-fit"
          >
            <Plus className="w-4 h-4" /> Book Appointment
          </button>
        </div>

        <DataTable
          columns={columns}
          rows={appointments}
          loading={loading}
          keyExtractor={(a) => a.id}
          emptyMessage="No appointments found."
          pagination={{ totalItems, totalPages, currentPage: page, pageSize: 10 }}
          onPageChange={setPage}
        />
      </div>

      <AppointmentFormModal
        open={modalOpen}
        appointment={editingAppointment}
        onClose={() => setModalOpen(false)}
        onSaved={fetchAppointments}
      />

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete this appointment?"
        description="This will permanently remove this appointment record. This action cannot be undone."
        loading={deleteLoading}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
