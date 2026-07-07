import apiClient from "./axios";
import { ApiSuccess, PaginatedData } from "./types";

export type AppointmentStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Appointment {
  id: string;
  patient_id: string;
  doctor_id: string;
  treatment_id: string;
  appointment_date: string;
  appointment_time: string;
  status: AppointmentStatus;
  remarks: string | null;
  created_at: string;
  Patient?: { id: string; first_name: string; last_name: string; phone: string; email: string; patient_code: string };
  Doctor?: { id: string; name: string; specialization: string };
  Treatment?: { id: string; treatment_name: string };
}

export interface AppointmentListParams {
  page?: number;
  limit?: number;
  status?: string;
  doctorId?: string;
  patientId?: string;
  date?: string;
}

export interface BookAppointmentValues {
  name: string;
  phone: string;
  email?: string;
  doctor_id: string;
  treatment_id: string;
  appointment_date: string;
  appointment_time: string;
  message?: string;
}

export interface AdminAppointmentFormValues {
  patient_id: string;
  doctor_id: string;
  treatment_id: string;
  appointment_date: string;
  appointment_time: string;
  status?: AppointmentStatus;
  remarks?: string;
}

export const appointmentsApi = {
  bookPublic: async (values: BookAppointmentValues) => {
    const res = await apiClient.post<ApiSuccess<Appointment>>("/appointments/book", values);
    return res.data.data;
  },
  list: async (params: AppointmentListParams) => {
    const res = await apiClient.get<ApiSuccess<PaginatedData<Appointment>>>("/appointments", { params });
    return res.data.data;
  },
  getById: async (id: string) => {
    const res = await apiClient.get<ApiSuccess<Appointment>>(`/appointments/${id}`);
    return res.data.data;
  },
  create: async (values: AdminAppointmentFormValues) => {
    const res = await apiClient.post<ApiSuccess<Appointment>>("/appointments", values);
    return res.data.data;
  },
  update: async (id: string, values: Partial<AdminAppointmentFormValues>) => {
    const res = await apiClient.put<ApiSuccess<Appointment>>(`/appointments/${id}`, values);
    return res.data.data;
  },
  updateStatus: async (id: string, status: AppointmentStatus) => {
    const res = await apiClient.patch<ApiSuccess<Appointment>>(`/appointments/${id}/status`, { status });
    return res.data.data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/appointments/${id}`);
  },
};
