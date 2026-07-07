"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Lock, Smile, ChevronRight } from "lucide-react";
import { authApi } from "@/lib/api/auth";
import { useAuthStore } from "@/store/authStore";
import { getErrorMessage } from "@/lib/api/types";
import Spinner from "../components/Spinner";

const loginSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError("");
    try {
      const { token, admin } = await authApi.login(values.email, values.password);
      setAuth(token, admin);
      router.push("/admin/dashboard");
    } catch (err) {
      setServerError(getErrorMessage(err));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-alt px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-10">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
            <Smile className="w-7 h-7 text-white" />
          </div>
          <h1 className="font-poppins font-bold text-2xl text-text-primary">Admin CRM Login</h1>
          <p className="font-sans text-sm text-text-secondary mt-1.5">Sign in to manage the Aura Dental website.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div className="flex flex-col">
            <label htmlFor="email" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-450" />
              <input
                id="email"
                type="email"
                autoComplete="username"
                {...register("email")}
                placeholder="admin@auradentaldelhi.in"
                className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 ${
                  errors.email ? "border-red-400 focus:ring-red-200" : "border-slate-200 focus:ring-secondary/55"
                }`}
              />
            </div>
            {errors.email && <span className="text-red-500 font-sans text-[11px] mt-1 font-bold">{errors.email.message}</span>}
          </div>

          <div className="flex flex-col">
            <label htmlFor="password" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-450" />
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                {...register("password")}
                placeholder="••••••••"
                className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 ${
                  errors.password ? "border-red-400 focus:ring-red-200" : "border-slate-200 focus:ring-secondary/55"
                }`}
              />
            </div>
            {errors.password && <span className="text-red-500 font-sans text-[11px] mt-1 font-bold">{errors.password.message}</span>}
          </div>

          {serverError && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 font-sans text-xs font-medium">
              {serverError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 w-full py-3.5 bg-primary hover:bg-primary-dark disabled:bg-primary/70 text-white font-poppins font-bold text-sm rounded-2xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <Spinner />
            ) : (
              <>
                <span>Sign In</span>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
