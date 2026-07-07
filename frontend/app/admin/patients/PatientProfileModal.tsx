"use client";

import Modal from "../components/Modal";
import { Patient } from "@/lib/api/patients";

export default function PatientProfileModal({ patient, onClose }: { patient: Patient | null; onClose: () => void }) {
  return (
    <Modal open={!!patient} title="Patient Profile" onClose={onClose} maxWidth="max-w-xl">
      {patient && (
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-poppins font-bold text-xl text-text-primary">
                {patient.first_name} {patient.last_name}
              </h4>
              <p className="font-sans text-xs text-secondary font-bold">{patient.patient_code}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <Detail label="Gender" value={patient.gender} />
            <Detail label="Date of Birth" value={patient.date_of_birth} />
            <Detail label="Phone" value={patient.phone} />
            <Detail label="Email" value={patient.email} />
          </div>

          <Detail label="Address" value={patient.address} block />
          <Detail label="Medical History" value={patient.medical_history} block />
          <Detail label="Allergies" value={patient.allergies} block />
          <Detail label="Notes" value={patient.notes} block />

          <button
            onClick={onClose}
            className="mt-2 w-full py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-poppins font-bold text-sm transition-colors"
          >
            Close
          </button>
        </div>
      )}
    </Modal>
  );
}

function Detail({ label, value, block }: { label: string; value?: string | null; block?: boolean }) {
  return (
    <div className={block ? "col-span-2" : ""}>
      <p className="font-poppins font-bold text-[11px] uppercase tracking-wider text-text-secondary mb-1">{label}</p>
      <p className="font-sans text-sm text-text-primary">{value || "-"}</p>
    </div>
  );
}
