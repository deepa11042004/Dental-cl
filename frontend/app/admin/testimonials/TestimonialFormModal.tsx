"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ImagePlus } from "lucide-react";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";
import { Testimonial, testimonialsApi } from "@/lib/api/testimonials";
import { getErrorMessage } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/imageUrl";
import { useToast } from "../components/ToastProvider";

const schema = z.object({
  patient_name: z.string().trim().min(1, "Patient name is required"),
  rating: z.union([z.string(), z.number()]),
  review_text: z.string().optional(),
  treatment_received: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function TestimonialFormModal({
  open,
  testimonial,
  onClose,
  onSaved,
}: {
  open: boolean;
  testimonial: Testimonial | null;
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
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { rating: "5" } });

  useEffect(() => {
    if (open) {
      reset({
        patient_name: testimonial?.patient_name || "",
        rating: testimonial?.rating || 5,
        review_text: testimonial?.review_text || "",
        treatment_received: testimonial?.treatment_received || "",
      });
      setImageFile(null);
      setPreview(resolveImageUrl(testimonial?.patient_image));
      setServerError("");
    }
  }, [open, testimonial, reset]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (values: FormValues) => {
    setServerError("");
    try {
      const payload = { ...values, patient_image: imageFile };
      if (testimonial) {
        await testimonialsApi.update(testimonial.id, payload);
        showToast("success", "Testimonial updated successfully");
      } else {
        await testimonialsApi.create(payload);
        showToast("success", "Testimonial added successfully");
      }
      onSaved();
      onClose();
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  };

  return (
    <Modal open={open} title={testimonial ? "Edit Testimonial" : "Add Testimonial"} onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            ) : (
              <ImagePlus className="w-5 h-5 text-slate-400" />
            )}
          </div>
          <label className="flex-1">
            <span className="font-poppins font-bold text-xs text-text-primary mb-1.5 block">Patient Image</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleFileChange}
              className="w-full text-xs font-sans file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary/10 file:text-primary file:font-bold file:text-xs hover:file:bg-primary/20"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Patient Name *" error={errors.patient_name?.message}>
            <input {...register("patient_name")} className={inputClass(!!errors.patient_name)} />
          </Field>
          <Field label="Rating *">
            <select {...register("rating")} className={inputClass(false)}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {"★".repeat(n)}
                  {"☆".repeat(5 - n)} ({n})
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Treatment Received">
          <input {...register("treatment_received")} className={inputClass(false)} placeholder="e.g. Clear Aligners" />
        </Field>

        <Field label="Review">
          <textarea {...register("review_text")} rows={4} className={inputClass(false)} placeholder="What the patient said..." />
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
            {testimonial ? "Save Changes" : "Add Testimonial"}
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
