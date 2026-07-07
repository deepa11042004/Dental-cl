"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Smile, CheckCircle2, ChevronRight, User, Phone, Mail, FileText, Stethoscope } from "lucide-react";
import confetti from "canvas-confetti";
import { appointmentsApi } from "@/lib/api/appointments";
import { doctorsApi, Doctor } from "@/lib/api/doctors";
import { treatmentsApi, Treatment } from "@/lib/api/treatments";
import { getErrorMessage } from "@/lib/api/types";

interface AppointmentFormProps {
  onClose?: () => void;
}

export default function AppointmentForm({ onClose }: AppointmentFormProps) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);

  useEffect(() => {
    doctorsApi.listActive().then(setDoctors).catch(() => setDoctors([]));
    treatmentsApi.listActive().then(setTreatments).catch(() => setTreatments([]));
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    treatment_id: "",
    doctor_id: "",
    date: "",
    time: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState("");
  const [confirmedAppointment, setConfirmedAppointment] = useState<{ patientCode: string } | null>(null);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required";
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      tempErrors.phone = "Please enter a valid 10-digit Indian phone number";
    }
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.treatment_id) tempErrors.treatment_id = "Please select a treatment";
    if (!formData.doctor_id) tempErrors.doctor_id = "Please select a doctor";
    if (!formData.date) tempErrors.date = "Please select a preferred date";
    if (!formData.time) tempErrors.time = "Please select a preferred time";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setServerError("");
    try {
      const appointment = await appointmentsApi.bookPublic({
        name: formData.name,
        phone: formData.phone,
        email: formData.email || undefined,
        doctor_id: formData.doctor_id,
        treatment_id: formData.treatment_id,
        appointment_date: formData.date,
        appointment_time: formData.time,
        message: formData.message || undefined,
      });
      setConfirmedAppointment({ patientCode: appointment.Patient?.patient_code || appointment.id });
      setIsSuccess(true);
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#0F4C81", "#2FA7B8", "#D6B25E", "#22C55E"],
      });
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedTreatmentName = treatments.find((t) => t.id === formData.treatment_id)?.treatment_name;

  return (
    <div className="w-full bg-white rounded-3xl p-6 md:p-10 border border-slate-100 shadow-[0_10px_50px_rgba(0,0,0,0.02)]">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="form-fields"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-2 text-secondary mb-3">
              <Smile className="w-5 h-5 animate-bounce" />
              <span className="font-poppins font-bold text-xs uppercase tracking-widest">
                Priority Booking System
              </span>
            </div>
            <h3 className="font-poppins font-bold text-2xl md:text-3xl text-text-primary">
              Book Your Appointment
            </h3>
            <p className="font-sans text-xs md:text-sm text-text-secondary mt-1.5 mb-8">
              Fill in the details below. Our relationship coordinator will confirm your session within 15 minutes.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Row 1: Name & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col relative">
                  <label htmlFor="name" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-450" />
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm focus:outline-none focus:ring-2 ${
                        errors.name
                          ? "border-red-400 focus:ring-red-200"
                          : "border-slate-200 focus:ring-secondary/55"
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.name}</span>
                  )}
                </div>

                <div className="flex flex-col relative">
                  <label htmlFor="phone" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 w-4 h-4 text-slate-450" />
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 9876543210"
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? "border-red-400 focus:ring-red-200"
                          : "border-slate-200 focus:ring-secondary/55"
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.phone}</span>
                  )}
                </div>
              </div>

              {/* Row 2: Email & Treatment */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="email" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Email Address <span className="text-slate-400 font-medium">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-450" />
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. rahul@gmail.com"
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm focus:outline-none focus:ring-2 ${
                        errors.email
                          ? "border-red-400 focus:ring-red-200"
                          : "border-slate-200 focus:ring-secondary/55"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.email}</span>
                  )}
                </div>

                <div className="flex flex-col">
                  <label htmlFor="treatment_id" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Select Treatment *
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-4 top-3.5 w-4 h-4 text-slate-450 pointer-events-none" />
                    <select
                      id="treatment_id"
                      name="treatment_id"
                      value={formData.treatment_id}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-secondary/55 appearance-none ${
                        errors.treatment_id ? "border-red-400" : "border-slate-200"
                      }`}
                    >
                      <option value="">Select Treatment Type</option>
                      {treatments.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.treatment_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.treatment_id && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.treatment_id}</span>
                  )}
                </div>
              </div>

              {/* Row 3: Doctor */}
              <div className="flex flex-col">
                <label htmlFor="doctor_id" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                  Preferred Doctor *
                </label>
                <div className="relative">
                  <Stethoscope className="absolute left-4 top-3.5 w-4 h-4 text-slate-450 pointer-events-none" />
                  <select
                    id="doctor_id"
                    name="doctor_id"
                    value={formData.doctor_id}
                    onChange={handleChange}
                    className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-secondary/55 appearance-none ${
                      errors.doctor_id ? "border-red-400" : "border-slate-200"
                    }`}
                  >
                    <option value="">Select Doctor</option>
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} &middot; {d.specialization}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.doctor_id && (
                  <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.doctor_id}</span>
                )}
              </div>

              {/* Row 4: Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label htmlFor="date" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-3.5 w-4 h-4 text-slate-450 pointer-events-none" />
                    <input
                      id="date"
                      type="date"
                      name="date"
                      min={new Date().toISOString().split("T")[0]}
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary/55 ${
                        errors.date ? "border-red-400" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.date && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.date}</span>
                  )}
                </div>

                <div className="flex flex-col">
                  <label htmlFor="time" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                    Preferred Time *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-3.5 w-4 h-4 text-slate-450 pointer-events-none" />
                    <input
                      id="time"
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border font-sans text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-secondary/55 ${
                        errors.time ? "border-red-400" : "border-slate-200"
                      }`}
                    />
                  </div>
                  {errors.time && (
                    <span className="text-red-500 font-sans text-[10px] mt-1 font-bold">{errors.time}</span>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label htmlFor="message" className="font-poppins font-bold text-xs text-text-primary mb-1.5">
                  Message / Special Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="e.g. Any symptoms, dental anxiety, or past treatments"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-secondary/55 font-sans text-xs md:text-sm resize-none"
                />
              </div>

              {serverError && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 font-sans text-xs font-medium">
                  {serverError}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 w-full py-4 bg-primary hover:bg-primary-dark disabled:bg-primary/70 text-white font-poppins font-bold text-sm rounded-2xl shadow-lg shadow-primary/20 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Requesting Slot...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Appointment Request</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center py-10"
          >
            <div className="w-16 h-16 rounded-full bg-success/15 text-success flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="font-poppins font-bold text-2xl md:text-3xl text-text-primary">
              Request Received!
            </h3>

            <p className="font-sans text-xs md:text-sm text-text-secondary mt-3 max-w-sm leading-relaxed">
              Thank you, <strong className="text-primary">{formData.name}</strong>. Our relations desk is checking slot availability for <strong className="text-primary">{formData.date}</strong> around <strong className="text-primary">{formData.time}</strong>.
            </p>

            <div className="mt-8 p-4 bg-slate-50 border border-slate-100 rounded-2xl w-full text-left max-w-sm text-xs font-sans text-text-secondary flex flex-col gap-2">
              <div><strong>Patient Name:</strong> {formData.name}</div>
              <div><strong>Treatment:</strong> {selectedTreatmentName}</div>
              <div><strong>Phone Number:</strong> {formData.phone}</div>
              <div><strong>Patient Reference:</strong> {confirmedAppointment?.patientCode}</div>
            </div>

            <div className="flex gap-4 mt-8 w-full max-w-sm">
              <a
                href="https://wa.me/918076729789?text=Hi,%20I'd%20like%20to%20verify%20my%20dental%20appointment%20request."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-success hover:bg-success/90 text-white font-poppins font-bold text-xs rounded-xl shadow-md text-center"
              >
                Verify on WhatsApp
              </a>
              {onClose && (
                <button
                  onClick={onClose}
                  className="flex-1 py-3 border border-slate-200 hover:border-slate-350 bg-white text-text-primary font-poppins font-bold text-xs rounded-xl transition-all"
                >
                  Close Window
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
