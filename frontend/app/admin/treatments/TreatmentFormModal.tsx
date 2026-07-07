"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ImagePlus } from "lucide-react";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";
import { Treatment, treatmentsApi } from "@/lib/api/treatments";
import { getErrorMessage } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/imageUrl";
import { useToast } from "../components/ToastProvider";

const schema = z.object({
  treatment_name: z.string().trim().min(1, "Treatment name is required"),
  short_description: z.string().optional(),
  full_description: z.string().optional(),
  duration: z.string().optional(),
  price: z.union([z.string(), z.number()]).optional(),
  status: z.enum(["active", "inactive"]),
});

type FormValues = z.infer<typeof schema>;

export default function TreatmentFormModal({
  open,
  treatment,
  onClose,
  onSaved,
}: {
  open: boolean;
  treatment: Treatment | null;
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
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { status: "active" } });

  useEffect(() => {
    if (open) {
      reset({
        treatment_name: treatment?.treatment_name || "",
        short_description: treatment?.short_description || "",
        full_description: treatment?.full_description || "",
        duration: treatment?.duration || "",
        price: treatment?.price || "",
        status: treatment?.status || "active",
      });
      setImageFile(null);
      setPreview(resolveImageUrl(treatment?.treatment_image));
      setServerError("");
    }
  }, [open, treatment, reset]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (values: FormValues) => {
    setServerError("");
    try {
      const payload = { ...values, treatment_image: imageFile };
      if (treatment) {
        await treatmentsApi.update(treatment.id, payload);
        showToast("success", "Treatment updated successfully");
      } else {
        await treatmentsApi.create(payload);
        showToast("success", "Treatment added successfully");
      }
      onSaved();
      onClose();
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  };

  return (
    <Modal open={open} title={treatment ? "Edit Treatment" : "Add Treatment"} onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <ImagePlus className="w-6 h-6 text-slate-400" />
            )}
          </div>
          <label className="flex-1">
            <span className="font-poppins font-bold text-xs text-text-primary mb-1.5 block">Treatment Image</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleFileChange}
              className="w-full text-xs font-sans file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary/10 file:text-primary file:font-bold file:text-xs hover:file:bg-primary/20"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Treatment Name *" error={errors.treatment_name?.message}>
            <input {...register("treatment_name")} className={inputClass(!!errors.treatment_name)} placeholder="Dental Implants" />
          </Field>
          <Field label="Duration">
            <input {...register("duration")} className={inputClass(false)} placeholder="45 minutes" />
          </Field>
          <Field label="Price (₹)" error={errors.price?.message as string | undefined}>
            <input type="number" min={0} step="0.01" {...register("price")} className={inputClass(!!errors.price)} />
          </Field>
          <Field label="Status">
            <select {...register("status")} className={inputClass(false)}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </Field>
        </div>

        <Field label="Short Description">
          <textarea {...register("short_description")} rows={2} className={inputClass(false)} placeholder="One-line summary shown on the site" />
        </Field>
        <Field label="Full Description">
          <textarea {...register("full_description")} rows={4} className={inputClass(false)} placeholder="Detailed treatment description" />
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
            {treatment ? "Save Changes" : "Add Treatment"}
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
