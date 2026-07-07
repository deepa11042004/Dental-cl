import apiClient from "./axios";
import { ApiSuccess } from "./types";

export interface DashboardCounts {
  totalDoctors: number;
  totalPatients: number;
  totalTreatments: number;
  totalAppointments: number;
  totalBlogs: number;
  totalTestimonials: number;
  totalContactInquiries: number;
}

export interface RecentAppointment {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  Patient?: { id: string; first_name: string; last_name: string; phone: string };
  Doctor?: { id: string; name: string };
  Treatment?: { id: string; treatment_name: string };
}

export interface RecentPatient {
  id: string;
  patient_code: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  created_at: string;
}

export interface DashboardSummary {
  counts: DashboardCounts;
  recentAppointments: RecentAppointment[];
  recentPatients: RecentPatient[];
}

export const dashboardApi = {
  getSummary: async () => {
    const res = await apiClient.get<ApiSuccess<DashboardSummary>>("/dashboard");
    return res.data.data;
  },
};
