import apiClient from "./axios";
import { ApiSuccess, PaginatedData } from "./types";

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  qualification: string | null;
  experience_years: number | null;
  description: string | null;
  profile_image: string | null;
  email: string | null;
  phone: string | null;
  status: "active" | "inactive";
  created_at: string;
}

export interface DoctorListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export interface DoctorFormValues {
  name: string;
  specialization: string;
  qualification?: string;
  experience_years?: number | string;
  description?: string;
  email?: string;
  phone?: string;
  status?: "active" | "inactive";
  profile_image?: File | null;
}

function toFormData(values: DoctorFormValues) {
  const formData = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    formData.append(key, value as string | Blob);
  });
  return formData;
}

export const doctorsApi = {
  list: async (params: DoctorListParams) => {
    const res = await apiClient.get<ApiSuccess<PaginatedData<Doctor>>>("/doctors", { params });
    return res.data.data;
  },
  listActive: async () => {
    const res = await apiClient.get<ApiSuccess<Doctor[]>>("/doctors/active");
    return res.data.data;
  },
  getById: async (id: string) => {
    const res = await apiClient.get<ApiSuccess<Doctor>>(`/doctors/${id}`);
    return res.data.data;
  },
  create: async (values: DoctorFormValues) => {
    const res = await apiClient.post<ApiSuccess<Doctor>>("/doctors", toFormData(values), {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  update: async (id: string, values: DoctorFormValues) => {
    const res = await apiClient.put<ApiSuccess<Doctor>>(`/doctors/${id}`, toFormData(values), {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  updateStatus: async (id: string, status: "active" | "inactive") => {
    const res = await apiClient.patch<ApiSuccess<Doctor>>(`/doctors/${id}/status`, { status });
    return res.data.data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/doctors/${id}`);
  },
};
