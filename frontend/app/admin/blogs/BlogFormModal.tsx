"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ImagePlus } from "lucide-react";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";
import { Blog, blogsApi } from "@/lib/api/blogs";
import { getErrorMessage } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/imageUrl";
import { useToast } from "../components/ToastProvider";

const schema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  short_description: z.string().optional(),
  content: z.string().trim().min(1, "Content is required"),
  publish_date: z.string().optional(),
  status: z.enum(["draft", "published"]),
});

type FormValues = z.infer<typeof schema>;

export default function BlogFormModal({
  open,
  blog,
  onClose,
  onSaved,
}: {
  open: boolean;
  blog: Blog | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { showToast } = useToast();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { status: "draft" } });

  useEffect(() => {
    if (open) {
      reset({
        title: blog?.title || "",
        short_description: blog?.short_description || "",
        content: blog?.content || "",
        publish_date: blog?.publish_date || "",
        status: blog?.status || "draft",
      });
      setImageFile(null);
      setPreview(resolveImageUrl(blog?.featured_image));
      setServerError("");
    }
  }, [open, blog, reset]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (values: FormValues) => {
    setServerError("");
    try {
      const payload = { ...values, featured_image: imageFile };
      if (blog) {
        await blogsApi.update(blog.id, payload);
        showToast("success", "Blog updated successfully");
      } else {
        await blogsApi.create(payload);
        showToast("success", "Blog created successfully");
      }
      onSaved();
      onClose();
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  };

  return (
    <Modal open={open} title={blog ? "Edit Blog Post" : "Add Blog Post"} onClose={onClose} maxWidth="max-w-3xl">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <div className="w-24 h-16 rounded-xl bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <ImagePlus className="w-5 h-5 text-slate-400" />
            )}
          </div>
          <label className="flex-1">
            <span className="font-poppins font-bold text-xs text-text-primary mb-1.5 block">Featured Image</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleFileChange}
              className="w-full text-xs font-sans file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary/10 file:text-primary file:font-bold file:text-xs hover:file:bg-primary/20"
            />
          </label>
        </div>

        <Field label="Title *" error={errors.title?.message}>
          <input {...register("title")} className={inputClass(!!errors.title)} placeholder="Article title" />
        </Field>

        <Field label="Short Description">
          <textarea {...register("short_description")} rows={2} className={inputClass(false)} placeholder="Card preview excerpt" />
        </Field>

        <Field label="Content *" error={errors.content?.message}>
          <textarea {...register("content")} rows={8} className={inputClass(!!errors.content)} placeholder="Full article body" />
        </Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Publish Date">
            <input type="date" {...register("publish_date")} className={inputClass(false)} />
          </Field>
          <Field label="Status">
            <select {...register("status")} className={inputClass(false)}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </Field>
        </div>

        {serverError && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 font-sans text-xs font-medium">
            {serverError}
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 font-poppins font-bold text-sm text-text-primary transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary-dark disabled:opacity-70 font-poppins font-bold text-sm text-white transition-colors flex items-center justify-center gap-2"
          >
            {isSubmitting && <Spinner className="w-4 h-4 text-white" />}
            {blog ? "Save Changes" : "Add Blog Post"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function inputClass(hasError: boolean) {
  return `w-full px-4 py-2.5 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 ${
    hasError ? "border-red-400 focus:ring-red-200" : "border-slate-200 focus:ring-secondary/50"
  }`;
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <label className="font-poppins font-bold text-xs text-text-primary mb-1.5">{label}</label>
      {children}
      {error && <span className="text-red-500 font-sans text-[11px] mt-1 font-bold">{error}</span>}
    </div>
  );
}
