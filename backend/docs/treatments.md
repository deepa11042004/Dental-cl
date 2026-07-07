# Treatments API

Base path: `/api/treatments`

## GET /api/treatments/active
Public. `status=active` treatments, ordered by name — used by the public site's Services grid and the appointment booking treatment selector.

## GET /api/treatments
Admin only. Paginated + searchable (`search` matches name/short description) + `status` filter.

## GET /api/treatments/:id
Public.

## POST /api/treatments
Admin only. `multipart/form-data`.
**Body**: `treatment_name*`, `short_description`, `full_description`, `duration`, `price` (decimal), `status` (`active`|`inactive`), `treatment_image` (file)

## PUT /api/treatments/:id
Admin only. Same fields, all optional. Replacing the image deletes the old file.

## PATCH /api/treatments/:id/status
Admin only. `{ "status": "active" | "inactive" }`

## DELETE /api/treatments/:id
Admin only.
