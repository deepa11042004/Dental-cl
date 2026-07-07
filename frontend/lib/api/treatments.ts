import apiClient from "./axios";
import { ApiSuccess, PaginatedData } from "./types";

export interface Treatment {
  id: string;
  treatment_name: string;
  short_description: string | null;
  full_description: string | null;
  treatment_image: string | null;
  duration: string | null;
  price: string | null;
  status: "active" | "inactive";
  created_at: string;
}

export interface TreatmentListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export interface TreatmentFormValues {
  treatment_name: string;
  short_description?: string;
  full_description?: string;
  duration?: string;
  price?: string | number;
  status?: "active" | "inactive";
  treatment_image?: File | null;
}

function toFormData(values: TreatmentFormValues) {
  const formData = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    formData.append(key, value as string | Blob);
  });
  return formData;
}

export const treatmentsApi = {
  list: async (params: TreatmentListParams) => {
    const res = await apiClient.get<ApiSuccess<PaginatedData<Treatment>>>("/treatments", { params });
    return res.data.data;
  },
  listActive: async () => {
    const res = await apiClient.get<ApiSuccess<Treatment[]>>("/treatments/active");
    return res.data.data;
  },
  create: async (values: TreatmentFormValues) => {
    const res = await apiClient.post<ApiSuccess<Treatment>>("/treatments", toFormData(values), {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  update: async (id: string, values: TreatmentFormValues) => {
    const res = await apiClient.put<ApiSuccess<Treatment>>(`/treatments/${id}`, toFormData(values), {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  updateStatus: async (id: string, status: "active" | "inactive") => {
    const res = await apiClient.patch<ApiSuccess<Treatment>>(`/treatments/${id}/status`, { status });
    return res.data.data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/treatments/${id}`);
  },
};
