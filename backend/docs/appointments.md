# Appointments API

Base path: `/api/appointments`

## POST /api/appointments/book
Public — the website's booking form. Finds-or-creates a patient record by phone/email, then books the appointment.

**Body**: `name*`, `phone*`, `email`, `doctor_id*` (uuid, from `GET /api/doctors/active`), `treatment_id*` (uuid, from `GET /api/treatments/active`), `appointment_date*` (`YYYY-MM-DD`), `appointment_time*` (`HH:mm`), `message`

**Success 201**: created appointment with nested `Patient`, `Doctor`, `Treatment`.

## GET /api/appointments
Admin only. **Query**: `page`, `limit`, `status` (`pending`|`confirmed`|`completed`|`cancelled`), `doctorId`, `patientId` (doubles as appointment history for a patient), `date` (`YYYY-MM-DD`).

## GET /api/appointments/:id
Admin only. Full details with nested patient/doctor/treatment.

## POST /api/appointments
Admin only — manually book for an existing patient. **Body**: `patient_id*`, `doctor_id*`, `treatment_id*`, `appointment_date*`, `appointment_time*`, `status`, `remarks`.

## PUT /api/appointments/:id
Admin only. Edit date/time/doctor/treatment/remarks/status.

## PATCH /api/appointments/:id/status
Admin only. `{ "status": "pending"|"confirmed"|"completed"|"cancelled" }` — also how an appointment is "cancelled".

## DELETE /api/appointments/:id
Admin only.
