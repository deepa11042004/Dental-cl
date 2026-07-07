import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AdminProfile {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

interface AuthState {
  token: string | null;
  admin: AdminProfile | null;
  hasHydrated: boolean;
  setAuth: (token: string, admin: AdminProfile) => void;
  logout: () => void;
  setHasHydrated: (state: boolean) => void;
}

// The only piece of global state in the app: the admin's JWT + profile.
// Persisted to localStorage so a page refresh doesn't log the admin out.
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      admin: null,
      hasHydrated: false,
      setAuth: (token, admin) => set({ token, admin }),
      logout: () => set({ token: null, admin: null }),
      setHasHydrated: (state) => set({ hasHydrated: state }),
    }),
    {
      name: "dental-admin-auth",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
