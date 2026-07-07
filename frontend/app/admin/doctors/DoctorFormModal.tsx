"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ImagePlus } from "lucide-react";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";
import { Doctor, doctorsApi } from "@/lib/api/doctors";
import { getErrorMessage } from "@/lib/api/types";
import { resolveImageUrl } from "@/lib/imageUrl";
import { useToast } from "../components/ToastProvider";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  specialization: z.string().trim().min(1, "Specialization is required"),
  qualification: z.string().optional(),
  experience_years: z.union([z.string(), z.number()]).optional(),
  description: z.string().optional(),
  email: z.union([z.literal(""), z.string().email("Enter a valid email")]).optional(),
  phone: z.string().optional(),
  status: z.enum(["active", "inactive"]),
});

type FormValues = z.infer<typeof schema>;

export default function DoctorFormModal({
  open,
  doctor,
  onClose,
  onSaved,
}: {
  open: boolean;
  doctor: Doctor | null;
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
        name: doctor?.name || "",
        specialization: doctor?.specialization || "",
        qualification: doctor?.qualification || "",
        experience_years: doctor?.experience_years ?? "",
        description: doctor?.description || "",
        email: doctor?.email || "",
        phone: doctor?.phone || "",
        status: doctor?.status || "active",
      });
      setImageFile(null);
      setPreview(resolveImageUrl(doctor?.profile_image));
      setServerError("");
    }
  }, [open, doctor, reset]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (values: FormValues) => {
    setServerError("");
    try {
      const payload = { ...values, profile_image: imageFile };
      if (doctor) {
        await doctorsApi.update(doctor.id, payload);
        showToast("success", "Doctor updated successfully");
      } else {
        await doctorsApi.create(payload);
        showToast("success", "Doctor added successfully");
      }
      onSaved();
      onClose();
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  };

  return (
    <Modal open={open} title={doctor ? "Edit Doctor" : "Add Doctor"} onClose={onClose}>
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
            <span className="font-poppins font-bold text-xs text-text-primary mb-1.5 block">Profile Image</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleFileChange}
              className="w-full text-xs font-sans file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-primary/10 file:text-primary file:font-bold file:text-xs hover:file:bg-primary/20"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Full Name *" error={errors.name?.message}>
            <input {...register("name")} className={inputClass(!!errors.name)} placeholder="Dr. Jane Doe" />
          </Field>
          <Field label="Specialization *" error={errors.specialization?.message}>
            <input {...register("specialization")} className={inputClass(!!errors.specialization)} placeholder="Orthodontist" />
          </Field>
          <Field label="Qualification">
            <input {...register("qualification")} className={inputClass(false)} placeholder="MDS (Orthodontics)" />
          </Field>
          <Field label="Experience (years)" error={errors.experience_years?.message as string | undefined}>
            <input type="number" min={0} {...register("experience_years")} className={inputClass(!!errors.experience_years)} />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input type="email" {...register("email")} className={inputClass(!!errors.email)} placeholder="doctor@clinic.com" />
          </Field>
          <Field label="Phone">
            <input {...register("phone")} className={inputClass(false)} placeholder="9876543210" />
          </Field>
          <Field label="Status">
            <select {...register("status")} className={inputClass(false)}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </Field>
        </div>

        <Field label="Description">
          <textarea {...register("description")} rows={3} className={inputClass(false)} placeholder="Short bio / achievements" />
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
            {doctor ? "Save Changes" : "Add Doctor"}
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
