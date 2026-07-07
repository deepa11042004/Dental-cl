# Testimonials API

Base path: `/api/testimonials`

## GET /api/testimonials/public
Public. All testimonials, newest first.

## GET /api/testimonials
Admin only. Paginated.

## GET /api/testimonials/:id
Admin only.

## POST /api/testimonials
Admin only. `multipart/form-data`.
**Body**: `patient_name*`, `rating*` (1-5), `review_text`, `treatment_received`, `patient_id` (uuid, optional link to a patient record), `patient_image` (file)

## PUT /api/testimonials/:id
Admin only. Same fields, all optional.

## DELETE /api/testimonials/:id
Admin only.
