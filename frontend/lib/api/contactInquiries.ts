import apiClient from "./axios";
import { ApiSuccess, PaginatedData } from "./types";

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  inquiry_status: "new" | "read" | "responded" | "closed";
  created_at: string;
}

export interface ContactInquiryFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export const contactInquiriesApi = {
  submit: async (values: ContactInquiryFormValues) => {
    const res = await apiClient.post<ApiSuccess<ContactInquiry>>("/contact-inquiries", values);
    return res.data.data;
  },
  list: async (params: { page?: number; limit?: number; search?: string; status?: string }) => {
    const res = await apiClient.get<ApiSuccess<PaginatedData<ContactInquiry>>>("/contact-inquiries", { params });
    return res.data.data;
  },
  updateStatus: async (id: string, status: string) => {
    const res = await apiClient.patch<ApiSuccess<ContactInquiry>>(`/contact-inquiries/${id}/status`, { status });
    return res.data.data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/contact-inquiries/${id}`);
  },
};
