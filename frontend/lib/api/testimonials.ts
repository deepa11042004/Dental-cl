import apiClient from "./axios";
import { ApiSuccess, PaginatedData } from "./types";

export interface Testimonial {
  id: string;
  patient_name: string;
  rating: number;
  review_text: string | null;
  patient_image: string | null;
  treatment_received: string | null;
  patient_id: string | null;
  created_at: string;
}

export interface TestimonialFormValues {
  patient_name: string;
  rating: number | string;
  review_text?: string;
  treatment_received?: string;
  patient_image?: File | null;
}

function toFormData(values: TestimonialFormValues) {
  const formData = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    formData.append(key, value as string | Blob);
  });
  return formData;
}

export const testimonialsApi = {
  listPublic: async () => {
    const res = await apiClient.get<ApiSuccess<Testimonial[]>>("/testimonials/public");
    return res.data.data;
  },
  list: async (params: { page?: number; limit?: number }) => {
    const res = await apiClient.get<ApiSuccess<PaginatedData<Testimonial>>>("/testimonials", { params });
    return res.data.data;
  },
  create: async (values: TestimonialFormValues) => {
    const res = await apiClient.post<ApiSuccess<Testimonial>>("/testimonials", toFormData(values), {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  update: async (id: string, values: TestimonialFormValues) => {
    const res = await apiClient.put<ApiSuccess<Testimonial>>(`/testimonials/${id}`, toFormData(values), {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/testimonials/${id}`);
  },
};
