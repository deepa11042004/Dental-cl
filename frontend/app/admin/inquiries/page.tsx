"use client";

import { useCallback, useEffect, useState } from "react";
import { Trash2, Mail } from "lucide-react";
import AnimatedTopbar from "../components/AnimatedTopbar";
import SearchInput from "../components/SearchInput";
import DataTable, { Column } from "../components/DataTable";
import AnimatedStatusBadge from "../components/AnimatedStatusBadge";
import ConfirmModal from "../components/ConfirmModal";
import { useToast } from "../components/ToastProvider";
import { useDebounce } from "@/lib/hooks/useDebounce";
import { ContactInquiry, contactInquiriesApi } from "@/lib/api/contactInquiries";
import { getErrorMessage } from "@/lib/api/types";

const STATUS_OPTIONS: { label: string; value: string }[] = [
  { label: "All statuses", value: "" },
  { label: "New", value: "new" },
  { label: "Read", value: "read" },
  { label: "Responded", value: "responded" },
  { label: "Closed", value: "closed" },
];

export default function ContactInquiriesPage() {
  const { showToast } = useToast();
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const debouncedSearch = useDebounce(search);

  const [deleteTarget, setDeleteTarget] = useState<ContactInquiry | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchInquiries = useCallback(async () => {
    setLoading(true);
    try {
      const result = await contactInquiriesApi.list({ page, limit: 10, search: debouncedSearch, status: status || undefined });
      setInquiries(result.items);
      setTotalPages(result.pagination.totalPages);
      setTotalItems(result.pagination.totalItems);
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, status, showToast]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status]);

  const handleStatusChange = async (inquiry: ContactInquiry, newStatus: string) => {
    try {
      await contactInquiriesApi.updateStatus(inquiry.id, newStatus);
      showToast("success", `Inquiry marked as ${newStatus}`);
      fetchInquiries();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await contactInquiriesApi.remove(deleteTarget.id);
      showToast("success", "Inquiry deleted successfully");
      setDeleteTarget(null);
      fetchInquiries();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns: Column<ContactInquiry>[] = [
    {
      key: "name",
      header: "From",
      render: (c) => (
        <div className="flex flex-col">
          <p className="font-semibold">{c.name}</p>
          <p className="text-xs text-text-secondary flex items-center gap-1">
            <Mail className="w-3 h-3" /> {c.email}
          </p>
        </div>
      ),
    },
    { key: "subject", header: "Subject", render: (c) => <span className="line-clamp-1 max-w-xs">{c.subject}</span> },
    { key: "message", header: "Message", render: (c) => <span className="line-clamp-2 text-xs max-w-md">{c.message}</span> },
    { key: "phone", header: "Phone", render: (c) => c.phone },
    { key: "created_at", header: "Date", render: (c) => c.created_at.split("T")[0] },
    {
      key: "status",
      header: "Status",
      render: (c) => (
        <select
          value={c.inquiry_status}
          onChange={(e) => handleStatusChange(c, e.target.value)}
          className="px-3 py-1 rounded-lg border border-slate-200 font-sans text-xs font-medium hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-secondary/50 cursor-pointer"
        >
          {STATUS_OPTIONS.slice(1).map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (c) => (
        <button
          onClick={() => setDeleteTarget(c)}
          className="p-2 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors"
          aria-label="Delete inquiry"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      ),
    },
  ];

  return (
    <div className="flex flex-col">
      <AnimatedTopbar  title="Contact Inquiries" />
      <div className="p-6 md:p-10 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <SearchInput value={search} onChange={setSearch} placeholder="Search by name, email, or subject..." />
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
        </div>

        <DataTable
          columns={columns}
          rows={inquiries}
          loading={loading}
          keyExtractor={(c) => c.id}
          emptyMessage="No contact inquiries."
          pagination={{ totalItems, totalPages, currentPage: page, pageSize: 10 }}
          onPageChange={setPage}
        />
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete this inquiry?"
        description={`This will permanently remove the inquiry from ${deleteTarget?.name}. This action cannot be undone.`}
        loading={deleteLoading}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}




