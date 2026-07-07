"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";
import { Patient, patientsApi } from "@/lib/api/patients";
import { getErrorMessage } from "@/lib/api/types";
import { useToast } from "../components/ToastProvider";

const schema = z.object({
  first_name: z.string().trim().min(1, "First name is required"),
  last_name: z.string().trim().min(1, "Last name is required"),
  gender: z.string().optional(),
  date_of_birth: z.string().optional(),
  phone: z.string().optional(),
  email: z.union([z.literal(""), z.string().email("Enter a valid email")]).optional(),
  address: z.string().optional(),
  medical_history: z.string().optional(),
  allergies: z.string().optional(),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function PatientFormModal({
  open,
  patient,
  onClose,
  onSaved,
}: {
  open: boolean;
  patient: Patient | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (open) {
      reset({
        first_name: patient?.first_name || "",
        last_name: patient?.last_name || "",
        gender: patient?.gender || "",
        date_of_birth: patient?.date_of_birth || "",
        phone: patient?.phone || "",
        email: patient?.email || "",
        address: patient?.address || "",
        medical_history: patient?.medical_history || "",
        allergies: patient?.allergies || "",
        notes: patient?.notes || "",
      });
    }
  }, [open, patient, reset]);

  const onSubmit = async (values: FormValues) => {
    try {
      if (patient) {
        await patientsApi.update(patient.id, values);
        showToast("success", "Patient updated successfully");
      } else {
        await patientsApi.create(values);
        showToast("success", "Patient added successfully");
      }
      onSaved();
      onClose();
    } catch (err) {
      showToast("error", getErrorMessage(err));
    }
  };

  return (
    <Modal open={open} title={patient ? "Edit Patient" : "Add Patient"} onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="First Name *" error={errors.first_name?.message}>
            <input {...register("first_name")} className={inputClass(!!errors.first_name)} />
          </Field>
          <Field label="Last Name *" error={errors.last_name?.message}>
            <input {...register("last_name")} className={inputClass(!!errors.last_name)} />
          </Field>
          <Field label="Gender">
            <select {...register("gender")} className={inputClass(false)}>
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Date of Birth">
            <input type="date" {...register("date_of_birth")} className={inputClass(false)} />
          </Field>
          <Field label="Phone">
            <input {...register("phone")} className={inputClass(false)} placeholder="9876543210" />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input type="email" {...register("email")} className={inputClass(!!errors.email)} />
          </Field>
        </div>

        <Field label="Address">
          <textarea {...register("address")} rows={2} className={inputClass(false)} />
        </Field>
        <Field label="Medical History">
          <textarea {...register("medical_history")} rows={2} className={inputClass(false)} placeholder="Past treatments, conditions..." />
        </Field>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Allergies">
            <input {...register("allergies")} className={inputClass(false)} placeholder="e.g. Penicillin" />
          </Field>
          <Field label="Notes">
            <input {...register("notes")} className={inputClass(false)} />
          </Field>
        </div>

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
            {patient ? "Save Changes" : "Add Patient"}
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
