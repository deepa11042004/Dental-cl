"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Building2, Mail, Phone, MapPin, Link2 } from "lucide-react";
import AnimatedTopbar from "../components/AnimatedTopbar";
import Spinner from "../components/Spinner";
import { getErrorMessage } from "@/lib/api/types";
import { useToast } from "../components/ToastProvider";

const schema = z.object({
  clinic_name: z.string().max(255).optional(),
  clinic_address: z.string().max(500).optional(),
  clinic_phone: z.string().max(30).optional(),
  clinic_email: z.string().email().optional().or(z.literal("")),
  whatsapp_number: z.string().max(30).optional(),
  google_map_link: z.string().url().optional().or(z.literal("")),
  about_us_content: z.string().max(5000).optional(),
});

type FormValues = z.infer<typeof schema>;

interface SettingsData {
  clinic_name?: string;
  clinic_address?: string;
  clinic_phone?: string;
  clinic_email?: string;
  whatsapp_number?: string;
  google_map_link?: string;
  about_us_content?: string;
}

export default function SettingsPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [serverError, setServerError] = useState("");

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/settings");
        const result = await response.json();
        if (result.success && result.data) {
          reset(result.data as SettingsData);
        }
      } catch (err) {
        showToast("error", "Failed to load settings");
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, [reset, showToast]);

  const onSubmit = async (values: FormValues) => {
    setIsSaving(true);
    setServerError("");
    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch("http://localhost:5000/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(values),
      });

      const result = await response.json();
      if (result.success) {
        showToast("success", "Settings saved successfully");
        reset(result.data as SettingsData);
      } else {
        setServerError(result.message || "Failed to save settings");
      }
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner className="w-8 h-8 text-primary" />
      </div>
    );
  }

  return (
    <div>
      <AnimatedTopbar title="Website Settings" />
      <div className="p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-poppins font-bold text-3xl text-text-primary mb-2">
              Clinic Information
            </h1>
            <p className="font-sans text-text-secondary">
              Manage your clinic details displayed across the website
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {serverError && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 font-sans text-sm font-medium">
                {serverError}
              </div>
            )}

            {/* Clinic Details Section */}
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Building2 className="w-5 h-5" />
                </div>
                <h2 className="font-poppins font-bold text-lg text-text-primary">Clinic Details</h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="font-poppins font-bold text-xs text-text-primary block mb-2">
                    Clinic Name
                  </label>
                  <input
                    type="text"
                    {...register("clinic_name")}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="Aura Dental Clinic"
                  />
                  {errors.clinic_name && (
                    <span className="text-red-500 font-sans text-xs mt-1">{errors.clinic_name.message}</span>
                  )}
                </div>

                <div>
                  <label className="font-poppins font-bold text-xs text-text-primary block mb-2">
                    About Us Content
                  </label>
                  <textarea
                    {...register("about_us_content")}
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                    placeholder="Tell your clinic's story..."
                  />
                  {errors.about_us_content && (
                    <span className="text-red-500 font-sans text-xs mt-1">{errors.about_us_content.message}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Address & Contact Section */}
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                  <MapPin className="w-5 h-5" />
                </div>
                <h2 className="font-poppins font-bold text-lg text-text-primary">Location & Contact</h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="font-poppins font-bold text-xs text-text-primary block mb-2">
                    Clinic Address
                  </label>
                  <textarea
                    {...register("clinic_address")}
                    rows={2}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                    placeholder="M-45, Greater Kailash II..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="font-poppins font-bold text-xs text-text-primary flex items-center gap-1 mb-2">
                      <Phone className="w-3.5 h-3.5" /> Clinic Phone
                    </label>
                    <input
                      type="tel"
                      {...register("clinic_phone")}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50"
                      placeholder="+91-11-4455-6677"
                    />
                  </div>

                  <div>
                    <label className="font-poppins font-bold text-xs text-text-primary flex items-center gap-1 mb-2">
                      <Phone className="w-3.5 h-3.5" /> WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      {...register("whatsapp_number")}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50"
                      placeholder="+919999988888"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-poppins font-bold text-xs text-text-primary flex items-center gap-1 mb-2">
                    <Mail className="w-3.5 h-3.5" /> Clinic Email
                  </label>
                  <input
                    type="email"
                    {...register("clinic_email")}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50"
                    placeholder="info@auradentaldelhi.in"
                  />
                </div>
              </div>
            </div>

            {/* Links Section */}
            <div className="bg-white rounded-2xl border border-slate-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <Link2 className="w-5 h-5" />
                </div>
                <h2 className="font-poppins font-bold text-lg text-text-primary">External Links</h2>
              </div>

              <div>
                <label className="font-poppins font-bold text-xs text-text-primary block mb-2">
                  Google Maps Embed Link
                </label>
                <input
                  type="url"
                  {...register("google_map_link")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                  placeholder="https://www.google.com/maps/embed?pb=..."
                />
                <p className="font-sans text-xs text-text-secondary mt-2">
                  Paste the Google Maps embed link from your location's "Share" → "Embed a map" option
                </p>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => reset()}
                className="px-6 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 font-poppins font-bold text-sm text-text-primary transition-colors"
              >
                Reset
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark disabled:opacity-70 text-white font-poppins font-bold text-sm transition-colors flex items-center gap-2"
              >
                {isSaving && <Spinner className="w-4 h-4 text-white" />}
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

