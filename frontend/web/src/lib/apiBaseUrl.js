/**
 * Resolve the Axios API base URL.
 *
 * Development always uses relative URLs so /api requests pass through the Vite
 * proxy to the API gateway. Production uses an explicitly configured
 * VITE_API_URL when present, otherwise same-origin API routing.
 */
export function resolveApiBaseUrl({ isDev, configuredUrl }) {
  if (isDev) return '';
  if (typeof configuredUrl !== 'string') return '';

  const trimmed = configuredUrl.trim();
  if (!trimmed) return '';

  return trimmed.replace(/\/+$/, '');
}
