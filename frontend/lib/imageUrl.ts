const UPLOADS_BASE = process.env.NEXT_PUBLIC_UPLOADS_URL || "http://localhost:5000";

// Backend stores/returns relative paths like "/uploads/doctors/xyz.png" — this
// resolves them to an absolute URL the Next.js <Image> component can load.
// Returns null (instead of a placeholder file) when there's no image, so callers
// can render an icon/initial avatar instead.
export function resolveImageUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${UPLOADS_BASE}${path}`;
}
