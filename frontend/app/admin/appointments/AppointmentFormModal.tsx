"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Modal from "../components/Modal";
import Spinner from "../components/Spinner";
import { Appointment, appointmentsApi } from "@/lib/api/appointments";
import { doctorsApi, Doctor } from "@/lib/api/doctors";
import { treatmentsApi, Treatment } from "@/lib/api/treatments";
import { patientsApi, Patient } from "@/lib/api/patients";
import { getErrorMessage } from "@/lib/api/types";
import { useToast } from "../components/ToastProvider";

const schema = z.object({
  patient_id: z.string().min(1, "Patient is required"),
  doctor_id: z.string().min(1, "Doctor is required"),
  treatment_id: z.string().min(1, "Treatment is required"),
  appointment_date: z.string().min(1, "Date is required"),
  appointment_time: z.string().min(1, "Time is required"),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
  remarks: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function AppointmentFormModal({
  open,
  appointment,
  onClose,
  onSaved,
}: {
  open: boolean;
  appointment: Appointment | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { showToast } = useToast();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { status: "pending" } });

  useEffect(() => {
    if (!open) return;
    doctorsApi.listActive().then(setDoctors).catch(() => setDoctors([]));
    treatmentsApi.listActive().then(setTreatments).catch(() => setTreatments([]));
    patientsApi.list({ page: 1, limit: 200 }).then((r) => setPatients(r.items)).catch(() => setPatients([]));

    reset({
      patient_id: appointment?.patient_id || "",
      doctor_id: appointment?.doctor_id || "",
      treatment_id: appointment?.treatment_id || "",
      appointment_date: appointment?.appointment_date || "",
      appointment_time: appointment?.appointment_time?.slice(0, 5) || "",
      status: appointment?.status || "pending",
      remarks: appointment?.remarks || "",
    });
    setServerError("");
  }, [open, appointment, reset]);

  const onSubmit = async (values: FormValues) => {
    setServerError("");
    try {
      if (appointment) {
        await appointmentsApi.update(appointment.id, values);
        showToast("success", "Appointment updated successfully");
      } else {
        await appointmentsApi.create(values);
        showToast("success", "Appointment booked successfully");
      }
      onSaved();
      onClose();
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  };

  return (
    <Modal open={open} title={appointment ? "Edit Appointment" : "Book Appointment"} onClose={onClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <Field label="Patient *" error={errors.patient_id?.message}>
          <select {...register("patient_id")} disabled={!!appointment} className={inputClass(!!errors.patient_id)}>
            <option value="">Select patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.first_name} {p.last_name} ({p.patient_code}) &middot; {p.phone}
              </option>
            ))}
          </select>
        </Field>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Doctor *" error={errors.doctor_id?.message}>
            <select {...register("doctor_id")} className={inputClass(!!errors.doctor_id)}>
              <option value="">Select doctor</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Treatment *" error={errors.treatment_id?.message}>
            <select {...register("treatment_id")} className={inputClass(!!errors.treatment_id)}>
              <option value="">Select treatment</option>
              {treatments.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.treatment_name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Date *" error={errors.appointment_date?.message}>
            <input type="date" {...register("appointment_date")} className={inputClass(!!errors.appointment_date)} />
          </Field>
          <Field label="Time *" error={errors.appointment_time?.message}>
            <input type="time" {...register("appointment_time")} className={inputClass(!!errors.appointment_time)} />
          </Field>
          <Field label="Status">
            <select {...register("status")} className={inputClass(false)}>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </Field>
        </div>

        <Field label="Remarks">
          <textarea {...register("remarks")} rows={3} className={inputClass(false)} placeholder="Notes about this appointment" />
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
            {appointment ? "Save Changes" : "Book Appointment"}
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
