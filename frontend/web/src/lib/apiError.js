/**
 * Extract a user-facing error message from an Axios/API error.
 *
 * Backend services in this repository use several shapes:
 *   { error: "..." }
 *   { detail: "..." }
 *   { message: "..." }
 *   { field: ["..."] }
 */
export function getApiErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  const data = error?.response?.data;

  if (data && typeof data === 'object' && !Array.isArray(data)) {
    for (const key of ['error', 'detail', 'message']) {
      const value = data[key];
      if (typeof value === 'string' && value.trim()) {
        return value.trim();
      }
    }

    for (const value of Object.values(data)) {
      if (typeof value === 'string' && value.trim()) {
        return value.trim();
      }
      if (Array.isArray(value)) {
        const first = value.find((item) => typeof item === 'string' && item.trim());
        if (first) return first.trim();
      }
    }
  }

  return fallback;
}
