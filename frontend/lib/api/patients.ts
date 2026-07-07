import apiClient from "./axios";
import { ApiSuccess, PaginatedData } from "./types";

export interface Patient {
  id: string;
  patient_code: string;
  first_name: string;
  last_name: string;
  gender: "male" | "female" | "other" | null;
  date_of_birth: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  medical_history: string | null;
  allergies: string | null;
  notes: string | null;
  created_at: string;
}

export interface PatientListParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface PatientFormValues {
  first_name: string;
  last_name: string;
  gender?: string;
  date_of_birth?: string;
  phone?: string;
  email?: string;
  address?: string;
  medical_history?: string;
  allergies?: string;
  notes?: string;
}

export const patientsApi = {
  list: async (params: PatientListParams) => {
    const res = await apiClient.get<ApiSuccess<PaginatedData<Patient>>>("/patients", { params });
    return res.data.data;
  },
  getById: async (id: string) => {
    const res = await apiClient.get<ApiSuccess<Patient>>(`/patients/${id}`);
    return res.data.data;
  },
  create: async (values: PatientFormValues) => {
    const res = await apiClient.post<ApiSuccess<Patient>>("/patients", values);
    return res.data.data;
  },
  update: async (id: string, values: PatientFormValues) => {
    const res = await apiClient.put<ApiSuccess<Patient>>(`/patients/${id}`, values);
    return res.data.data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/patients/${id}`);
  },
};
