import apiClient from "./axios";
import { ApiSuccess, PaginatedData } from "./types";

export interface GalleryItem {
  id: string;
  title: string;
  before_image: string | null;
  after_image: string | null;
  treatment_id: string;
  description: string | null;
  created_at: string;
  Treatment?: { id: string; treatment_name: string; duration?: string | null };
}

export interface GalleryListParams {
  page?: number;
  limit?: number;
  treatmentId?: string;
}

export interface GalleryFormValues {
  title: string;
  treatment_id: string;
  description?: string;
  before_image?: File | null;
  after_image?: File | null;
}

function toFormData(values: GalleryFormValues) {
  const formData = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    formData.append(key, value as string | Blob);
  });
  return formData;
}

export const galleryApi = {
  listPublic: async () => {
    const res = await apiClient.get<ApiSuccess<GalleryItem[]>>("/gallery/public");
    return res.data.data;
  },
  list: async (params: GalleryListParams) => {
    const res = await apiClient.get<ApiSuccess<PaginatedData<GalleryItem>>>("/gallery", { params });
    return res.data.data;
  },
  create: async (values: GalleryFormValues) => {
    const res = await apiClient.post<ApiSuccess<GalleryItem>>("/gallery", toFormData(values), {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  update: async (id: string, values: GalleryFormValues) => {
    const res = await apiClient.put<ApiSuccess<GalleryItem>>(`/gallery/${id}`, toFormData(values), {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/gallery/${id}`);
  },
};
