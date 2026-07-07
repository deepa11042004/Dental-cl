import apiClient from "./axios";
import { ApiSuccess } from "./types";
import { AdminProfile } from "@/store/authStore";

export interface LoginResponse {
  token: string;
  admin: AdminProfile;
}

export const authApi = {
  login: async (email: string, password: string) => {
    const res = await apiClient.post<ApiSuccess<LoginResponse>>("/auth/login", { email, password });
    return res.data.data;
  },
  logout: async () => {
    await apiClient.post("/auth/logout");
  },
  me: async () => {
    const res = await apiClient.get<ApiSuccess<AdminProfile>>("/auth/me");
    return res.data.data;
  },
};
