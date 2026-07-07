// Mirrors the backend's standard response envelope (backend/src/utils/apiResponse.js).
export interface ApiSuccess<T> {
  success: true;
  message: string;
  data: T;
}

export interface ApiFieldError {
  field?: string;
  message: string;
}

export interface ApiErrorShape {
  success: false;
  message: string;
  errors: ApiFieldError[];
}

export interface PaginationMeta {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

export interface PaginatedData<T> {
  items: T[];
  pagination: PaginationMeta;
}

// Normalizes any axios error (or unexpected throw) into a single readable message,
// preferring the backend's field-level validation messages when present.
export function getErrorMessage(err: unknown): string {
  const axiosErr = err as { response?: { data?: ApiErrorShape } };
  const data = axiosErr?.response?.data;
  if (data?.errors?.length) {
    return data.errors.map((e) => e.message).join(", ");
  }
  if (data?.message) return data.message;
  return "Something went wrong. Please try again.";
}
