"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ImagePlus } from "lucide-react";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";
import { GalleryItem, galleryApi } from "@/lib/api/gallery";
import { Treatment, treatmentsApi } from "@/lib/api/treatments";
import { getErrorMessage } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/imageUrl";
import { useToast } from "../components/ToastProvider";

const schema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  treatment_id: z.string().min(1, "Treatment is required"),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function GalleryFormModal({
  open,
  item,
  onClose,
  onSaved,
}: {
  open: boolean;
  item: GalleryItem | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { showToast } = useToast();
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [afterFile, setAfterFile] = useState<File | null>(null);
  const [beforePreview, setBeforePreview] = useState<string | null>(null);
  const [afterPreview, setAfterPreview] = useState<string | null>(null);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (!open) return;
    treatmentsApi.listActive().then(setTreatments).catch(() => setTreatments([]));
    reset({
      title: item?.title || "",
      treatment_id: item?.treatment_id || "",
      description: item?.description || "",
    });
    setBeforeFile(null);
    setAfterFile(null);
    setBeforePreview(resolveImageUrl(item?.before_image));
    setAfterPreview(resolveImageUrl(item?.after_image));
    setServerError("");
  }, [open, item, reset]);

  const onSubmit = async (values: FormValues) => {
    setServerError("");
    try {
      const payload = { ...values, before_image: beforeFile, after_image: afterFile };
      if (item) {
        await galleryApi.update(item.id, payload);
        showToast("success", "Gallery item updated successfully");
      } else {
        await galleryApi.create(payload);
        showToast("success", "Gallery item added successfully");
      }
      onSaved();
      onClose();
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  };

  return (
    <Modal open={open} title={item ? "Edit Gallery Item" : "Add Gallery Item"} onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <ImagePicker label="Before Image" preview={beforePreview} onChange={(f) => { setBeforeFile(f); if (f) setBeforePreview(URL.createObjectURL(f)); }} />
          <ImagePicker label="After Image" preview={afterPreview} onChange={(f) => { setAfterFile(f); if (f) setAfterPreview(URL.createObjectURL(f)); }} />
        </div>

        <Field label="Title *" error={errors.title?.message}>
          <input {...register("title")} className={inputClass(!!errors.title)} placeholder="e.g. Aligners Smile Makeover" />
        </Field>

        <Field label="Linked Treatment *" error={errors.treatment_id?.message}>
          <select {...register("treatment_id")} className={inputClass(!!errors.treatment_id)}>
            <option value="">Select treatment</option>
            {treatments.map((t) => (
              <option key={t.id} value={t.id}>
                {t.treatment_name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Description">
          <textarea {...register("description")} rows={3} className={inputClass(false)} placeholder="Case details, duration, outcome..." />
        </Field>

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
            {item ? "Save Changes" : "Add Gallery Item"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function ImagePicker({ label, preview, onChange }: { label: string; preview: string | null; onChange: (file: File | null) => void }) {
  return (
    <div>
      <span className="font-poppins font-bold text-xs text-text-primary mb-1.5 block">{label}</span>
      <div className="w-full h-28 rounded-2xl bg-slate-100 overflow-hidden flex items-center justify-center mb-2">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt={label} className="w-full h-full object-cover" />
        ) : (
          <ImagePlus className="w-6 h-6 text-slate-400" />
        )}
      </div>
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        onChange={(e) => onChange(e.target.files?.[0] || null)}
        className="w-full text-[11px] font-sans file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-primary/10 file:text-primary file:font-bold file:text-[11px] hover:file:bg-primary/20"
      />
    </div>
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
