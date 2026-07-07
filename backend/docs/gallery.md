# Smile Gallery API

Base path: `/api/gallery`

## GET /api/gallery/public
Public. All before/after entries with their linked treatment, newest first.

## GET /api/gallery
Admin only. Paginated, filterable by `treatmentId`.

## GET /api/gallery/:id

## POST /api/gallery
Admin only. `multipart/form-data`.
**Body**: `title*`, `treatment_id*` (uuid), `description`, `before_image` (file), `after_image` (file)

## PUT /api/gallery/:id
Admin only. Same fields, all optional. Replacing an image deletes the old file.

## DELETE /api/gallery/:id
Admin only. Deletes both image files.
