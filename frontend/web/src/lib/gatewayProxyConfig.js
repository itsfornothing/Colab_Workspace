const DIRECT_SERVICE_PORTS = new Set([
  '8000',
  '8001',
  '8002',
  '8003',
  '8004',
  '8005',
]);

export function resolveGatewayTarget(rawUrl) {
  const value = typeof rawUrl === 'string' ? rawUrl.trim() : '';

  if (!value) {
    throw new Error(
      'VITE_API_URL is not configured. Set it to the API gateway HTTPS origin from docker-compose.yml.',
    );
  }

  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error('VITE_API_URL is invalid. Expected a valid HTTPS URL.');
  }

  if (DIRECT_SERVICE_PORTS.has(parsed.port)) {
    throw new Error(
      `VITE_API_URL must target the API gateway, not direct service port ${parsed.port}.`,
    );
  }

  if (parsed.protocol !== 'https:') {
    throw new Error(
      'VITE_API_URL must use https://. The API gateway redirects HTTP requests to HTTPS.',
    );
  }

  if (parsed.username || parsed.password) {
    throw new Error('VITE_API_URL must not contain embedded credentials.');
  }

  if (
    (parsed.pathname && parsed.pathname !== '/') ||
    parsed.search ||
    parsed.hash
  ) {
    throw new Error(
      'VITE_API_URL must be an origin only (no path, query, or fragment).',
    );
  }

  return parsed.origin;
}

function isLocalDevHost(hostname) {
  const normalized = hostname.toLowerCase();
  return (
    normalized === 'localhost' ||
    normalized === '127.0.0.1' ||
    normalized === '::1' ||
    normalized === '[::1]' ||
    normalized.endsWith('.localhost')
  );
}

export function createDevProxy(rawUrl) {
  const target = resolveGatewayTarget(rawUrl);
  const { hostname } = new URL(target);
  const secure = !isLocalDevHost(hostname);

  return {
    '/api': {
      target,
      changeOrigin: true,
      secure,
    },
    '/ws': {
      target,
      changeOrigin: true,
      secure,
      ws: true,
    },
  };
}
