# Contact Inquiries API

Base path: `/api/contact-inquiries`

## POST /api/contact-inquiries
Public. Website contact form submission.

**Body**: `name*`, `email*`, `phone*`, `subject*`, `message*`

**Success 201**: `{success, message, data{id, name, email, phone, subject, message, inquiry_status:"new", created_at}}`

## GET /api/contact-inquiries
Admin only. Paginated + searchable (name/email/subject/message) + `status` filter (`new`|`read`|`responded`|`closed`).

## GET /api/contact-inquiries/:id
Admin only.

## PATCH /api/contact-inquiries/:id/status
Admin only. `{ "status": "new" | "read" | "responded" | "closed" }`

## DELETE /api/contact-inquiries/:id
Admin only.
