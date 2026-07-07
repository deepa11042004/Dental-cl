# Patients API

Base path: `/api/patients` — admin-only (every route requires `Authorization: Bearer <token>`).

## GET /api/patients
Paginated + searchable (matches first/last name, phone, email, patient code).
**Query**: `page`, `limit`, `search`

## GET /api/patients/:id
Full patient profile including `medical_history`, `allergies`, `notes`.

## POST /api/patients
**Body**: `first_name*`, `last_name*`, `gender` (`male`|`female`|`other`), `date_of_birth`, `phone`, `email`, `address`, `medical_history`, `allergies`, `notes`.
`patient_code` is auto-generated server-side (e.g. `PT-LX3F9K2A`) — never sent by the client.

## PUT /api/patients/:id
Same body fields as create, all optional.

## DELETE /api/patients/:id

Note: patients are also created implicitly (find-or-create by phone/email) by the public
appointment booking flow — see `appointments.md`.
