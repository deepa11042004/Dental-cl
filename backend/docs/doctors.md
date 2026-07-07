# Doctors API

Base path: `/api/doctors`

## GET /api/doctors/active
Public. Returns all doctors with `status=active`, ordered by name — used by the public site and the appointment booking doctor selector.

**Success 200**
```json
{ "success": true, "message": "Active doctors fetched successfully", "data": [ { "id": "...", "name": "...", "specialization": "...", "profile_image": "/uploads/doctors/xyz.png" } ] }
```

## GET /api/doctors
Admin only. Paginated + searchable + status-filterable list.

**Headers**: `Authorization: Bearer <token>`
**Query**: `page`, `limit`, `search` (matches name/specialization/email), `status` (`active`|`inactive`)

**Success 200**
```json
{ "success": true, "message": "Doctors fetched successfully", "data": { "items": [...], "pagination": { "totalItems": 1, "totalPages": 1, "currentPage": 1, "pageSize": 10 } } }
```

## GET /api/doctors/:id
Public. Fetch one doctor.

**Error 404**: `{ "success": false, "message": "Doctor not found", "errors": [] }`

## POST /api/doctors
Admin only. `multipart/form-data`.

**Body fields**: `name*`, `specialization*`, `qualification`, `experience_years` (int), `description`, `email`, `phone`, `status` (`active`|`inactive`, default `active`), `profile_image` (file, jpg/png/webp/gif ≤5MB)

**Validation errors 422**
```json
{ "success": false, "message": "Validation failed", "errors": [ { "field": "name", "message": "Name is required" } ] }
```

**Success 201**: created doctor object.

## PUT /api/doctors/:id
Admin only. `multipart/form-data`, same fields as create (all optional). Replacing `profile_image` deletes the old file from disk.

## PATCH /api/doctors/:id/status
Admin only. Body: `{ "status": "active" | "inactive" }`.

## DELETE /api/doctors/:id
Admin only. Deletes the doctor row and its uploaded image file.

**Example request**
```bash
curl -X POST http://localhost:5000/api/doctors \
  -H "Authorization: Bearer <token>" \
  -F "name=Dr. Rohan Chandra" -F "specialization=Implantologist" -F "profile_image=@photo.png"
```
