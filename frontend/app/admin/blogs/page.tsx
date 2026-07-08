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
import { Blog, blogsApi } from "@/lib/api/blogs";
import { getErrorMessage } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/imageUrl";
import BlogFormModal from "./BlogFormModal";

export default function BlogsPage() {
  const { showToast } = useToast();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Blog | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const result = await blogsApi.list({ page, limit: 10, search: debouncedSearch });
      setBlogs(result.items);
      setTotalPages(result.pagination.totalPages);
      setTotalItems(result.pagination.totalItems);
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, showToast]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const handleTogglePublish = async (blog: Blog) => {
    try {
      const newStatus = blog.status === "published" ? "draft" : "published";
      await blogsApi.updateStatus(blog.id, newStatus);
      showToast("success", `Blog marked as ${newStatus}`);
      fetchBlogs();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await blogsApi.remove(deleteTarget.id);
      showToast("success", "Blog deleted successfully");
      setDeleteTarget(null);
      fetchBlogs();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns: Column<Blog>[] = [
    {
      key: "photo",
      header: "Image",
      render: (b) => {
        const url = resolveImageUrl(b.featured_image);
        return url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt={b.title} className="w-14 h-10 rounded-lg object-cover border border-slate-100" />
        ) : (
          <div className="w-14 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
            <ImageOff className="w-4 h-4" />
          </div>
        );
      },
    },
    {
      key: "title",
      header: "Title",
      render: (b) => (
        <div className="flex flex-col">
          <p className="font-semibold line-clamp-1 max-w-xs">{b.title}</p>
          <p className="text-xs text-text-secondary">/{b.slug}</p>
        </div>
      ),
    },
    { key: "author", header: "Author", render: (b) => b.author?.full_name || "-" },
    { key: "publish_date", header: "Publish Date", render: (b) => b.publish_date || "-" },
    {
      key: "status",
      header: "Status",
      render: (b) => (
        <button onClick={() => handleTogglePublish(b)} title="Toggle publish status">
          <AnimatedStatusBadge status={b.status} />
        </button>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (b) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setEditingBlog(b);
              setModalOpen(true);
            }}
            className="p-2 rounded-lg bg-slate-50 hover:bg-primary/10 text-slate-500 hover:text-primary transition-colors"
            aria-label="Edit blog"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteTarget(b)}
            className="p-2 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-500 hover:text-red-500 transition-colors"
            aria-label="Delete blog"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col">
      <AnimatedTopbar  title="Blogs" />
      <div className="p-6 md:p-10 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <SearchInput value={search} onChange={setSearch} placeholder="Search blog posts..." />
          <button
            onClick={() => {
              setEditingBlog(null);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-poppins font-bold text-sm shadow-md shadow-primary/20 transition-colors w-fit"
          >
            <Plus className="w-4 h-4" /> Add Blog Post
          </button>
        </div>

        <DataTable
          columns={columns}
          rows={blogs}
          loading={loading}
          keyExtractor={(b) => b.id}
          emptyMessage="No blog posts yet."
          pagination={{ totalItems, totalPages, currentPage: page, pageSize: 10 }}
          onPageChange={setPage}
        />
      </div>

      <BlogFormModal open={modalOpen} blog={editingBlog} onClose={() => setModalOpen(false)} onSaved={fetchBlogs} />

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete this blog post?"
        description={`This will permanently remove "${deleteTarget?.title}". This action cannot be undone.`}
        loading={deleteLoading}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}




