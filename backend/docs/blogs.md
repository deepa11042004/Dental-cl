# Blogs API

Base path: `/api/blogs`

## GET /api/blogs/published
Public. `status=published` posts only, newest by publish date, with author name.

## GET /api/blogs/slug/:slug
Public. Single published post by slug (for the article detail view).

## GET /api/blogs
Admin only. Paginated + searchable (title/short description) + `status` filter. Includes drafts.

## GET /api/blogs/:id
Admin only.

## POST /api/blogs
Admin only. `multipart/form-data`. `slug` is generated server-side from `title` (unique, `-2`/`-3` suffix on collision) and can't be set by the client. `author_id` is the logged-in admin.

**Body**: `title*`, `content*`, `short_description`, `publish_date`, `status` (`draft`|`published`, default `draft`), `featured_image` (file)

## PUT /api/blogs/:id
Admin only. Same fields, all optional. Changing `title` regenerates the slug.

## PATCH /api/blogs/:id/status
Admin only. `{ "status": "draft" | "published" }`

## DELETE /api/blogs/:id
Admin only.
