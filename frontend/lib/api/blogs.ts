import apiClient from "./axios";
import { ApiSuccess, PaginatedData } from "./types";

export interface Blog {
  id: string;
  title: string;
  slug: string;
  featured_image: string | null;
  short_description: string | null;
  content: string;
  author_id: string;
  publish_date: string | null;
  status: "draft" | "published";
  created_at: string;
  author?: { id: string; full_name: string };
}

export interface BlogListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export interface BlogFormValues {
  title: string;
  short_description?: string;
  content: string;
  publish_date?: string;
  status?: "draft" | "published";
  featured_image?: File | null;
}

function toFormData(values: BlogFormValues) {
  const formData = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    formData.append(key, value as string | Blob);
  });
  return formData;
}

export const blogsApi = {
  listPublished: async () => {
    const res = await apiClient.get<ApiSuccess<Blog[]>>("/blogs/published");
    return res.data.data;
  },
  list: async (params: BlogListParams) => {
    const res = await apiClient.get<ApiSuccess<PaginatedData<Blog>>>("/blogs", { params });
    return res.data.data;
  },
  create: async (values: BlogFormValues) => {
    const res = await apiClient.post<ApiSuccess<Blog>>("/blogs", toFormData(values), {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  update: async (id: string, values: BlogFormValues) => {
    const res = await apiClient.put<ApiSuccess<Blog>>(`/blogs/${id}`, toFormData(values), {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },
  updateStatus: async (id: string, status: "draft" | "published") => {
    const res = await apiClient.patch<ApiSuccess<Blog>>(`/blogs/${id}/status`, { status });
    return res.data.data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/blogs/${id}`);
  },
};
